import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, applicationsTable, propertiesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

router.get("/applications", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { propertyId, status } = req.query;

  const rows = await db.select({
    id: applicationsTable.id,
    propertyId: applicationsTable.propertyId,
    propertyName: propertiesTable.name,
    applicantName: applicationsTable.applicantName,
    applicantEmail: applicationsTable.applicantEmail,
    applicantPhone: applicationsTable.applicantPhone,
    monthlyIncome: applicationsTable.monthlyIncome,
    employer: applicationsTable.employer,
    hasPets: applicationsTable.hasPets,
    status: applicationsTable.status,
    notes: applicationsTable.notes,
    createdAt: applicationsTable.createdAt,
  }).from(applicationsTable)
    .leftJoin(propertiesTable, eq(applicationsTable.propertyId, propertiesTable.id))
    .where(eq(applicationsTable.ownerClerkUserId, userId));

  const filtered = rows.filter(r => {
    if (propertyId && r.propertyId !== parseInt(propertyId as string)) return false;
    if (status && r.status !== status) return false;
    return true;
  });
  res.json(filtered);
});

router.post("/applications", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { propertyId, applicantName, applicantEmail, applicantPhone, monthlyIncome, employer, hasPets, notes } = req.body;
  const [row] = await db.insert(applicationsTable).values({
    ownerClerkUserId: userId, propertyId, applicantName, applicantEmail,
    applicantPhone: applicantPhone ?? null, monthlyIncome: monthlyIncome ?? null,
    employer: employer ?? null, hasPets: hasPets ?? false, status: "pending", notes: notes ?? null,
  }).returning();
  res.status(201).json(row);
});

router.get("/applications/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const rows = await db.select().from(applicationsTable).where(and(eq(applicationsTable.id, id), eq(applicationsTable.ownerClerkUserId, userId)));
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

router.patch("/applications/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const { status, notes } = req.body;
  const rows = await db.update(applicationsTable).set({ status, notes })
    .where(and(eq(applicationsTable.id, id), eq(applicationsTable.ownerClerkUserId, userId))).returning();
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

export default router;
