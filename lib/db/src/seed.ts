#!/usr/bin/env node
/**
 * Production seed script — populates the database with realistic test data
 * for a single manager account.
 *
 * Usage:
 *   # Step 1 — list users already in the DB (log into the app first):
 *   DATABASE_URL=<url> npx tsx src/seed.ts
 *
 *   # Step 2 — seed for your account:
 *   DATABASE_URL=<url> npx tsx src/seed.ts --clerk-id=user_xxxx
 *
 *   # Re-seed from scratch (deletes existing data for this user first):
 *   DATABASE_URL=<url> npx tsx src/seed.ts --clerk-id=user_xxxx --force
 */
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { eq } from "drizzle-orm";
import * as schema from "./schema/index.js";

const { Pool } = pg;

// ── CLI argument parsing ───────────────────────────────────────────────────
function getArg(flag: string): string | undefined {
  const args = process.argv.slice(2);
  const inline = args.find((a) => a.startsWith(`${flag}=`));
  if (inline) return inline.split("=").slice(1).join("=");
  const idx = args.indexOf(flag);
  if (idx !== -1 && args[idx + 1]) return args[idx + 1];
  return undefined;
}
const clerkId = getArg("--clerk-id");
const force = process.argv.includes("--force");

// ── Date helpers ───────────────────────────────────────────────────────────
function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
}
function monthsAgo(n: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() - n);
  return d.toISOString().split("T")[0];
}
function monthsFromNow(n: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() + n);
  return d.toISOString().split("T")[0];
}
function firstOfMonthAgo(n: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() - n);
  d.setDate(1);
  return d.toISOString().split("T")[0];
}

