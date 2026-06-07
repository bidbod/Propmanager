import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, paymentsTable, receiptsTable, propertiesTable } from "@workspace/db";
import { eq, and, sql } from "drizzle-orm";

const router = Router();

router.get("/reports/year-end", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const year = parseInt((req.query.year as string) ?? new Date().getFullYear().toString());
  const propertyId = req.query.propertyId ? parseInt(req.query.propertyId as string) : undefined;

  const incomeConditions = [
    eq(paymentsTable.ownerClerkUserId, userId),
    sql`extract(year from ${paymentsTable.paymentDate}::date) = ${year}`,
  ];
  const expenseConditions = [
    eq(receiptsTable.ownerClerkUserId, userId),
    sql`extract(year from ${receiptsTable.date}::date) = ${year}`,
  ];
  if (propertyId) {
    incomeConditions.push(eq(paymentsTable.propertyId, propertyId));
    expenseConditions.push(eq(receiptsTable.propertyId, propertyId));
  }

  const [incomeRows, expenseRows] = await Promise.all([
    db.select({ total: sql<string>`coalesce(sum(${paymentsTable.amount}), 0)` }).from(paymentsTable).where(and(...incomeConditions)),
    db.select({
      category: receiptsTable.category,
      total: sql<string>`coalesce(sum(${receiptsTable.amount}), 0)`,
    }).from(receiptsTable).where(and(...expenseConditions)).groupBy(receiptsTable.category),
  ]);

  const totalIncome = parseFloat(incomeRows[0]?.total ?? "0");
  const totalExpenses = expenseRows.reduce((s, r) => s + parseFloat(r.total), 0);

  res.json({
    year,
    totalIncome,
    totalExpenses,
    netIncome: totalIncome - totalExpenses,
    expensesByCategory: expenseRows.map(r => ({ category: r.category, amount: parseFloat(r.total) })),
  });
});

router.get("/reports/income-expense", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const year = parseInt((req.query.year as string) ?? new Date().getFullYear().toString());
  const propertyId = req.query.propertyId ? parseInt(req.query.propertyId as string) : undefined;

  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const result = await Promise.all(months.map(async month => {
    const firstDay = `${year}-${String(month).padStart(2, "0")}-01`;
    const lastDay = new Date(year, month, 0).toISOString().slice(0, 10);

    const incomeConditions = [
      eq(paymentsTable.ownerClerkUserId, userId),
      sql`${paymentsTable.paymentDate} >= ${firstDay}`,
      sql`${paymentsTable.paymentDate} <= ${lastDay}`,
    ];
    const expenseConditions = [
      eq(receiptsTable.ownerClerkUserId, userId),
      sql`${receiptsTable.date} >= ${firstDay}`,
      sql`${receiptsTable.date} <= ${lastDay}`,
    ];
    if (propertyId) {
      incomeConditions.push(eq(paymentsTable.propertyId, propertyId));
      expenseConditions.push(eq(receiptsTable.propertyId, propertyId));
    }

    const [inc, exp] = await Promise.all([
      db.select({ total: sql<string>`coalesce(sum(${paymentsTable.amount}), 0)` }).from(paymentsTable).where(and(...incomeConditions)),
      db.select({ total: sql<string>`coalesce(sum(${receiptsTable.amount}), 0)` }).from(receiptsTable).where(and(...expenseConditions)),
    ]);

    return {
      month,
      year,
      income: parseFloat(inc[0]?.total ?? "0"),
      expenses: parseFloat(exp[0]?.total ?? "0"),
    };
  }));

  res.json(result);
});

export default router;
