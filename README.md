# Solvera Tech Labs — Enterprise IT Consulting & Web Architecture Platform

[![TypeScript](https://img.shields.io/badge/TypeScript-5.5+-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3+-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Uptime SLA](https://img.shields.io/badge/Uptime_SLA-99.99%25-emerald)](https://solvera-tech.com)
[![Core Web Vitals](https://img.shields.io/badge/LCP-<0.8s-brightgreen)](https://solvera-tech.com)

**Solvera Tech Labs** (`solvera-tech.com`) is an engineering-first IT consulting platform built with modern React, TypeScript, and Tailwind CSS. Designed for technology leaders, CTOs, and VPs of Engineering seeking high-velocity system modernization, cloud infrastructure optimization, custom WordPress/WooCommerce engineering, and resilient zero-downtime architectures.

---

## 📑 Table of Contents

1. [Key Features & Architecture](#-key-features--architecture)
2. [Design & Typography System](#-design--typography-system)
3. [CMS Admin Portal & Credentials](#-cms-admin-portal--credentials)
4. [Quickstart (Local Development)](#-quickstart-local-development)
5. [GitHub Setup & Push Guide](#-github-setup--push-guide)
6. [Deployment Tutorials](#-deployment-tutorials)
   - [Deploying to Vercel](#deploying-to-vercel)
   - [Deploying to Netlify](#deploying-to-netlify)
   - [Deploying to Google Cloud Run / Docker](#deploying-to-google-cloud-run--docker)
7. [Supabase Database Setup (Optional)](#-supabase-database-setup-optional)
8. [Environment Variables](#-environment-variables)

---

## 🚀 Key Features & Architecture

- **Media & Asset Library Manager (CMS):** Centralized asset repository to manage hero banners, system architecture diagrams, client logos, whitepapers, and blog illustrations with instant copyable CDN URLs, search, and category filters.
- **Priority Client Acquisition & Fast-Track Audit:** High-converting 30-minute CTO Architecture Audit request modal (`QuickAuditModal`) with guaranteed 24-hour mutual NDA execution.
- **Dynamic Hero Slider (CMS Managed):** Multi-slide carousel with customizable titles, wavy highlighted phrases, subtitles, CTAs, metrics badges, and background imagery.
- **Enterprise Service Lines:** 6 core disciplines including Cloud Native Migration, Security/Compliance, API Systems, DevOps/SRE, UI/UX Systems, and dedicated **WordPress & WooCommerce Engineering**.
- **Live Solvera Diagnostic Matrix:** Interactive browser-based system health analyzer calculating technical debt index and cloud optimization priorities.
- **SEO Metadata Manager:** Per-page meta tags, canonical URLs, robots directives, live Google SERP snippet previews, and social share card visualizers.
- **Real-Time Performance Dashboard:** Live telemetry monitoring Core Web Vitals (LCP, INP, CLS, TTFB), edge cache hit ratio, and 100/100 Lighthouse audit scores.
- **Automated XML Sitemap Generator:** Real-time dynamic `sitemap.xml` synthesizer indexing all pages, services, case studies, and engineering blog articles with one-click download & search engine ping.
- **Client & Operator Activity Logs:** Immutable audit trail tracking logins, data modifications, lead submissions, and backup snapshots.
- **Operator User Management:** Role-based access control (Super Admin, Editor, Lead Manager) with password hashing and session tokens.
- **Full Data Backup & Disaster Recovery:** One-click JSON snapshot exports and instant schema restoration.
- **Direct Mail Floating Action Button:** Sticky bottom-right floating trigger with 1-click email client launcher and clipboard copy.

---

## 🎨 Design & Typography System

- **Headings & Display Typography:** `Lato` (Weights: 700 Bold, 900 Black) for clean, geometric precision.
- **Body & Paragraphs:** `Open Sans` (Weights: 400 Regular, 600 Semi-Bold) for optimal readability across technical whitepapers and documentation.
- **Monospace Code/Data:** `JetBrains Mono` / system monospace for latency benchmarks and terminal logs.
- **Color Hierarchy:** Deep Slate Neutrals (`#020617`, `#0f172a`), Clean White backgrounds (`#ffffff`), with Solvera Red accents (`#dc2626`, `#ef4444`).

---

## 🔐 CMS Admin Portal & Credentials

The CMS management portal is intentionally hidden from public footer links for enhanced security. Access the administrative control center directly via:

👉 **URL:** `/admin` (e.g. `https://solvera-tech.com/admin` or `http://localhost:3000/admin`)

### Default Super Administrator Credentials:
- **Email:** `admin@solvera-tech.com`
- **Password:** `admin@solvera2026`

*Tip: You can add and manage additional operator users with specific permissions under the **Operator Users** tab inside the admin portal.*

---

## 💻 Quickstart (Local Development)

### Prerequisites
- Node.js 18.x or 20.x+
- npm 9+ or pnpm/yarn

### 1. Clone or Extract the Project
```bash
git clone https://github.com/your-username/solvera-tech-labs.git
cd solvera-tech-labs
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
The application will be live at `http://localhost:3000`.

### 4. Build for Production
```bash
npm run build
```
Compiled static assets will be generated in the `dist/` directory.

---

## 🐙 GitHub Setup & Push Guide

To push this codebase to your own GitHub repository:

```bash
# 1. Initialize git repository if not already done
git init

# 2. Add all project files
git add .

# 3. Create initial commit
git commit -m "feat: complete Solvera Tech Labs production platform"

# 4. Rename main branch
git branch -M main

# 5. Link to your remote GitHub repository
git remote add origin https://github.com/<your-username>/solvera-tech-labs.git

# 6. Push to GitHub
git push -u origin main
```

---

## 🌐 Deployment Tutorials

### Deploying to Vercel

1. Push your code to GitHub.
2. Sign in to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import your `solvera-tech-labs` repository.
4. Set Build Settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. *(Optional)* Under **Environment Variables**, add any Supabase keys if using cloud database.
6. Click **Deploy**.
7. Under **Domains**, add `solvera-tech.com` and point your DNS A / CNAME records to Vercel.

### Deploying to Netlify

1. Log in to [Netlify](https://netlify.com/) and choose **"Import from Git"**.
2. Select your repository.
3. Configure Build Settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Add a `public/_redirects` file with the following line for SPA routing:
   ```text
   /*    /index.html   200
   ```
5. Click **Deploy Site**.

### Deploying to Google Cloud Run / Docker

Create a `Dockerfile` in the root directory:

```dockerfile
# Step 1: Build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Step 2: Serve stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:
```nginx
server {
    listen 3000;
    location / {
        root /usr/share/nginx/html;
        index index.html index.htm;
        try_files $uri $uri/ /index.html;
    }
}
```

Build and run with Docker:
```bash
docker build -t solvera-tech-labs .
docker run -p 3000:3000 solvera-tech-labs
```

---

## 🗄️ Supabase Database Setup (Optional)

The application features a zero-configuration persistent storage engine that works out of the box using client-side localStorage. To connect a durable Supabase PostgreSQL database:

1. Create a project at [Supabase](https://supabase.com/).
2. Copy your Project URL and anon API Key.
3. Create `.env` from `.env.example`:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```
4. Run the schema migrations from `src/lib/supabase.ts` in your Supabase SQL editor.

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env`:

```env
# Optional Supabase Integration
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

---

## 🛡️ License & Copyright

Copyright © 2026 **Solvera Tech Labs** (`solvera-tech.com`). All rights reserved.
Built for high-assurance enterprise computing.
