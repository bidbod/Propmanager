import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { logger } from "../lib/logger";

const router = Router();

router.post("/auth/sync-user", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const existing = await db.select().from(usersTable).where(eq(usersTable.clerkUserId, userId)).limit(1);
    if (existing.length > 0) {
      res.json(existing[0]);
      return;
    }

    const email = (req.body?.email as string) ?? "";
    const firstName = (req.body?.firstName as string) ?? null;
    const lastName = (req.body?.lastName as string) ?? null;

    const [user] = await db.insert(usersTable).values({
      clerkUserId: userId,
      email,
      firstName,
      lastName,
      role: "manager",
      tier: "free",
    }).returning();

    req.log.info({ userId }, "New user created");
    res.status(201).json(user);
  } catch (err) {
    logger.error({ err }, "Failed to sync user");
    res.status(500).json({ error: "Failed to sync user" });
  }
});

export default router;