// ── Main ───────────────────────────────────────────────────────────────────
async function main() {
  if (!process.env.DATABASE_URL) {
    console.error("ERROR: DATABASE_URL environment variable is not set.");
    process.exit(1);
  }

  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle(pool, { schema });

  // No --clerk-id: list users so the person can find their ID
  if (!clerkId) {
    const users = await db
      .select({ clerkUserId: schema.usersTable.clerkUserId, email: schema.usersTable.email, tier: schema.usersTable.tier })
      .from(schema.usersTable);

    if (users.length === 0) {
      console.log("No users found in this database.");
      console.log("Log into the app first (that creates your user record), then run this script again.");
    } else {
      console.log("Users in the database:\n");
      users.forEach((u) =>
        console.log(`  clerk-id: ${u.clerkUserId}   email: ${u.email}   tier: ${u.tier}`)
      );
      console.log("\nRe-run with:\n  npx tsx src/seed.ts --clerk-id=<clerk-id>");
    }
    await pool.end();
    return;
  }

  // Verify the user exists
  const [user] = await db
    .select()
    .from(schema.usersTable)
    .where(eq(schema.usersTable.clerkUserId, clerkId));

  if (!user) {
    console.error(`No user with clerk-id "${clerkId}" found.`);
    console.error("Log into the app first so your account is created, then try again.");
    await pool.end();
    process.exit(1);
  }

  // Check for existing data
  const existing = await db
    .select({ id: schema.propertiesTable.id })
    .from(schema.propertiesTable)
    .where(eq(schema.propertiesTable.ownerClerkUserId, clerkId))
    .limit(1);

  if (existing.length > 0 && !force) {
    console.log(`User ${clerkId} already has data. Pass --force to wipe and re-seed.`);
    await pool.end();
    return;
  }

  if (force) {
    console.log("--force: deleting existing data for this user...");
    await db.delete(schema.messagesTable);
    await db.delete(schema.messageThreadsTable).where(eq(schema.messageThreadsTable.ownerClerkUserId, clerkId));
    await db.delete(schema.applicationsTable).where(eq(schema.applicationsTable.ownerClerkUserId, clerkId));
    await db.delete(schema.listingsTable).where(eq(schema.listingsTable.ownerClerkUserId, clerkId));
    await db.delete(schema.receiptsTable).where(eq(schema.receiptsTable.ownerClerkUserId, clerkId));
    await db.delete(schema.paymentsTable).where(eq(schema.paymentsTable.ownerClerkUserId, clerkId));
    await db.delete(schema.maintenanceRequestsTable).where(eq(schema.maintenanceRequestsTable.ownerClerkUserId, clerkId));
    await db.delete(schema.leasesTable).where(eq(schema.leasesTable.ownerClerkUserId, clerkId));
    await db.delete(schema.tenantsTable).where(eq(schema.tenantsTable.ownerClerkUserId, clerkId));
    await db.delete(schema.propertiesTable).where(eq(schema.propertiesTable.ownerClerkUserId, clerkId));
    console.log("Deleted.\n");
  }

  console.log(`Seeding data for ${user.email} (${clerkId})...\n`);

  // ── 1. Properties ──────────────────────────────────────────────────────
  const [prop1, prop2, prop3, prop4] = await db
    .insert(schema.propertiesTable)
    .values([
      {
        ownerClerkUserId: clerkId,
        name: "Maple Street House",
        address: "142 Maple Street",
        city: "Portland",
        state: "OR",
        zip: "97201",
        type: "single_family",
        status: "occupied",
        bedrooms: 3,
        bathrooms: "2.0",
        squareFeet: 1480,
        rentAmount: "2200.00",
        description: "A charming 3-bedroom craftsman with an updated kitchen and a fenced backyard.",
      },
      {
        ownerClerkUserId: clerkId,
        name: "Oak Avenue Duplex – Unit A",
        address: "87A Oak Avenue",
        city: "Portland",
        state: "OR",
        zip: "97202",
        type: "duplex",
        status: "occupied",
        bedrooms: 2,
        bathrooms: "1.0",
        squareFeet: 920,
        rentAmount: "1650.00",
        description: "Upper unit of a well-maintained duplex. New flooring throughout.",
      },
      {
        ownerClerkUserId: clerkId,
        name: "Pine Court Condo #4",
        address: "310 Pine Court #4",
        city: "Beaverton",
        state: "OR",
        zip: "97005",
        type: "condo",
        status: "occupied",
        bedrooms: 1,
        bathrooms: "1.0",
        squareFeet: 680,
        rentAmount: "1350.00",
        description: "Ground-floor condo with covered parking and in-unit laundry.",
      },
      {
        ownerClerkUserId: clerkId,
        name: "Elm Street Bungalow",
        address: "29 Elm Street",
        city: "Hillsboro",
        state: "OR",
        zip: "97124",
        type: "single_family",
        status: "vacant",
        bedrooms: 2,
        bathrooms: "1.0",
        squareFeet: 1020,
        rentAmount: "1500.00",
        description: "Freshly painted 2-bed bungalow available now. Large covered porch.",
      },
    ])
    .returning();
  console.log("  Created 4 properties");

  // ── 2. Tenants ─────────────────────────────────────────────────────────
  const [t1, t2, t3] = await db
    .insert(schema.tenantsTable)
    .values([
      {
        ownerClerkUserId: clerkId,
        firstName: "Sarah",
        lastName: "Mitchell",
        email: "sarah.mitchell@example.com",
        phone: "503-555-0142",
        status: "active",
        propertyId: prop1.id,
        leaseStartDate: monthsAgo(10),
        leaseEndDate: monthsFromNow(2),
        rentAmount: "2200.00",
      },
      {
        ownerClerkUserId: clerkId,
        firstName: "James",
        lastName: "Ortega",
        email: "j.ortega@example.com",
        phone: "503-555-0187",
        status: "active",
        propertyId: prop2.id,
        leaseStartDate: monthsAgo(6),
        leaseEndDate: monthsFromNow(6),
        rentAmount: "1650.00",
      },
      {
        ownerClerkUserId: clerkId,
        firstName: "Priya",
        lastName: "Nair",
        email: "priya.nair@example.com",
        phone: "503-555-0231",
        status: "active",
        propertyId: prop3.id,
        leaseStartDate: monthsAgo(14),
        leaseEndDate: monthsFromNow(10),
        rentAmount: "1350.00",
      },
    ])
    .returning();

  // Link tenants to properties
  await db.update(schema.propertiesTable).set({ currentTenantId: t1.id }).where(eq(schema.propertiesTable.id, prop1.id));
  await db.update(schema.propertiesTable).set({ currentTenantId: t2.id }).where(eq(schema.propertiesTable.id, prop2.id));
  await db.update(schema.propertiesTable).set({ currentTenantId: t3.id }).where(eq(schema.propertiesTable.id, prop3.id));
  console.log("  Created 3 tenants");

  // ── 3. Leases ──────────────────────────────────────────────────────────
  await db.insert(schema.leasesTable).values([
    {
      ownerClerkUserId: clerkId,
      propertyId: prop1.id,
      tenantId: t1.id,
      startDate: monthsAgo(10),
      endDate: monthsFromNow(2),
      rentAmount: "2200.00",
      depositAmount: "2200.00",
      status: "active",
      signedByTenant: true,
      signedByManager: true,
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop2.id,
      tenantId: t2.id,
      startDate: monthsAgo(6),
      endDate: monthsFromNow(6),
      rentAmount: "1650.00",
      depositAmount: "1650.00",
      status: "active",
      signedByTenant: true,
      signedByManager: true,
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop3.id,
      tenantId: t3.id,
      startDate: monthsAgo(14),
      endDate: monthsFromNow(10),
      rentAmount: "1350.00",
      depositAmount: "1350.00",
      status: "active",
      signedByTenant: true,
      signedByManager: true,
    },
  ]);
  console.log("  Created 3 leases");

  // ── 4. Payment history (6 months per tenant) ───────────────────────────
  const paymentRows: schema.InsertPayment[] = [];
  const tenantProps: Array<{ tenant: typeof t1; property: typeof prop1; amount: string }> = [
    { tenant: t1, property: prop1, amount: "2200.00" },
    { tenant: t2, property: prop2, amount: "1650.00" },
    { tenant: t3, property: prop3, amount: "1350.00" },
  ];

  for (const { tenant, property, amount } of tenantProps) {
    for (let month = 5; month >= 0; month--) {
      paymentRows.push({
        ownerClerkUserId: clerkId,
        propertyId: property.id,
        tenantId: tenant.id,
        amount,
        type: "rent",
        status: month === 0 ? "pending" : "paid",
        paymentDate: firstOfMonthAgo(month),
      });
    }
  }
  // Add one late fee
  paymentRows.push({
    ownerClerkUserId: clerkId,
    propertyId: prop2.id,
    tenantId: t2.id,
    amount: "75.00",
    type: "late_fee",
    status: "paid",
    paymentDate: firstOfMonthAgo(3),
    notes: "Late fee — payment received 8 days past due",
  });

  await db.insert(schema.paymentsTable).values(paymentRows);
  console.log(`  Created ${paymentRows.length} payments`);

  // ── 5. Maintenance requests ────────────────────────────────────────────
  await db.insert(schema.maintenanceRequestsTable).values([
    {
      ownerClerkUserId: clerkId,
      propertyId: prop1.id,
      tenantId: t1.id,
      title: "Kitchen faucet dripping",
      description: "The hot water faucet in the kitchen has been dripping constantly for the past week.",
      priority: "low",
      status: "open",
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop2.id,
      tenantId: t2.id,
      title: "Bathroom exhaust fan not working",
      description: "The exhaust fan in the bathroom has stopped working. Moisture is building up on the ceiling.",
      priority: "medium",
      status: "in_progress",
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop1.id,
      tenantId: t1.id,
      title: "Front door lock sticking",
      description: "The deadbolt on the front door requires significant force to turn. Concerned about getting locked out.",
      priority: "high",
      status: "open",
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop3.id,
      tenantId: t3.id,
      title: "Dishwasher not draining",
      description: "Standing water in the dishwasher after each cycle. Running without using it for now.",
      priority: "medium",
      status: "open",
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop2.id,
      title: "Annual HVAC inspection",
      description: "Scheduled annual maintenance for the HVAC system before summer.",
      priority: "low",
      status: "resolved",
      resolvedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14),
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop4.id,
      title: "Touch-up paint before listing",
      description: "Front bedroom and hallway need paint touch-ups after previous tenant moved out.",
      priority: "medium",
      status: "resolved",
      resolvedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
    },
  ]);
  console.log("  Created 6 maintenance requests");

  // ── 6. Receipts ────────────────────────────────────────────────────────
  await db.insert(schema.receiptsTable).values([
    {
      ownerClerkUserId: clerkId,
      propertyId: prop1.id,
      amount: "312.47",
      vendor: "Home Depot",
      category: "Repairs & Maintenance",
      description: "Plumbing supplies — new P-trap, shut-off valve, faucet washers",
      date: daysAgo(45),
      aiScanned: true,
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop2.id,
      amount: "189.00",
      vendor: "Pacific HVAC Services",
      category: "Repairs & Maintenance",
      description: "Annual HVAC inspection and filter replacement",
      date: daysAgo(14),
      aiScanned: true,
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop1.id,
      amount: "2200.00",
      vendor: "Portland Property Insurance",
      category: "Insurance",
      description: "Annual homeowner insurance premium — Maple Street",
      date: daysAgo(90),
      aiScanned: false,
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop3.id,
      amount: "75.00",
      vendor: "Pine Court HOA",
      category: "HOA Fees",
      description: "Monthly HOA fee — June",
      date: daysAgo(10),
      aiScanned: false,
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop4.id,
      amount: "148.22",
      vendor: "Sherwin-Williams",
      category: "Repairs & Maintenance",
      description: "Interior paint — Accessible Beige, 2 gallons + rollers",
      date: daysAgo(6),
      aiScanned: true,
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop2.id,
      amount: "85.00",
      vendor: "CleanPro Services",
      category: "Cleaning",
      description: "Professional unit cleaning between tenants",
      date: daysAgo(180),
      aiScanned: false,
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop1.id,
      amount: "420.00",
      vendor: "Green Thumb Landscaping",
      category: "Landscaping",
      description: "Spring yard cleanup, gutter clearing, hedge trimming",
      date: daysAgo(60),
      aiScanned: false,
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop3.id,
      amount: "225.00",
      vendor: "OR Property Management LLC",
      category: "Professional Services",
      description: "Lease renewal processing fee",
      date: daysAgo(120),
      aiScanned: false,
    },
  ]);
  console.log("  Created 8 receipts");

  // ── 7. Listing for the vacant property ────────────────────────────────
  await db.insert(schema.listingsTable).values([
    {
      ownerClerkUserId: clerkId,
      propertyId: prop4.id,
      title: "Cozy 2BR Bungalow in Hillsboro — Available Now",
      description:
        "Freshly painted 2-bedroom, 1-bathroom bungalow on a quiet street in Hillsboro. Large covered porch, updated kitchen appliances, hardwood floors, and a private backyard. Close to MAX light rail and Intel campus. No pets. First, last, and deposit required.",
      rentAmount: "1500.00",
      availableDate: daysAgo(3),
      status: "active",
      syndicatedTo: ["Zillow", "Craigslist"],
    },
  ]);
  console.log("  Created 1 listing");

  // ── 8. Rental applications ─────────────────────────────────────────────
  await db.insert(schema.applicationsTable).values([
    {
      ownerClerkUserId: clerkId,
      propertyId: prop4.id,
      applicantName: "Daniel Cho",
      applicantEmail: "d.cho@example.com",
      applicantPhone: "503-555-0398",
      monthlyIncome: "5200.00",
      employer: "Intel Corporation",
      references: "Previous landlord: Karen Walsh, 503-555-0118",
      hasPets: false,
      status: "pending",
      notes: "Strong application. Verified employment. Scheduling showing for this weekend.",
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop4.id,
      applicantName: "Maya Torres",
      applicantEmail: "maya.torres@example.com",
      applicantPhone: "971-555-0057",
      monthlyIncome: "4800.00",
      employer: "Nike Inc.",
      references: "Previous landlord: Bob Nguyen, 503-555-0204",
      hasPets: true,
      status: "pending",
      notes: "1 small dog (under 20 lbs). Requested pet addendum. Good rental history.",
    },
    {
      ownerClerkUserId: clerkId,
      propertyId: prop1.id,
      applicantName: "Ethan Brooks",
      applicantEmail: "ethan.b@example.com",
      applicantPhone: "503-555-0762",
      monthlyIncome: "3100.00",
      employer: "Self-employed",
      status: "rejected",
      notes: "Income verification insufficient. Unable to provide 3 months of bank statements.",
    },
  ]);
  console.log("  Created 3 applications");

  // ── 9. Message threads ─────────────────────────────────────────────────
  const [thread1, thread2] = await db
    .insert(schema.messageThreadsTable)
    .values([
      {
        ownerClerkUserId: clerkId,
        propertyId: prop1.id,
        tenantId: t1.id,
        subject: "Kitchen faucet repair — follow-up",
        lastMessageAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
      },
      {
        ownerClerkUserId: clerkId,
        propertyId: prop2.id,
        tenantId: t2.id,
        subject: "Lease renewal options",
        lastMessageAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
      },
    ])
    .returning();

  await db.insert(schema.messagesTable).values([
    {
      threadId: thread1.id,
      senderId: t1.id.toString(),
      senderName: "Sarah Mitchell",
      body: "Hi, just following up on the dripping faucet in the kitchen. It's gotten a bit worse — now both hot and cold are dripping. Any update on when a plumber can come by?",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26),
    },
    {
      threadId: thread1.id,
      senderId: clerkId,
      senderName: "Property Manager",
      body: "Hi Sarah, sorry for the delay. I've scheduled a plumber for Thursday between 10am–12pm. Does that work for you?",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    },
    {
      threadId: thread1.id,
      senderId: t1.id.toString(),
      senderName: "Sarah Mitchell",
      body: "Thursday works perfectly. I'll be home. Thank you!",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    },
    {
      threadId: thread2.id,
      senderId: clerkId,
      senderName: "Property Manager",
      body: "Hi James, your lease is coming up for renewal in 6 months. I'd like to offer you a renewal at $1,700/month (+$50 from your current rate, reflecting increased market rates). Happy to discuss if you have questions.",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
    },
    {
      threadId: thread2.id,
      senderId: t2.id.toString(),
      senderName: "James Ortega",
      body: "Thanks for the heads up. The $50 increase is fine with me. I'm planning to stay — can you send over the renewal paperwork when it's ready?",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    },
  ]);
  console.log("  Created 2 message threads with conversations");

  await pool.end();

  console.log(`
Done! Your production database now has:
  - 4 properties (3 occupied, 1 vacant)
  - 3 tenants with active leases
  - ${paymentRows.length} payments (6 months history)
  - 6 maintenance requests
  - 8 receipts
  - 1 active listing
  - 3 applications
  - 2 message threads
`);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
