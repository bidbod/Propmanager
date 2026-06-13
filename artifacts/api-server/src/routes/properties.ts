import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, propertiesTable, receiptsTable, paymentsTable } from "@workspace/db";
import { eq, and, sql } from "drizzle-orm";

const router = Router();

router.get("/properties", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const rows = await db.select().from(propertiesTable).where(eq(propertiesTable.ownerClerkUserId, userId));
  res.json(rows);
});

router.post("/properties", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }

  const user = await db.query?.usersTable?.findFirst({ where: (u: any, { eq }: any) => eq(u.clerkUserId, userId) }).catch(() => null);
  const tier = user?.tier ?? "free";

  if (tier === "free") {
    const count = await db.select({ c: sql<number>`count(*)` }).from(propertiesTable).where(eq(propertiesTable.ownerClerkUserId, userId));
    if (Number(count[0]?.c ?? 0) >= 3) {
      res.status(403).json({ error: "Free tier limited to 3 properties. Upgrade to Pro to add more." });
      return;
    }
  }

  const { name, address, city, state, zip, type, status, bedrooms, bathrooms, squareFeet, rentAmount, description, imageUrl } = req.body;
  try {
    const [row] = await db.insert(propertiesTable).values({
      ownerClerkUserId: userId, name, address, city, state, zip,
      type: type ?? "single_family", status: status ?? "vacant",
      bedrooms, bathrooms, squareFeet, rentAmount, description, imageUrl,
    }).returning();
    res.status(201).json(row);
  } catch (err: any) {
    console.error("Property insert error:", err);
    res.status(500).json({ error: err?.message ?? "Failed to create property" });
  }
});

router.get("/properties/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const rows = await db.select().from(propertiesTable).where(and(eq(propertiesTable.id, id), eq(propertiesTable.ownerClerkUserId, userId)));
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

router.patch("/properties/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const { name, address, city, state, zip, type, status, bedrooms, bathrooms, squareFeet, rentAmount, description, imageUrl, currentTenantId } = req.body;
  const rows = await db.update(propertiesTable).set({
    name, address, city, state, zip, type, status, bedrooms, bathrooms, squareFeet, rentAmount, description, imageUrl, currentTenantId,
  }).where(and(eq(propertiesTable.id, id), eq(propertiesTable.ownerClerkUserId, userId))).returning();
  if (!rows.length) { res.status(404).json({ error: "Not found" }); return; }
  res.json(rows[0]);
});

router.delete("/properties/:id", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  await db.delete(propertiesTable).where(and(eq(propertiesTable.id, id), eq(propertiesTable.ownerClerkUserId, userId)));
  res.status(204).send();
});

router.get("/properties/:id/financials/:year", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const propertyId = parseInt(req.params.id);
  const year = parseInt(req.params.year);

  const [income, expenses] = await Promise.all([
    db.select({ total: sql<string>`coalesce(sum(${paymentsTable.amount}), 0)` }).from(paymentsTable)
      .where(and(eq(paymentsTable.ownerClerkUserId, userId), eq(paymentsTable.propertyId, propertyId), sql`extract(year from ${paymentsTable.paymentDate}::date) = ${year}`)),
    db.select({
      category: receiptsTable.category,
      total: sql<string>`coalesce(sum(${receiptsTable.amount}), 0)`,
    }).from(receiptsTable)
      .where(and(eq(receiptsTable.ownerClerkUserId, userId), eq(receiptsTable.propertyId, propertyId), sql`extract(year from ${receiptsTable.date}::date) = ${year}`))
      .groupBy(receiptsTable.category),
  ]);

  const totalExpenses = expenses.reduce((sum, e) => sum + parseFloat(e.total), 0);
  const totalIncome = parseFloat(income[0]?.total ?? "0");

  res.json({
    year,
    propertyId,
    totalIncome,
    totalExpenses,
    netIncome: totalIncome - totalExpenses,
    expensesByCategory: expenses.map(e => ({ category: e.category, amount: parseFloat(e.total) })),
  });
});

export default router;
