import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, propertiesTable, tenantsTable, paymentsTable, maintenanceRequestsTable, applicationsTable, receiptsTable } from "@workspace/db";
import { eq, and, sql, gte, lte } from "drizzle-orm";

const router = Router();

router.get("/dashboard/summary", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }

  const [
    propertiesResult,
    tenantsResult,
    maintenanceResult,
    applicationsResult,
  ] = await Promise.all([
    db.select().from(propertiesTable).where(eq(propertiesTable.ownerClerkUserId, userId)),
    db.select().from(tenantsTable).where(and(eq(tenantsTable.ownerClerkUserId, userId), eq(tenantsTable.status, "active"))),
    db.select().from(maintenanceRequestsTable).where(and(eq(maintenanceRequestsTable.ownerClerkUserId, userId), sql`${maintenanceRequestsTable.status} != 'resolved'`)),
    db.select().from(applicationsTable).where(and(eq(applicationsTable.ownerClerkUserId, userId), eq(applicationsTable.status, "pending"))),
  ]);

  const now = new Date();
  const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10);
  const lastOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().slice(0, 10);

  const [paymentsThisMonth, expensesThisMonth] = await Promise.all([
    db.select({ total: sql<string>`coalesce(sum(${paymentsTable.amount}), 0)` }).from(paymentsTable)
      .where(and(eq(paymentsTable.ownerClerkUserId, userId), eq(paymentsTable.status, "paid"), gte(paymentsTable.paymentDate, firstOfMonth), lte(paymentsTable.paymentDate, lastOfMonth))),
    db.select({ total: sql<string>`coalesce(sum(${receiptsTable.amount}), 0)` }).from(receiptsTable)
      .where(and(eq(receiptsTable.ownerClerkUserId, userId), gte(receiptsTable.date, firstOfMonth), lte(receiptsTable.date, lastOfMonth))),
  ]);

  const occupiedProperties = propertiesResult.filter(p => p.status === "occupied").length;
  const occupancyRate = propertiesResult.length > 0 ? Math.round((occupiedProperties / propertiesResult.length) * 100) : 0;

  res.json({
    totalProperties: propertiesResult.length,
    totalTenants: tenantsResult.length,
    monthlyIncome: parseFloat(paymentsThisMonth[0]?.total ?? "0"),
    monthlyExpenses: parseFloat(expensesThisMonth[0]?.total ?? "0"),
    openMaintenanceRequests: maintenanceResult.length,
    pendingApplications: applicationsResult.length,
    occupancyRate,
  });
});

router.get("/dashboard/activity", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }

  const [payments, maintenance, applications] = await Promise.all([
    db.select({
      id: paymentsTable.id,
      amount: paymentsTable.amount,
      tenantId: paymentsTable.tenantId,
      createdAt: paymentsTable.createdAt,
    }).from(paymentsTable).where(eq(paymentsTable.ownerClerkUserId, userId)).orderBy(sql`${paymentsTable.createdAt} desc`).limit(5),
    db.select({
      id: maintenanceRequestsTable.id,
      title: maintenanceRequestsTable.title,
      status: maintenanceRequestsTable.status,
      createdAt: maintenanceRequestsTable.createdAt,
    }).from(maintenanceRequestsTable).where(eq(maintenanceRequestsTable.ownerClerkUserId, userId)).orderBy(sql`${maintenanceRequestsTable.createdAt} desc`).limit(5),
    db.select({
      id: applicationsTable.id,
      applicantName: applicationsTable.applicantName,
      status: applicationsTable.status,
      createdAt: applicationsTable.createdAt,
    }).from(applicationsTable).where(eq(applicationsTable.ownerClerkUserId, userId)).orderBy(sql`${applicationsTable.createdAt} desc`).limit(5),
  ]);

  const activity = [
    ...payments.map(p => ({ id: p.id, type: "payment", description: `Rent payment of $${p.amount} received`, propertyName: "", createdAt: p.createdAt?.toISOString() })),
    ...maintenance.map(m => ({ id: m.id, type: "maintenance", description: `Maintenance: ${m.title} (${m.status})`, propertyName: "", createdAt: m.createdAt?.toISOString() })),
    ...applications.map(a => ({ id: a.id, type: "application", description: `New application from ${a.applicantName}`, propertyName: "", createdAt: a.createdAt?.toISOString() })),
  ].sort((a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime()).slice(0, 20);

  res.json(activity);
});

export default router;
