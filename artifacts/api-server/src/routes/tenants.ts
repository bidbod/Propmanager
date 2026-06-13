import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, tenantsTable, propertiesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

router.get("/tenants", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const rows = await db.select({
    id: tenantsTable.id,
    firstName: tenantsTable.firstName,
    lastName: tenantsTable.lastName,
    email: tenantsTable.email,
    phone: tenantsTable.phone,
    status: tenantsTable.status,
    propertyId: tenantsTable.propertyId,
    propertyName: propertiesTable.name,
    leaseStartDate: tenantsTable.leaseStartDate,
    leaseEndDate: tenantsTable.leaseEndDate,
    rentAmount: tenantsTable.rentAmount,
  }).from(tenantsTable)
    .leftJoin(propertiesTable, eq(tenantsTable.propertyId, propertiesTable.id))
    .where(eq(tenantsTable.ownerClerkUserId, userId));
  res.json(rows);
});

router.post("/tenants", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { firstName, lastName, email, phone, status, propertyId, leaseStartDate, leaseEndDate, rentAmount } = req.body;
  const [row] = await db.insert(tenantsTable).values({
    ownerClerkUserId: userId, firstName, lastName, email, phone: phone ?? null,
    status: status ?? "active", propertyId: propertyId ?? null,
    leaseStartDate: leaseStartDate ?? null, leaseEndDate: leaseEndDate ?? null,
    rentAmount: rentAmount ?? null,
  }).returning();
  res.status(201).json(row);
});

router.get("/tenants/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const rows = await db.select({
    id: tenantsTable.id,
    firstName: tenantsTable.firstName,
    lastName: tenantsTable.lastName,
    email: tenantsTable.email,
    phone: tenantsTable.phone,
    status: tenantsTable.status,
    propertyId: tenantsTable.propertyId,
    propertyName: propertiesTable.name,
    leaseStartDate: tenantsTable.leaseStartDate,
    leaseEndDate: tenantsTable.leaseEndDate,
    rentAmount: tenantsTable.rentAmount,
  }).from(tenantsTable)
    .leftJoin(propertiesTable, eq(tenantsTable.propertyId, propertiesTable.id))
    .where(and(eq(tenantsTable.id, id), eq(tenantsTable.ownerClerkUserId, userId)));
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

router.patch("/tenants/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const { firstName, lastName, email, phone, status, propertyId, leaseStartDate, leaseEndDate, rentAmount } = req.body;
  const rows = await db.update(tenantsTable).set({
    firstName, lastName, email, phone, status, propertyId, leaseStartDate, leaseEndDate, rentAmount,
  }).where(and(eq(tenantsTable.id, id), eq(tenantsTable.ownerClerkUserId, userId))).returning();
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

export default router;
