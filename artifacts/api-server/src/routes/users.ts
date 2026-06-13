import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/me", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }

  let rows = await db.select().from(usersTable).where(eq(usersTable.clerkUserId, userId)).limit(1);
  if (!rows.length) {
    const [created] = await db.insert(usersTable).values({
      clerkUserId: userId,
      email: "",
      role: "manager",
      tier: "free",
      scanCreditsUsed: 0,
    }).returning();
    rows = [created];
  }
  res.json(rows[0]);
});

router.patch("/me", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { firstName, lastName, email } = req.body;
  let rows = await db.update(usersTable).set({ firstName, lastName, email })
    .where(eq(usersTable.clerkUserId, userId)).returning();
  if (!rows.length) {
    const [created] = await db.insert(usersTable).values({
      clerkUserId: userId,
      firstName: firstName ?? "",
      lastName: lastName ?? "",
      email: email ?? "",
      role: "manager",
      tier: "free",
      scanCreditsUsed: 0,
    }).returning();
    rows = [created];
  }
  res.json(rows[0]);
});

router.get("/subscription", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }

  const rows = await db.select().from(usersTable).where(eq(usersTable.clerkUserId, userId)).limit(1);
  const user = rows[0];
  if (!user) { res.status(404).json({ error: "Not found" }); return; }

  const tier = user.tier ?? "free";
  const planMap: Record<string, { planName: string; monthlyPrice: number }> = {
    free: { planName: "Free", monthlyPrice: 0 },
    pro: { planName: "Pro", monthlyPrice: 29 },
    business: { planName: "Business", monthlyPrice: 79 },
  };
  const plan = planMap[tier] ?? planMap.free;

  res.json({
    tier,
    status: tier === "free" ? "active" : "active",
    currentPeriodEnd: null,
    cancelAtPeriodEnd: false,
    ...plan,
  });
});

router.post("/subscription/checkout", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { tier } = req.body;
  res.json({ checkoutUrl: `/settings?upgrade=${tier}` });
});

export default router;
