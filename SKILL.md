---
name: solvera-platform-architecture
description: Master technical architecture, CMS operational schema, credentials, design tokens, and engineering guidelines for the Solvera Tech Labs enterprise consulting platform.
---

# Solvera Tech Labs — Engineering Architecture & CMS Specification

## 🏢 Platform Identity & Domain Scope
- **Brand Name:** Solvera Tech Labs (`solvera-tech.com`)
- **Core Value Proposition:** High-assurance Enterprise IT Consulting, Cloud Modernization (AWS/GCP/Kubernetes), Headless WordPress & WooCommerce Engineering, API System Modernization, Zero-Downtime Migration, and Sub-second Latency SLA Architecture.
- **Audience:** CTOs, VPs of Engineering, Technical Co-founders, Enterprise Directors.

---

## 🔐 Administrative Access & Security Credentials
The administrative control plane is hidden from public navigation and footers for security:
- **Admin URL Route:** `/admin` (e.g., `https://solvera-tech.com/admin` or `http://localhost:3000/admin`)
- **Default Super Administrator Account:**
  - **Email:** `admin@solvera-tech.com`
  - **Password:** `admin@solvera2026`
- **Fallback Passwords:** `solvera2026`
- **Role-Based Access Control:** `admin` (Super Admin), `editor` (Content & Media), `lead_manager` (CRM Inquiries).

---

## 🎨 Design System & Visual Tokens
- **Typography:**
  - **Headings & Display:** `Lato` (`font-heading`, Weights: 700 Bold, 900 Black).
  - **Body & Paragraphs:** `Open Sans` (`font-sans`, Weights: 400 Regular, 600 Semi-Bold).
  - **Code & Latency Benchmarks:** `JetBrains Mono` / monospace.
- **Color Hierarchy:**
  - **Primary Neutrals:** Deep Slate Canvas (`#020617`, `#0f172a`, `#1e293b`).
  - **Clean Backgrounds:** Pure & Soft Whites (`#ffffff`, `#f8fafc`).
  - **Aesthetic Accent:** Solvera Red (`#dc2626`, `#ef4444`, `bg-red-600`, `text-red-600`).
  - **Success / SLA:** Emerald (`#059669`, `#10b981`).
- **Layout Principles:**
  - Strict Anti-Slop enforcement: No arbitrary purple-to-blue gradients, no neon cyan on dark backgrounds.
  - High-contrast readable typography with spacious padding math (`p-6` to `p-12`).

---

## 🗄️ Database Schema & Storage Persistence Engine
The application uses a hybrid dual-layer storage engine:
1. **Durable Cloud Database (Supabase PostgreSQL):** Used in production when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are provided.
2. **Deterministic Client-Side Fallback (`localStorage`):** Enables full offline-first editing, previews, testing, and zero-config deployment.

### Storage Keys & Entity Schemas:
- `solvera_settings_v1`: Global site config, phone, email, address, SEO defaults, Google/Bing verification tokens.
- `solvera_services_v1`: 6 core disciplines (Web Dev, Cloud Architecture, Security, DevOps, UI/UX, WordPress Engineering).
- `solvera_portfolio_v1`: Case studies with quantifiable KPI metrics (e.g., -68% TTFB, +320% throughput).
- `solvera_blog_posts_v1`: Technical engineering whitepapers with markdown support and tag filters.
- `solvera_hero_slides_v1`: Multi-slide hero carousel banners with customizable highlighted phrases, subtitles, CTAs, and background images.
- `solvera_media_items_v1`: Media and asset library (images, diagrams, PDFs, logos, vector icons).
- `solvera_leads_v1`: CRM inquiries from contact forms, free audit modal, and whitepaper downloads.
- `solvera_users_v1`: Operator accounts with hashed/encrypted password credentials.
- `solvera_activity_logs_v1`: Immutable audit trail tracking logins, updates, deletions, and snapshot restores.
- `solvera_performance_v1`: Core Web Vitals telemetry (LCP, INP, CLS, TTFB, cache hit ratio).
- `solvera_seo_pages_v1`: Route-level SEO metadata and live Google SERP snippet previews.
- `solvera_redirects_v1`: HTTP 301/302 URL redirection table.
- `solvera_snapshots_v1`: Point-in-time full database disaster recovery backups.

---

## 🧭 Application Routes & Navigation
- `/` — Homepage featuring Dynamic Hero Slider, Diagnostic Matrix, Services, WordPress Architecture, Case Studies, and Testimonials.
- `/services` & `/services/:slug` — Enterprise Service Lines with deliverables, tech stacks, and SLA guarantees.
- `/portfolio` & `/portfolio/:slug` — Real-world Engineering Case Studies with before/after architecture diffs.
- `/blog` & `/blog/:slug` — Technical whitepapers and engineering articles.
- `/diagnostic` — Interactive Solvera Tech Debt & Cloud Modernization Diagnostic Matrix.
- `/pricing` — Transparent Retainer, Fixed-Scope Sprint, and Dedicated Pod Engagement Models.
- `/about` — Executive Leadership, Engineering Methodology, and Security Certifications.
- `/contact` — Priority Discovery Intake Form with 24-hr NDA guarantee.
- `/faq` — Comprehensive Client Knowledgebase.
- `/admin` — CMS Control Center with 12 management modules.

---

## ⚡ Client Acquisition & Conversion Strategy (Best Practices)
1. **Free 30-Min Architecture Audit (`QuickAuditModal.tsx`):**
   - High-converting modal targeting CTOs/founders who need fast bottleneck diagnostics.
   - Captured leads are auto-routed to `db.submitLead()` with priority status.
2. **Downloadable Technical Whitepaper Lead Magnet (`WhitepaperLeadModal.tsx`):**
   - Gated 38-page enterprise optimization guide captures corporate work emails into the CRM.
3. **Direct Mail Floating Trigger (`FloatingEmailButton.tsx`):**
   - Sticky bottom-right floating trigger with 1-click email client launcher and clipboard copy.
4. **Solvera Interactive Diagnostic Matrix (`DiagnosticMatrix.tsx`):**
   - Calculates custom technical debt index and recommends tailored engagement models.

---

## 🛠️ CLI Commands
- **Development Server:** `npm run dev` (Runs on port 3000)
- **Production Build:** `npm run build` (Compiles TypeScript & builds Vite bundle to `dist/`)
- **Linting:** `npm run lint` (Validates types via `tsc --noEmit`)
