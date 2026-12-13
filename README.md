# Booked — An AI Sales Agent You Pay Only for Verified Results

**Booked** is an autonomous AI sales agent that researches prospects, writes personalised outbound emails, handles replies and objections, books calendar-verified meetings, and closes deals — **charging `$0/seat` and billing strictly for verified outcomes** via **18 live Stripe Billing, Entitlements & Agentic Commerce APIs**.

![Booked Single-Page Live Stripe Demo Command Center](public/screenshots/01-booked-command-center.png)

---

## Why Booked?

Legacy AI SDR tools charge **$500–$2,000 per seat/month** whether they generate 20 pipeline meetings or zero, forcing buyers to bear 100% of the risk and causing 60%+ annual churn.

**Booked** flips the model by making **Stripe Billing the autonomous agent's real-time financial control plane**:
- **Graduated Outcome Billing Meters (`v1` & `v2`):**
  - **Lead Researched:** `$0.05 → $0.04 → $0.03` (graduated volume brackets)
  - **Positive Reply:** `$2.00 → $1.75 → $1.50`
  - **Calendar-Verified Meeting:** `$25.00 → $22.50 → $20.00` (charged only once attendance is verified)
- **Prepaid Credit Grants & Budget Circuit Breakers:** Buyers top up prepaid `billing.creditGrants` (`$50` / `$100` / `$250`). Booked checks its balance inside an atomic PostgreSQL transaction before every paid step, fires `billing.alerts` at `80%` (`[WARN]`) and `100%` (`[CAP]`), pauses on `invoice.payment_failed`, and supports autonomous off-session Auto-Recharge (`paymentIntents` + `CreditGrant`).
- **In-App Embedded Checkout & Global Cross-Border Scale:** Slide-over `ui_mode: "embedded_page"` Checkout with multi-currency **Booked Pro** Entitlements (`USD`, `EUR`, `GBP`, `SGD`, `INR`), Adaptive Pricing, and B2B VAT/GST Tax ID collection so an Indian startup sells to the US, EU, UK & Southeast Asia from day one.
- **Closed-Loop Agentic Deal Closing:** Generates live `buy.stripe.com` Deal Payment Links + finalized B2B Stripe `Quotes` from any prospect run; webhook payment automatically transitions the CRM `Deal` to **Closed Won (`100%`)**.
- **7-Day 1-Click Dispute Protection & 30-Day Test Clocks:** No-shows cancel via `billing.meterEventAdjustments` (`<24h`) or promotional `CreditGrant` (`>24h`), and Test Clocks compress a month of autonomous work into an itemized outcome invoice in ~25 seconds.

---

## Architecture

```mermaid
flowchart LR
    Buyer["Global Buyer (US / EU / SG / IN)"] -->|"Embedded Checkout + Adaptive Pricing"| Grant["Stripe CreditGrant ($50 / $100 / $250)"]
    Buyer -->|"Multi-Currency Pro Sub"| Ent["Stripe Entitlements (Autopilot · 200/d · Multi-ICP)"]
    Grant --> Gate["Pre-Flight Atomic Postgres Budget Gate"]
    Ent --> Gate
    Gate -->|"Balance >= Tier Price"| Agent["Booked Autonomous Sales Agent"]
    Agent -->|"Research ($0.05) · Reply ($2) · Meeting ($25)"| Outbox["Idempotent Outbox + Wallet Debit"]
    Outbox -->|"v1 meterEvents & v2 meterEventSession"| Meters["Stripe Graduated Billing Meters"]
    Meters --> Alerts["Stripe Billing Alerts ([WARN] 80% / [CAP] 100%)"]
    Alerts -->|"Off-Session PaymentIntent"| Recharge["Auto-Recharge + Resume Agent"]
    Agent -->|"paymentLinks + quotes.finalizeQuote"| Deal["CRM Deal -> Closed Won (100%)"]
    Meters -->|"30-Day Test Clock"| Invoice["Itemized Outcome Invoice (-CreditGrant Applied)"]
```

---

## Key Routes (Zero Login Required for Judges)

| Route | Purpose |
|---|---|
| **`/` & `/pitch`** | Executive Pitch Showcase + Interactive Graduated Outcome, Multi-Currency & ROI Simulator + Timed 2-Min Demo Script |
| **`/stripe-demo`** | Single-Page Interactive Demo Command Center (1-click **Run Guided Full-Stack Demo** + all 7 live Stripe stations + real-time API stream) |
| **`/booked`** | Autonomous Sales Agent Dashboard, Funnel, Prospect Runs & 1-Click Deal Payment Links |
| **`/billing`** | Prepaid Credit Wallet, Embedded Checkout Packs, Multi-Currency Pro Entitlements & Dispute Refunds |
| **`POST /api/mcp`** | JSON-RPC 2.0 MCP Server exposing `stripe_get_credit_budget`, `stripe_preview_upcoming_invoice`, `stripe_create_deal_payment_link`, and `stripe_dispute_outcome_refund` |

---

## Deploy to Vercel in 60 Seconds

1. Push/import this repository in **[Vercel → Add New Project](https://vercel.com/new)** (Root Directory: `./` — auto-detected).
2. Add Environment Variables (Production):
   - `DATABASE_URL` & `DIRECT_URL` — PostgreSQL connection string (Neon / Supabase / RDS; `scripts/migrate-prod.ts` runs idempotently on deploy)
   - `AUTH_SECRET` — any 32+ char random string (`openssl rand -hex 32`)
   - `ENCRYPTION_KEY` — 64-char hex key (`openssl rand -hex 32`)
   - `STRIPE_SECRET_KEY` — Stripe Test Secret Key (`sk_test_...`)
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — Stripe Test Publishable Key (`pk_test_...`)
   - *(Optional)* `STRIPE_WEBHOOK_SECRET` — `whsec_...` for `/api/stripe/webhook`
3. Click **Deploy** — both `/` (Pitch & Calculator) and `/stripe-demo` (18-API Live Demo Hub) open publicly with **zero login required**.

---

## Local Development & Verification

```bash
npm ci
npx prisma migrate deploy

# Provision Stripe Billing Meters, Graduated Prices, Entitlements & Portal Config
STRIPE_SECRET_KEY=sk_test_... npm run stripe:setup

# Run 30-day Stripe Test Clock outcome invoice simulation
STRIPE_SECRET_KEY=sk_test_... npm run stripe:simulate-month

# Typecheck, Lint & Unit Tests
npx tsc --noEmit
npm run lint
npm test
```
