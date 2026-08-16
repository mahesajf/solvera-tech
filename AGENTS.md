# Solvera Tech Labs — AI Agent Instructions & Project Context

> **Persistent System Context & Coding Standards for Solvera Tech Labs (`solvera-tech.com`)**

---

## 🎯 Executive Summary
Solvera Tech Labs is a high-assurance enterprise IT consulting and cloud architecture platform built with React 18, TypeScript, Tailwind CSS, and Vite.

When working on this repository, all AI agents and developers **MUST** adhere to the following rules:

---

## 🎨 Visual & Typography Rules
1. **Typography Pairing:**
   - **Headings:** Always use `Lato` (`font-heading`, `font-bold` or `font-black`).
   - **Body text:** Always use `Open Sans` (`font-sans`, `text-slate-600` to `text-slate-800`).
   - **Code/Benchmarks:** Monospace (`font-mono`, `text-xs`).
2. **Color Palette:**
   - Neutral slate canvases (`#020617`, `#0f172a`, `#1e293b`, `bg-slate-900`, `bg-white`, `bg-slate-50`).
   - Solvera Red primary accent (`#dc2626`, `bg-red-600`, `text-red-600`).
   - Emerald for SLA metrics (`#059669`, `text-emerald-600`).
3. **Anti-Slop Directive:**
   - No generic purple/blue gradients or neon cyan text on dark mode.
   - Generous container padding (`p-6` to `p-12`), clean card borders (`border border-slate-200`).

---

## 🔐 Administrative CMS Credentials
- **Access Route:** `/admin`
- **Super Administrator:**
  - **Email:** `admin@solvera-tech.com`
  - **Password:** `admin@solvera2026` (also accepts `solvera2026`)

---

## 🗃️ CMS Modules & Storage Layer
All data operations are channeled through `src/lib/supabase.ts` with local storage fallback (`STORAGE_KEYS`):
- `getSettings()` / `updateSettings()`
- `getServices()` / `saveService()` / `deleteService()`
- `getPortfolio()` / `savePortfolioItem()` / `deletePortfolioItem()`
- `getBlogPosts()` / `saveBlogPost()` / `deleteBlogPost()`
- `getHeroSlides()` / `saveHeroSlide()` / `deleteHeroSlide()`
- `getMedia()` / `saveMedia()` / `deleteMedia()`
- `getLeads()` / `submitLead()` / `updateLeadStatus()`
- `getUsers()` / `saveUser()` / `deleteUser()`
- `getActivityLogs()` / `logActivity()`
- `getPerformanceMetrics()` / `updatePerformanceMetrics()`
- `getSEOPages()` / `saveSEOPage()`
- `getBackups()` / `createSnapshot()` / `restoreBackup()`

---

## 🚀 Client Acquisition Features
1. **Quick Audit Modal (`QuickAuditModal.tsx`):** Fast 30-minute CTO architecture audit request with 4-hr NDA response guarantee.
2. **Whitepaper Lead Capture Modal (`WhitepaperLeadModal.tsx`):** Gated technical report downloads to capture enterprise prospect contacts.
3. **Dynamic Hero Slider (`HeroSection.tsx` & `AdminHeroSlider.tsx`):** Multi-slide carousel with customizable CTAs and metric badges.
4. **Media Manager (`AdminMediaManager.tsx`):** Asset repository for hero images, architecture diagrams, and PDFs.
5. **Interactive Diagnostic Matrix (`DiagnosticMatrix.tsx`):** System health and tech-debt calculator.
6. **SEO & Performance Telemetry (`AdminSEOMetadata.tsx` & `AdminPerformance.tsx`):** Real-time Core Web Vitals and Google SERP manager.
