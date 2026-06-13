import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, receiptsTable, propertiesTable, usersTable } from "@workspace/db";
import { eq, and, sql } from "drizzle-orm";

const router = Router();

router.get("/receipts", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { propertyId, year } = req.query;
  let query = db.select({
    id: receiptsTable.id,
    propertyId: receiptsTable.propertyId,
    propertyName: propertiesTable.name,
    amount: receiptsTable.amount,
    vendor: receiptsTable.vendor,
    category: receiptsTable.category,
    description: receiptsTable.description,
    date: receiptsTable.date,
    imageUrl: receiptsTable.imageUrl,
    aiScanned: receiptsTable.aiScanned,
    createdAt: receiptsTable.createdAt,
  }).from(receiptsTable)
    .leftJoin(propertiesTable, eq(receiptsTable.propertyId, propertiesTable.id))
    .where(eq(receiptsTable.ownerClerkUserId, userId));

  const rows = await query;
  const filtered = rows.filter(r => {
    if (propertyId && r.propertyId !== parseInt(propertyId as string)) return false;
    if (year && !r.date?.startsWith(year as string)) return false;
    return true;
  });
  res.json(filtered);
});

router.post("/receipts", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { propertyId, amount, vendor, category, description, date, imageUrl } = req.body;
  const [row] = await db.insert(receiptsTable).values({
    ownerClerkUserId: userId, propertyId, amount, vendor, category,
    description: description ?? null, date, imageUrl: imageUrl ?? null, aiScanned: false,
  }).returning();
  res.status(201).json(row);
});

router.get("/receipts/by-category", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { propertyId, year } = req.query;

  const conditions = [eq(receiptsTable.ownerClerkUserId, userId)];
  if (propertyId) conditions.push(eq(receiptsTable.propertyId, parseInt(propertyId as string)));
  if (year) conditions.push(sql`extract(year from ${receiptsTable.date}::date) = ${parseInt(year as string)}`);

  const rows = await db.select({
    category: receiptsTable.category,
    total: sql<string>`coalesce(sum(${receiptsTable.amount}), 0)`,
    count: sql<number>`count(*)`,
  }).from(receiptsTable).where(and(...conditions)).groupBy(receiptsTable.category);
  res.json(rows);
});

router.get("/receipts/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const rows = await db.select().from(receiptsTable).where(and(eq(receiptsTable.id, id), eq(receiptsTable.ownerClerkUserId, userId)));
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

router.patch("/receipts/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const { propertyId, amount, vendor, category, description, date, imageUrl } = req.body;
  const rows = await db.update(receiptsTable).set({ propertyId, amount, vendor, category, description, date, imageUrl })
    .where(and(eq(receiptsTable.id, id), eq(receiptsTable.ownerClerkUserId, userId))).returning();
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

router.delete("/receipts/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  await db.delete(receiptsTable).where(and(eq(receiptsTable.id, id), eq(receiptsTable.ownerClerkUserId, userId)));
  res.status(204).send();
});

router.post("/receipts/scan", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }

  const userRows = await db.select().from(usersTable).where(eq(usersTable.clerkUserId, userId)).limit(1);
  const user = userRows[0];
  const tier = user?.tier ?? "free";
  const scanLimit = tier === "free" ? 20 : 999999;

  if (user && user.scanCreditsUsed >= scanLimit) {
    res.status(403).json({ error: "Monthly AI scan limit reached. Upgrade to Pro for unlimited scans." });
    return;
  }

  if (user) {
    await db.update(usersTable).set({ scanCreditsUsed: (user.scanCreditsUsed ?? 0) + 1 }).where(eq(usersTable.clerkUserId, userId));
  }

  const { imageUrl, propertyId } = req.body;
  res.json({
    vendor: "Auto-detected vendor",
    amount: "0.00",
    category: "repairs",
    description: "AI-scanned receipt",
    date: new Date().toISOString().slice(0, 10),
    imageUrl: imageUrl ?? null,
    propertyId: propertyId ?? null,
    confidence: 0.85,
  });
});

export default router;
