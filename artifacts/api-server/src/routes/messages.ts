import { Router } from "express";
import { getAuth } from "@clerk/express";
import { db, messagesTable, messageThreadsTable, tenantsTable } from "@workspace/db";
import { eq, and, desc, sql } from "drizzle-orm";

const router = Router();

router.get("/messages/threads", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }

  const threads = await db.select({
    id: messageThreadsTable.id,
    subject: messageThreadsTable.subject,
    propertyId: messageThreadsTable.propertyId,
    tenantId: messageThreadsTable.tenantId,
    tenantFirstName: tenantsTable.firstName,
    tenantLastName: tenantsTable.lastName,
    lastMessageAt: messageThreadsTable.lastMessageAt,
    createdAt: messageThreadsTable.createdAt,
  }).from(messageThreadsTable)
    .leftJoin(tenantsTable, eq(messageThreadsTable.tenantId, tenantsTable.id))
    .where(eq(messageThreadsTable.ownerClerkUserId, userId))
    .orderBy(desc(messageThreadsTable.lastMessageAt));

  const result = await Promise.all(threads.map(async t => {
    const lastMsg = await db.select().from(messagesTable).where(eq(messagesTable.threadId, t.id)).orderBy(desc(messagesTable.createdAt)).limit(1);
    return {
      id: t.id,
      subject: t.subject,
      propertyId: t.propertyId,
      tenantId: t.tenantId,
      participantNames: [`${t.tenantFirstName ?? ""} ${t.tenantLastName ?? ""}`.trim(), "Manager"].filter(Boolean),
      lastMessageAt: t.lastMessageAt?.toISOString(),
      lastMessage: lastMsg[0]?.body ?? "",
      unreadCount: 0,
    };
  }));
  res.json(result);
});

router.get("/messages", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { threadId } = req.query;
  if (!threadId) { res.status(400).json({ error: "threadId required" }); return; }

  const thread = await db.select().from(messageThreadsTable).where(and(
    eq(messageThreadsTable.id, parseInt(threadId as string)),
    eq(messageThreadsTable.ownerClerkUserId, userId)
  )).limit(1);
  if (!thread.length) { res.status(404).json({ error: "Thread not found" }); return; }

  const rows = await db.select().from(messagesTable)
    .where(eq(messagesTable.threadId, parseInt(threadId as string)))
    .orderBy(messagesTable.createdAt);
  res.json(rows);
});

router.post("/messages/threads", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { subject, body, tenantId, propertyId } = req.body;
  if (!subject || !body) { res.status(400).json({ error: "subject and body required" }); return; }

  const [thread] = await db.insert(messageThreadsTable).values({
    ownerClerkUserId: userId,
    subject,
    propertyId: propertyId ?? null,
    tenantId: tenantId ?? null,
  }).returning();

  await db.insert(messagesTable).values({
    threadId: thread.id, senderId: userId, senderName: "Manager", body,
  });

  const tenant = tenantId
    ? await db.select().from(tenantsTable).where(eq(tenantsTable.id, tenantId)).limit(1)
    : [];

  res.status(201).json({
    id: thread.id,
    subject: thread.subject,
    propertyId: thread.propertyId,
    tenantId: thread.tenantId,
    participantNames: tenant[0] ? [`${tenant[0].firstName} ${tenant[0].lastName}`, "Manager"] : ["Manager"],
    lastMessageAt: thread.lastMessageAt?.toISOString() ?? new Date().toISOString(),
    lastMessage: body,
    unreadCount: 0,
  });
});

router.post("/messages", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { threadId, body, senderName } = req.body;

  let resolvedThreadId = threadId;
  if (!threadId) {
    const { subject, propertyId, tenantId } = req.body;
    const [thread] = await db.insert(messageThreadsTable).values({
      ownerClerkUserId: userId, subject: subject ?? "Message", propertyId: propertyId ?? null, tenantId: tenantId ?? null,
    }).returning();
    resolvedThreadId = thread.id;
  } else {
    await db.update(messageThreadsTable).set({ lastMessageAt: new Date() }).where(eq(messageThreadsTable.id, threadId));
  }

  const [msg] = await db.insert(messagesTable).values({
    threadId: resolvedThreadId, senderId: userId, senderName: senderName ?? "Manager", body,
  }).returning();
  res.status(201).json(msg);
});

export default router;
