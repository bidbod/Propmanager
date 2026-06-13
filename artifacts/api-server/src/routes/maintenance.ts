import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, maintenanceRequestsTable, propertiesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

router.get("/maintenance", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { propertyId, status } = req.query;

  const rows = await db.select({
    id: maintenanceRequestsTable.id,
    propertyId: maintenanceRequestsTable.propertyId,
    propertyName: propertiesTable.name,
    tenantId: maintenanceRequestsTable.tenantId,
    title: maintenanceRequestsTable.title,
    description: maintenanceRequestsTable.description,
    priority: maintenanceRequestsTable.priority,
    status: maintenanceRequestsTable.status,
    imageUrl: maintenanceRequestsTable.imageUrl,
    resolvedAt: maintenanceRequestsTable.resolvedAt,
    createdAt: maintenanceRequestsTable.createdAt,
  }).from(maintenanceRequestsTable)
    .leftJoin(propertiesTable, eq(maintenanceRequestsTable.propertyId, propertiesTable.id))
    .where(eq(maintenanceRequestsTable.ownerClerkUserId, userId));

  const filtered = rows.filter(r => {
    if (propertyId && r.propertyId !== parseInt(propertyId as string)) return false;
    if (status && r.status !== status) return false;
    return true;
  });
  res.json(filtered);
});

router.post("/maintenance", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { propertyId, tenantId, title, description, priority, imageUrl } = req.body;
  const [row] = await db.insert(maintenanceRequestsTable).values({
    ownerClerkUserId: userId, propertyId, tenantId: tenantId ?? null, title, description,
    priority: priority ?? "medium", status: "open", imageUrl: imageUrl ?? null,
  }).returning();
  res.status(201).json(row);
});

router.get("/maintenance/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const rows = await db.select().from(maintenanceRequestsTable).where(and(eq(maintenanceRequestsTable.id, id), eq(maintenanceRequestsTable.ownerClerkUserId, userId)));
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

router.patch("/maintenance/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const { title, description, priority, status, imageUrl } = req.body;
  const resolvedAt = status === "resolved" ? new Date() : undefined;
  const rows = await db.update(maintenanceRequestsTable).set({
    title, description, priority, status, imageUrl,
    ...(resolvedAt ? { resolvedAt } : {}),
  }).where(and(eq(maintenanceRequestsTable.id, id), eq(maintenanceRequestsTable.ownerClerkUserId, userId))).returning();
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

export default router;
