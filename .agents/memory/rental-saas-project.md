---
name: Rental Property SaaS Project
description: Full context of the planned rental property management SaaS product — requirements, decisions, and domain research from initial conversation.
---

# Rental Property SaaS — Project Brief

## What We're Building
A multi-tenant SaaS product for rental property managers. Not a personal tool — a sellable/subscribable product for other property managers to use.

## Core Features
- AI receipt scanning (extract vendor, date, amount, category automatically)
- Receipt/expense logging tagged to specific properties
- Rent payment processing (Stripe)
- Tenant portal (maintenance requests, rent payment, document uploads, messaging)
- Property manager dashboard (income, expenses, properties overview)
- Year-end accounting exports (Schedule E–ready, profit/loss per property)
- Multi-team/manager support (higher tiers)

## Pricing & Tiers
- **Free tier**: Same as Pro but limited to 2 properties and 10–20 AI receipt scans/month
- **Pro tier**: Unlimited properties, unlimited AI scanning, full year-end exports, payment processing
- **Business tier**: Everything in Pro + multiple team members, custom branding, advanced analytics
- **No hard property limit** on any paid tier
- Small transaction fee on top of Stripe's fee for rent payments (additional revenue stream)

## Tech Decisions
- **Stripe**: For subscription billing (landlords paying us) AND rent collection (tenants paying landlords)
- **AI receipt scanning**: Cost absorbed into subscription pricing (not a separate charge to users)
- **Design feel**: Modern

## Domain Research
- ✅ **Propfolio.com** — available (only available option from initial list)
- ❌ Rentledger.com — parked
- ❌ Nestledger.com — registered
- ❌ Rentably.com — parked
- ❌ Proplify.com — active site
- ❌ Rentnest.com — active site
- ❌ Vaultrent.com — active competitor app (rent receipts + tenant tracking)
- ❌ Ledgerpad.com — registered

## Status
- Conversation only — nothing has been built yet
- User approved Propfolio.com as a candidate but did not confirm final name
- Continuing tomorrow
