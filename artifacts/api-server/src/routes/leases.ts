import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, leasesTable, tenantsTable, propertiesTable, usersTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

router.get("/leases", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { propertyId } = req.query;

  const rows = await db.select({
    id: leasesTable.id,
    propertyId: leasesTable.propertyId,
    propertyName: propertiesTable.name,
    tenantId: leasesTable.tenantId,
    tenantFirstName: tenantsTable.firstName,
    tenantLastName: tenantsTable.lastName,
    startDate: leasesTable.startDate,
    endDate: leasesTable.endDate,
    rentAmount: leasesTable.rentAmount,
    depositAmount: leasesTable.depositAmount,
    status: leasesTable.status,
    signedByTenant: leasesTable.signedByTenant,
    signedByManager: leasesTable.signedByManager,
    documentUrl: leasesTable.documentUrl,
    createdAt: leasesTable.createdAt,
  }).from(leasesTable)
    .leftJoin(propertiesTable, eq(leasesTable.propertyId, propertiesTable.id))
    .leftJoin(tenantsTable, eq(leasesTable.tenantId, tenantsTable.id))
    .where(eq(leasesTable.ownerClerkUserId, userId));

  const filtered = rows.filter(r => !propertyId || r.propertyId === parseInt(propertyId as string));
  const mapped = filtered.map(r => ({ ...r, tenantName: `${r.tenantFirstName ?? ""} ${r.tenantLastName ?? ""}`.trim() }));
  res.json(mapped);
});

router.post("/leases", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { propertyId, tenantId, startDate, endDate, rentAmount, depositAmount, documentUrl } = req.body;
  const [row] = await db.insert(leasesTable).values({
    ownerClerkUserId: userId, propertyId, tenantId, startDate, endDate, rentAmount,
    depositAmount: depositAmount ?? null, status: "draft", signedByTenant: false, signedByManager: false,
    documentUrl: documentUrl ?? null,
  }).returning();
  res.status(201).json(row);
});

router.get("/leases/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const rows = await db.select().from(leasesTable).where(and(eq(leasesTable.id, id), eq(leasesTable.ownerClerkUserId, userId)));
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

router.patch("/leases/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const { startDate, endDate, rentAmount, depositAmount, status, signedByTenant, signedByManager } = req.body;
  const rows = await db.update(leasesTable).set({ startDate, endDate, rentAmount, depositAmount, status, signedByTenant, signedByManager })
    .where(and(eq(leasesTable.id, id), eq(leasesTable.ownerClerkUserId, userId))).returning();
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

router.post("/leases/:id/send-for-signing", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }

  const userRows = await db.select().from(usersTable).where(eq(usersTable.clerkUserId, userId)).limit(1);
  const tier = userRows[0]?.tier ?? "free";
  if (tier === "free") {
    res.status(403).json({ error: "E-signing is available on Pro and Business plans." });
    return;
  }

  const id = parseInt(req.params.id);
  const rows = await db.update(leasesTable).set({ signedByManager: true })
    .where(and(eq(leasesTable.id, id), eq(leasesTable.ownerClerkUserId, userId))).returning();
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json({ message: "Lease sent for signing", leaseId: id });
});

export default router;
