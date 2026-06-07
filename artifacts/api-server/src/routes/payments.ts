import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, paymentsTable, tenantsTable, propertiesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

router.get("/payments", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { propertyId, tenantId } = req.query;

  const rows = await db.select({
    id: paymentsTable.id,
    propertyId: paymentsTable.propertyId,
    tenantId: paymentsTable.tenantId,
    tenantName: tenantsTable.firstName,
    tenantLastName: tenantsTable.lastName,
    amount: paymentsTable.amount,
    type: paymentsTable.type,
    status: paymentsTable.status,
    paymentDate: paymentsTable.paymentDate,
    notes: paymentsTable.notes,
    stripePaymentId: paymentsTable.stripePaymentId,
    createdAt: paymentsTable.createdAt,
  }).from(paymentsTable)
    .leftJoin(tenantsTable, eq(paymentsTable.tenantId, tenantsTable.id))
    .where(eq(paymentsTable.ownerClerkUserId, userId));

  const filtered = rows.filter(r => {
    if (propertyId && r.propertyId !== parseInt(propertyId as string)) return false;
    if (tenantId && r.tenantId !== parseInt(tenantId as string)) return false;
    return true;
  }).map(r => ({ ...r, tenantName: `${r.tenantName ?? ""} ${r.tenantLastName ?? ""}`.trim() }));
  res.json(filtered);
});

router.post("/payments", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { propertyId, tenantId, amount, type, status, paymentDate, notes } = req.body;
  const [row] = await db.insert(paymentsTable).values({
    ownerClerkUserId: userId, propertyId, tenantId, amount, type: type ?? "rent",
    status: status ?? "paid", paymentDate, notes: notes ?? null,
  }).returning();
  res.status(201).json(row);
});

router.post("/payments/checkout", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  res.json({ checkoutUrl: `${process.env.STRIPE_PAYMENT_CHECKOUT_URL ?? "#"}` });
});

export default router;
