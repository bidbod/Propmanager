import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, listingsTable, propertiesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

router.get("/listings", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const rows = await db.select({
    id: listingsTable.id,
    propertyId: listingsTable.propertyId,
    propertyName: propertiesTable.name,
    title: listingsTable.title,
    description: listingsTable.description,
    rentAmount: listingsTable.rentAmount,
    availableDate: listingsTable.availableDate,
    status: listingsTable.status,
    syndicatedTo: listingsTable.syndicatedTo,
    imageUrls: listingsTable.imageUrls,
    createdAt: listingsTable.createdAt,
  }).from(listingsTable)
    .leftJoin(propertiesTable, eq(listingsTable.propertyId, propertiesTable.id))
    .where(eq(listingsTable.ownerClerkUserId, userId));
  res.json(rows);
});

router.post("/listings", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { propertyId, title, description, rentAmount, availableDate, imageUrls } = req.body;
  const [row] = await db.insert(listingsTable).values({
    ownerClerkUserId: userId, propertyId, title, description: description ?? null,
    rentAmount, availableDate: availableDate ?? null, status: "draft",
    syndicatedTo: [], imageUrls: imageUrls ?? [],
  }).returning();
  res.status(201).json(row);
});

router.get("/listings/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const rows = await db.select().from(listingsTable).where(and(eq(listingsTable.id, id), eq(listingsTable.ownerClerkUserId, userId)));
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

router.patch("/listings/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const { title, description, rentAmount, availableDate, status, imageUrls } = req.body;
  const rows = await db.update(listingsTable).set({ title, description, rentAmount, availableDate, status, imageUrls })
    .where(and(eq(listingsTable.id, id), eq(listingsTable.ownerClerkUserId, userId))).returning();
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

router.delete("/listings/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  await db.delete(listingsTable).where(and(eq(listingsTable.id, id), eq(listingsTable.ownerClerkUserId, userId)));
  res.status(204).send();
});

router.post("/listings/:id/syndicate", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const { platforms } = req.body;
  const rows = await db.update(listingsTable).set({ syndicatedTo: platforms ?? [], status: "active" })
    .where(and(eq(listingsTable.id, id), eq(listingsTable.ownerClerkUserId, userId))).returning();
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json({ syndicatedTo: rows[0].syndicatedTo, status: rows[0].status });
});

export default router;
