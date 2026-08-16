import { 
  SiteSettings, 
  Service, 
  PortfolioItem, 
  BlogPost, 
  BlogCategory, 
  Testimonial, 
  TeamMember, 
  Lead, 
  RedirectRule, 
  EngagementModel, 
  FAQItem,
  UserProfile,
  HeroSlide,
  ActivityLog,
  PerformanceMetricData,
  SEOPageMeta,
  MediaItem
} from '../types';

export const initialSiteSettings: SiteSettings = {
  site_name: 'Solvera Tech Labs',
  tagline: 'Precision IT Consulting, Cloud Infrastructure & Modern Web Engineering',
  logo_url: null, // Dynamic fallback to styled SVG wordmark
  favicon_url: null,
  contact_email: 'consulting@solvera-tech.com',
  contact_phone: '+1 (415) 890-3420',
  address: '580 Howard Street, Suite 400, San Francisco, CA 94105',
  working_hours: 'Mon – Fri: 08:00 – 18:00 PST (24/7 Priority SLA for Enterprise Tier)',
  social_links: {
    linkedin: 'https://linkedin.com/company/solvera-tech',
    github: 'https://github.com/solvera-tech',
    twitter: 'https://twitter.com/solveratech',
    dribbble: 'https://dribbble.com/solveratech',
  },
  seo_defaults: {
    meta_title: 'Solvera Tech Labs | IT Consulting, WordPress & Cloud Architecture',
    meta_description: 'We diagnose complex system bottlenecks, engineer resilient cloud infrastructures, build modern WordPress solutions, and deploy high-performance web applications.',
    og_image_url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&h=630&q=80',
    twitter_handle: '@solveratech',
    site_url: 'https://solvera-tech.com',
  },
  analytics_ids: {
    google_analytics: 'G-SOLVERA2026',
    google_tag_manager: 'GTM-SOLV99',
  },
  search_console_verification: 'google-site-verification=sv_9a87d6f54c3b2a1',
  bing_verification: 'msvalidate.01=BING_SOLVERA_TOKEN_2026',
};

export const initialServices: Service[] = [
  {
    id: 'srv-web-dev',
    slug: 'web-development',
    title: 'Web Development',
    icon_name: 'Code2',
    summary: 'Full-stack Next.js and React web applications engineered for sub-second latency, rigorous type safety, and clean API boundaries.',
    content: `<h3>Modern Full-Stack Engineering Without Technical Debt</h3>
<p>Modern enterprises cannot afford brittle single-page applications or bloated legacy architectures. At Solvera Tech Labs, we engineer web platforms using strict TypeScript paradigms, Next.js App Router, and modular component architectures that scale cleanly across millions of concurrent sessions.</p>
<h4>How We Execute:</h4>
<ul>
  <li><strong>Server-First Architecture:</strong> Leveraging React Server Components (RSC) and Edge runtime rendering to deliver instantaneous First Contentful Paint (< 0.8s) while slashing client bundle sizes.</li>
  <li><strong>Robust API Integration:</strong> Clean GraphQL and RESTful contract design with end-to-end Zod type validation from client to database layer.</li>
  <li><strong>Scalable State Management:</strong> Purpose-built caching strategies, TanStack Query synchronization, and zero unnecessary re-render overhead.</li>
</ul>
<p>Whether modernizing a legacy monolithic system or launching a mission-critical B2B dashboard, our solutions are built to be self-documenting, maintainable, and audit-ready.</p>`,
    features: [
      'Next.js App Router & React 19 Architecture',
      'End-to-End TypeScript & Zod Contract Validation',
      'Micro-Frontends & Design System Integration',
      'Sub-second Core Web Vitals Optimization',
      'Headless CMS & Custom Admin Workspaces',
      'Automated E2E Testing with Playwright & Jest'
    ],
    deliverables: [
      'Production-ready code repository with CI/CD automation',
      'Comprehensive OpenAPI / Swagger specification',
      'Living Storybook component library',
      'Performance audit report with 95+ Lighthouse baseline'
    ],
    tech_stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'PostgreSQL', 'Node.js', 'Redis'],
    position: 1,
    published: true,
    pricing_starting: '$8,500 / sprint',
    sla: '99.95% Availability Target',
    seo: {
      meta_title: 'Full-Stack Web Development Services | Solvera Tech Labs',
      meta_description: 'Custom React and Next.js web application development engineered for high performance, enterprise security, and maintainable architecture.',
      no_index: false
    }
  },
  {
    id: 'srv-wordpress',
    slug: 'wordpress-development',
    title: 'WordPress & WooCommerce Engineering',
    icon_name: 'Globe2',
    summary: 'Enterprise headless WordPress architectures, custom plugin/theme engineering, WooCommerce scaling, and sub-second Core Web Vitals remediation.',
    content: `<h3>Enterprise WordPress Without Speed or Security Compromises</h3>
<p>Over 40% of the web runs on WordPress, but most implementations suffer from plugin bloat, sluggish database queries, and fragile maintenance. Solvera Tech Labs re-engineers WordPress into an agile, highly secure, enterprise-grade content management foundation.</p>
<h4>Our WordPress Capabilities:</h4>
<ul>
  <li><strong>Headless WordPress & GraphQL:</strong> Decoupling WordPress as a pure headless CMS backend paired with high-performance Next.js or Astro frontends for instantaneous page transitions and airtight security.</li>
  <li><strong>Custom Plugin & Theme Development:</strong> Bespoke PHP 8.3+ and React Gutenberg block engineering built to strict WordPress VIP coding standards with zero third-party plugin bloat.</li>
  <li><strong>High-Volume WooCommerce Scaling:</strong> Database indexing, Redis object caching, custom checkout optimization, and decoupled inventory sync that effortlessly withstands flash sales.</li>
  <li><strong>Security Hardening & Malware Shield:</strong> Hardened wp-config architecture, automated file integrity monitoring, Cloudflare Enterprise WAF rules, and automated offsite backups.</li>
</ul>`,
    features: [
      'Headless WordPress with Next.js & WPGraphQL',
      'Custom Gutenberg Blocks & Full-Site Editing (FSE)',
      'WooCommerce High-Traffic Checkout Optimization',
      'Database De-bloating & Redis Object Cache Integration',
      'Enterprise Hosting Migration (WP Engine, Kinsta, AWS)',
      '100/100 Mobile Core Web Vitals Speed Optimization'
    ],
    deliverables: [
      'Clean custom theme/plugin repository with Git versioning',
      'Redis & OPcache configured server environment',
      'Security audit certification with malware remediation',
      'Editorial workflows and staff training documentation'
    ],
    tech_stack: ['WordPress VIP', 'PHP 8.3', 'WPGraphQL', 'WooCommerce', 'Redis', 'MySQL', 'Next.js', 'Tailwind CSS'],
    position: 2,
    published: true,
    pricing_starting: '$4,200 / sprint',
    sla: '100% Core Web Vitals Compliance Guarantee',
    seo: {
      meta_title: 'Enterprise WordPress & WooCommerce Development | Solvera Tech Labs',
      meta_description: 'Custom headless WordPress development, high-speed WooCommerce optimization, and custom plugin engineering by Solvera Tech Labs.',
      no_index: false
    }
  },
  {
    id: 'srv-devops-cloud',
    slug: 'devops-cloud',
    title: 'DevOps & Cloud Infrastructure',
    icon_name: 'Cloud',
    summary: 'Automated Kubernetes clusters, Infrastructure as Code with Terraform, and zero-downtime CI/CD pipelines on AWS, GCP, and Azure.',
    content: `<h3>Resilient Cloud Foundations for Fast-Moving Teams</h3>
<p>Infrastructure should be deterministic, auditable, and resilient to failure. Solvera Tech transforms brittle manual server configurations into automated, immutable cloud architectures managed completely as code.</p>
<h4>Core Engineering Focus:</h4>
<ul>
  <li><strong>Kubernetes & Container Orchestration:</strong> Production-grade EKS/GKE clusters with automated autoscaling (KEDA), Istio service mesh, and zero-trust mutual TLS.</li>
  <li><strong>Infrastructure as Code (IaC):</strong> Complete Terraform and OpenTofu modules with drift detection and pull-request plan validation.</li>
  <li><strong>CI/CD Pipelines:</strong> High-speed GitHub Actions and GitLab CI workflows that run parallelized linting, security vulnerability scanning, and blue/green production rollouts.</li>
  <li><strong>Cloud Cost Optimization:</strong> FinOps audits that routinely eliminate 25% to 45% of unoptimized cloud spend without sacrificing headroom.</li>
</ul>`,
    features: [
      'Terraform / OpenTofu Infrastructure as Code',
      'Production Kubernetes (EKS, GKE, AKS) & GitOps (ArgoCD)',
      'Automated CI/CD with Zero-Downtime Blue/Green Deployments',
      'FinOps Cloud Cost Reduction & Right-Sizing',
      'Centralized Telemetry (Prometheus, Grafana, OpenTelemetry)',
      'SOC2 / HIPAA Compliant Cloud Hardening'
    ],
    deliverables: [
      'Modular Terraform repository with multi-environment support',
      'Automated deployment pipelines with rollback safety',
      'Grafana observability dashboards & PagerDuty alerts',
      'Disaster recovery runbook with verified RTO/RPO targets'
    ],
    tech_stack: ['AWS', 'GCP', 'Kubernetes', 'Terraform', 'Docker', 'GitHub Actions', 'ArgoCD', 'Prometheus'],
    position: 3,
    published: true,
    pricing_starting: '$7,000 / sprint',
    sla: '< 15 min Critical Response Time',
    seo: {
      meta_title: 'Cloud Infrastructure & DevOps Consulting | Solvera Tech Labs',
      meta_description: 'Transform cloud operations with automated Kubernetes, Terraform IaC, FinOps cost control, and GitOps continuous delivery.',
      no_index: false
    }
  },
  {
    id: 'srv-seo-opt',
    slug: 'seo-optimization',
    title: 'SEO Optimization',
    icon_name: 'TrendingUp',
    summary: 'Technical search engineering, Core Web Vitals remediation, structured JSON-LD knowledge graphs, and scalable programmatic SEO.',
    content: `<h3>Engineered Search Visibility Built on Technical Dominance</h3>
<p>Search engines rank fast, well-structured, authoritative digital experiences. We treat SEO as an engineering discipline rather than a superficial checklist, resolving deep crawlability and indexation hurdles that hold back organic rankings.</p>
<h4>Our Technical SEO Pillars:</h4>
<ul>
  <li><strong>Core Web Vitals Engineering:</strong> Systematic elimination of layout shifts (CLS < 0.05), Largest Contentful Paint reduction (LCP < 1.8s), and interaction optimization (INP < 100ms).</li>
  <li><strong>Knowledge Graph & Semantic Markup:</strong> Custom JSON-LD schema networks that clearly communicate entity relationships to search crawlers and AI answer engines.</li>
  <li><strong>Programmatic Architecture:</strong> Scalable URL generation patterns and rendering pipelines designed to support thousands of high-ranking landing pages without duplicate content penalties.</li>
</ul>`,
    features: [
      'Deep Technical SEO & Log File Crawl Auditing',
      'Core Web Vitals Remediation & Bundle Optimization',
      'Comprehensive JSON-LD Schema Graphs',
      'Programmatic SEO Architecture & URL Routing',
      'Internationalization (hreflang) & Canonicalization',
      'AI Search Engine Visibility (SearchGPT, Perplexity Grounding)'
    ],
    deliverables: [
      'Full technical health audit with prioritized code PRs',
      'Automated schema generation modules for your CMS',
      'Crawl budget and indexation optimization blueprint',
      'Quarterly organic growth and SERP telemetry reporting'
    ],
    tech_stack: ['Next.js Metadata', 'Schema.org', 'Lighthouse CI', 'Screaming Frog', 'Search Console API', 'Semrush'],
    position: 4,
    published: true,
    pricing_starting: '$4,500 / month',
    sla: 'Weekly Rank Tracking & Instant Crawl Anomaly Alerts',
    seo: {
      meta_title: 'Technical SEO Consulting & Engineering | Solvera Tech Labs',
      meta_description: 'Enterprise technical SEO, Core Web Vitals optimization, JSON-LD schema architecture, and programmatic search engineering.',
      no_index: false
    }
  },
  {
    id: 'srv-creative-media',
    slug: 'creative-media-design',
    title: 'Creative Media & Design',
    icon_name: 'Palette',
    summary: 'B2B product UI/UX, robust Figma design systems, interactive data visualizers, and brand identity systems that convert.',
    content: `<h3>High-Fidelity Product Design Built for Technical Sophistication</h3>
<p>Great technical products should look as refined as their underlying code. We design clean, high-contrast digital interfaces that translate dense, complex workflows into intuitive user experiences.</p>
<h4>Our Design System Standards:</h4>
<ul>
  <li><strong>Tokenized Figma Libraries:</strong> Mathematical spacing scales, WCAG AAA accessible color palettes, and strict typography step ratios that map 1:1 to Tailwind CSS.</li>
  <li><strong>Interactive Prototyping:</strong> High-fidelity micro-interactions and state transitions tested with real users before writing a single line of production code.</li>
  <li><strong>Technical Visualizations:</strong> Bespoke SVG charts, architecture diagrams, and custom icon sets crafted specifically for developer tools and enterprise dashboards.</li>
</ul>`,
    features: [
      'Design Token Systems with Direct Code Parity',
      'B2B SaaS Product UI/UX & High-Density Dashboards',
      'Interactive Micro-Animations with Motion / Framer',
      'WCAG 2.1 AA/AAA Accessibility Compliance',
      'Developer Handoff with Auto-Generated Specifications',
      'Brand Identity Systems & Custom Vector Asset Libraries'
    ],
    deliverables: [
      'Complete Figma component ecosystem with responsive auto-layouts',
      'Design token JSON exports ready for Tailwind integration',
      'Interactive clickable prototype for investor/stakeholder demos',
      'Brand style guide detailing typography, color logic, and voice'
    ],
    tech_stack: ['Figma', 'Tailwind CSS', 'Motion', 'Radix UI', 'D3.js', 'Lucide Icons', 'Storybook'],
    position: 5,
    published: true,
    pricing_starting: '$6,500 / sprint',
    sla: 'Iterative Sprint Reviews Every 7 Days',
    seo: {
      meta_title: 'UI/UX Design Systems & Creative Media | Solvera Tech Labs',
      meta_description: 'Enterprise B2B product UI/UX design, tokenized design systems, and accessible brand identities for technical companies.',
      no_index: false
    }
  },
  {
    id: 'srv-maintenance-support',
    slug: 'web-maintenance-support',
    title: 'Web Maintenance & Support',
    icon_name: 'ShieldCheck',
    summary: '24/7 SLA uptime monitoring, automated vulnerability patching, database optimization, and emergency triage for mission-critical web assets.',
    content: `<h3>Uncompromising Reliability for Mission-Critical Infrastructure</h3>
<p>Downtime means lost revenue and degraded client trust. Solvera Tech Labs provides dedicated ongoing maintenance, continuous security scanning, and proactive engineering to keep your digital ecosystem running at peak performance.</p>
<h4>How We Protect Your Operations:</h4>
<ul>
  <li><strong>Active Uptime Monitoring:</strong> Multi-region synthetic health checks pinging your critical user journeys every 60 seconds with automated escalation protocols.</li>
  <li><strong>Security Hardening:</strong> Continuous dependency scanning (Dependabot/Snyk), automated framework updates, and rapid zero-day patch deployments.</li>
  <li><strong>Performance Guardrails:</strong> Continuous regression monitoring to ensure new feature releases never degrade database query speeds or Core Web Vitals.</li>
</ul>`,
    features: [
      'Guaranteed 15-Minute Response Time for Severity 1 Incidents',
      'Multi-Region Synthetic Health & API Monitoring',
      'Weekly Dependency Security Audits & Framework Upgrades',
      'Automated Offsite Database Backups with Point-in-Time Recovery',
      'Database Query Indexing & Cache Invalidation Tuning',
      'Dedicated Monthly Engineering Hours for Feature Enhancements'
    ],
    deliverables: [
      'Live status page with incident history and uptime records',
      'Monthly technical health report and security review',
      'Dedicated Slack / Teams direct engineering channel',
      'Continuous disaster recovery validation tests'
    ],
    tech_stack: ['Datadog', 'Sentry', 'BetterUptime', 'PostgreSQL', 'Redis', 'Cloudflare', 'GitHub Security'],
    position: 6,
    published: true,
    pricing_starting: '$2,800 / month',
    sla: '99.99% Uptime Guarantee with Financial SLA Credits',
    seo: {
      meta_title: 'Enterprise Web Maintenance & 24/7 SLA Support | Solvera Tech Labs',
      meta_description: 'SLA-backed web maintenance, automated security patching, performance monitoring, and emergency support for high-traffic platforms.',
      no_index: false
    }
  },
  {
    id: 'srv-copywriting-content',
    slug: 'copywriting-content-strategy',
    title: 'Copywriting & Content Strategy',
    icon_name: 'FileText',
    summary: 'Precision technical copywriting, developer documentation, B2B conversion narratives, and thought leadership that builds domain authority.',
    content: `<h3>Clear, Authoritative Communication for Complex Technical Products</h3>
<p>Technical audiences can instantly spot superficial marketing fluff. Our technical writers and strategists bridge the gap between engineering complexity and executive decision-making, crafting copy that earns credibility and drives conversions.</p>
<h4>Our Content Methodology:</h4>
<ul>
  <li><strong>Developer Documentation:</strong> Crystal-clear API references, step-by-step quickstart tutorials, and architectural overviews that eliminate developer onboarding friction.</li>
  <li><strong>B2B Enterprise Positioning:</strong> High-impact value propositions and landing page copy written in active, persuasive language that resonates with CTOs and VPs of Engineering.</li>
  <li><strong>Technical Case Studies:</strong> Compelling narratives highlighting architectural challenges, specific engineering interventions, and verifiable quantitative outcomes.</li>
</ul>`,
    features: [
      'Technical Documentation & OpenAPI Specification Writing',
      'B2B Enterprise Landing Page Copy & Conversion Architecture',
      'Engineering Case Study Storytelling & Metrics Deep Dives',
      'Executive Thought Leadership & Whitepapers',
      'SEO-Informed Technical Blog Content Pipelines',
      'Interactive Product Tour & Onboarding Copy'
    ],
    deliverables: [
      'Full website copy deck formatted for component implementation',
      'API documentation repository with runnable code samples',
      'Editorial content calendar aligned with target search queries',
      'Tone of voice guideline document for engineering teams'
    ],
    tech_stack: ['Markdown', 'OpenAPI / Swagger', 'MDX', 'Grammarly Business', 'Clearscope', 'Ahrefs'],
    position: 7,
    published: true,
    pricing_starting: '$3,800 / sprint',
    sla: 'Fast 5-Day Draft Turnaround with 2 Revision Cycles',
    seo: {
      meta_title: 'Technical Copywriting & B2B Content Strategy | Solvera Tech Labs',
      meta_description: 'Expert technical copywriting, developer documentation, enterprise case studies, and content strategy for IT and SaaS companies.',
      no_index: false
    }
  }
];

export const initialPortfolio: PortfolioItem[] = [
  {
    id: 'port-1',
    slug: 'fintech-core-modernization',
    title: 'High-Throughput Trading Gateway & Modernization',
    client: 'Apex Financial Technologies',
    industry: 'FinTech & Capital Markets',
    cover_image_url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80'
    ],
    summary: 'Modernized a legacy trading interface and API layer into a sub-10ms latency Next.js web platform handling over $450M in daily transaction volume.',
    challenge: 'Apex Financial was experiencing critical browser UI freezes during market volatility spikes due to an outdated Angular 1.x codebase coupled with unthrottled WebSocket payloads exceeding 50,000 updates/sec.',
    solution: 'Engineered a clean React 19 architecture utilizing WebAssembly-based message deserialization, off-main-thread Web Workers, and virtualized canvas charts. Implemented an edge-caching API gateway on Cloudflare Workers.',
    results: 'Eliminated client-side dropped frames completely, reduced memory consumption by 68%, and boosted order execution speed by 4.2x.',
    metrics: [
      { label: 'Latency Reduction', value: '-82%' },
      { label: 'Daily Trading Volume', value: '$450M+' },
      { label: 'UI Frame Rate', value: 'Solid 60 FPS' },
      { label: 'Memory Footprint', value: '-68%' }
    ],
    tags: ['Next.js', 'WebSockets', 'FinTech', 'High Performance'],
    tech_stack: ['Next.js', 'TypeScript', 'Web Workers', 'WebAssembly', 'Cloudflare Workers', 'Tailwind CSS'],
    published: true,
    featured: true,
    created_at: '2026-06-12',
    seo: {
      meta_title: 'Apex Financial Case Study | Solvera Tech',
      meta_description: 'How Solvera Tech built a high-throughput trading portal handling $450M daily with sub-10ms execution times.',
      no_index: false
    }
  },
  {
    id: 'port-2',
    slug: 'healthtech-cloud-migration',
    title: 'HIPAA-Compliant Multi-Region Kubernetes Migration',
    client: 'CardioPulse Health',
    industry: 'HealthTech & Telemedicine',
    cover_image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80'
    ],
    summary: 'Migrated 42 microservices to an automated AWS EKS cluster with zero customer downtime and achieved full HIPAA and SOC 2 Type II compliance.',
    challenge: 'Manual server deployments were causing 3-4 hours of maintenance downtime monthly, and lack of audit logging was stalling enterprise healthcare partner deals.',
    solution: 'Designed and deployed an Infrastructure as Code blueprint using Terraform, encrypted envelope storage in HashiCorp Vault, and GitOps pipelines via ArgoCD with automated security policy guardrails.',
    results: 'Attained 99.995% uptime across 18 consecutive months, cut annual AWS hosting expenses by $140,000, and unlocked $12M in hospital network contracts.',
    metrics: [
      { label: 'Uptime Achieved', value: '99.995%' },
      { label: 'Annual Cost Saved', value: '$140,000' },
      { label: 'Deployment Frequency', value: '18x / day' },
      { label: 'Audit Compliance', value: 'SOC2 & HIPAA' }
    ],
    tags: ['DevOps', 'Kubernetes', 'AWS', 'HIPAA', 'Terraform'],
    tech_stack: ['AWS EKS', 'Terraform', 'ArgoCD', 'HashiCorp Vault', 'Datadog', 'Docker'],
    published: true,
    featured: true,
    created_at: '2026-05-18',
    seo: {
      meta_title: 'CardioPulse Health Cloud Migration | Solvera Tech',
      meta_description: 'Complete multi-region AWS Kubernetes migration achieving 99.995% uptime and HIPAA compliance for HealthTech scale-up.',
      no_index: false
    }
  },
  {
    id: 'port-3',
    slug: 'ecommerce-seo-architecture',
    title: 'Programmatic Technical SEO & Core Web Vitals Overhaul',
    client: 'Nordic Gear Global',
    industry: 'E-Commerce & Retail',
    cover_image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'
    ],
    summary: 'Overhauled 85,000 product and category pages with dynamic ISR caching, structured schema graphs, and sub-1s LCP rendering.',
    challenge: 'A cumbersome monolithic storefront was failing Google Core Web Vitals on 92% of URLs, causing a steep 35% decline in organic search impressions over two quarters.',
    solution: 'Re-platformed the frontend to Next.js on Vercel with Incremental Static Regeneration (ISR), automated product variant schema graphs, and optimized WebP/AVIF asset pipelines.',
    results: 'Organic search revenue increased by 214% in 6 months, and mobile bounce rate dropped by 41% due to instant page transitions.',
    metrics: [
      { label: 'Organic Revenue', value: '+214%' },
      { label: 'Lighthouse Score', value: '99 / 100' },
      { label: 'LCP Speed', value: '1.1s' },
      { label: 'Indexed URLs', value: '85,000+' }
    ],
    tags: ['SEO', 'Next.js', 'E-Commerce', 'Core Web Vitals'],
    tech_stack: ['Next.js', 'Vercel Edge', 'Schema.org', 'Tailwind CSS', 'Shopify Storefront API'],
    published: true,
    featured: true,
    created_at: '2026-04-02',
    seo: {
      meta_title: 'Nordic Gear Programmatic SEO Case Study | Solvera Tech',
      meta_description: 'How Solvera Tech generated a 214% organic revenue lift through programmatic technical SEO and Next.js ISR.',
      no_index: false
    }
  },
  {
    id: 'port-4',
    slug: 'b2b-saas-design-system',
    title: 'Enterprise Design System & Token Architecture',
    client: 'DataFlow Systems',
    industry: 'B2B SaaS / Data Analytics',
    cover_image_url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80'
    ],
    summary: 'Built a unified design token system and component library across 5 engineering squads, accelerating sprint delivery by 3.5x.',
    challenge: 'Five disparate product teams were building fragmented UI elements, leading to code bloat, inconsistent user experience, and accessibility lawsuits risk.',
    solution: 'Designed an end-to-end tokenized component system in Figma with automated GitHub export actions, custom Tailwind themes, and WCAG AAA compliance testing.',
    results: 'Reduced front-end bug tickets by 54% and slashed new feature development cycle time from 6 weeks down to 11 days.',
    metrics: [
      { label: 'Dev Velocity', value: '3.5x Faster' },
      { label: 'UI Bug Reduction', value: '-54%' },
      { label: 'Components Built', value: '85+ Core' },
      { label: 'Accessibility', value: '100% WCAG AAA' }
    ],
    tags: ['Design System', 'UI/UX', 'Tailwind CSS', 'Accessibility'],
    tech_stack: ['Figma', 'React', 'Storybook', 'Tailwind CSS', 'Radix UI', 'Jest'],
    published: true,
    featured: false,
    created_at: '2026-03-15',
    seo: {
      meta_title: 'DataFlow Enterprise Design System | Solvera Tech',
      meta_description: 'Case study on creating a unified Figma-to-Code design token architecture for a rapid-growth SaaS platform.',
      no_index: false
    }
  },
  {
    id: 'port-5',
    slug: 'mission-critical-uptime-sla',
    title: 'High-Availability Database Tuning & 24/7 SLA Support',
    client: 'LogiChain Logistics',
    industry: 'Supply Chain & IoT',
    cover_image_url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
    ],
    summary: 'Stabilized an IoT tracking cluster receiving 1.2M events/minute with automated read replicas and sub-second failover recovery.',
    challenge: 'Sudden database locking during peak dispatch windows was causing cascading connection pool exhaustion and dropping live GPS telemetry.',
    solution: 'Re-architected PostgreSQL connection pooling with PgBouncer, implemented Redis write-behind buffers, and deployed 24/7 synthetic monitoring with automated failover.',
    results: 'Maintained 100% uptime through Black Friday cyber rush with zero telemetry packet loss.',
    metrics: [
      { label: 'Peak Ingestion', value: '1.2M msg/min' },
      { label: 'Uptime Record', value: '100%' },
      { label: 'Failover Window', value: '< 2.4s' },
      { label: 'Query P99 Time', value: '14ms' }
    ],
    tags: ['Database', 'PostgreSQL', 'Redis', '24/7 Support'],
    tech_stack: ['PostgreSQL', 'PgBouncer', 'Redis', 'BetterUptime', 'Docker', 'Grafana'],
    published: true,
    featured: false,
    created_at: '2026-02-10',
    seo: {
      meta_title: 'LogiChain High-Availability SLA Support | Solvera Tech',
      meta_description: 'Database stability and 24/7 SLA maintenance for global IoT logistics network processing 1.2M messages/min.',
      no_index: false
    }
  }
];

export const initialBlogCategories: BlogCategory[] = [
  { id: 'cat-eng', slug: 'engineering', name: 'Software Engineering', description: 'Deep dives into React, TypeScript, and modern web architectures.' },
  { id: 'cat-devops', slug: 'devops-cloud', name: 'DevOps & Cloud', description: 'Kubernetes patterns, Terraform best practices, and CI/CD pipelines.' },
  { id: 'cat-seo', slug: 'technical-seo', name: 'Technical SEO', description: 'Core Web Vitals, JSON-LD schema networks, and indexation strategy.' },
  { id: 'cat-design', slug: 'design-systems', name: 'Design Systems', description: 'Building token architectures and accessible high-density UI.' },
  { id: 'cat-reliability', slug: 'site-reliability', name: 'SRE & Performance', description: 'Database query tuning, caching layers, and high-availability design.' }
];

export const initialBlogPosts: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'eliminating-waterfalls-nextjs-rsc',
    title: 'Eliminating Data Fetching Waterfalls in Next.js Server Components',
    cover_image_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'A deep architectural guide to parallelizing nested async data requests and leveraging Suspense boundaries for instantaneous page loads.',
    content: `<h2>The Hidden Cost of Nested Async Boundaries</h2>
<p>When engineering large-scale enterprise web applications, data fetching waterfalls remain one of the most persistent causes of sluggish First Contentful Paint. While React Server Components (RSC) simplify data colocation, careless nested <code>await</code> calls can quickly serialize queries that should run concurrently.</p>

<h3>1. Anatomy of an Unintentional Waterfall</h3>
<p>Consider a standard dashboard view where a layout fetches organization metadata, followed by a child view fetching metrics, followed by a sidebar fetching user permissions. When each component sequentially awaits its promise, the total load time equals <strong>T(org) + T(metrics) + T(permissions)</strong>.</p>

<pre><code>// ❌ Unoptimized Sequential Waterfalls
export default async function Dashboard({ params }: { params: { id: string } }) {
  const org = await fetchOrganization(params.id);
  const metrics = await fetchMetrics(org.id);
  return &lt;MetricsView data={metrics} /&gt;;
}</code></pre>

<h3>2. The Solution: Parallel Dispatch with Promise.all</h3>
<p>By lifting promise initialization or combining related data calls into concurrent batches, we compress the total network duration down to the slowest single query.</p>

<pre><code>// ✅ Optimized Concurrent Data Prefetching
export default async function Dashboard({ params }: { params: { id: string } }) {
  const [org, metrics] = await Promise.all([
    fetchOrganization(params.id),
    fetchMetrics(params.id)
  ]);
  return &lt;MetricsView org={org} metrics={metrics} /&gt;;
}</code></pre>

<h3>3. Granular Streaming with React Suspense</h3>
<p>For independent UI blocks, wrapping slow components in isolated <code>&lt;Suspense&gt;</code> boundaries allows fast critical paths to render immediately while expensive calculations stream in over the wire without blocking navigation.</p>`,
    author_id: 'team-1',
    author_name: 'Marcus Vance',
    author_role: 'Principal Architect & Founder',
    author_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    category_id: 'cat-eng',
    category_name: 'Software Engineering',
    tags: ['Next.js', 'React Server Components', 'Performance', 'TypeScript'],
    read_time: '6 min read',
    status: 'published',
    published_at: '2026-07-28',
    featured: true,
    seo: {
      meta_title: 'Eliminating Data Fetching Waterfalls in Next.js | Solvera Tech',
      meta_description: 'Architectural strategies for parallelizing data requests and streaming with Suspense in Next.js Server Components.',
      no_index: false
    }
  },
  {
    id: 'post-2',
    slug: 'kubernetes-finops-cloud-cost-reduction',
    title: 'Kubernetes FinOps: How We Cut AWS EKS Bills by 42% Without Risk',
    cover_image_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Practical step-by-step strategies for right-sizing container requests, automating Karpenter node provisioning, and eliminating idle cluster waste.',
    content: `<h2>The Sprawling Kubernetes Bill Dilemma</h2>
<p>Most development teams over-provision container CPU and memory limits by 300% to 500% to avoid Out-Of-Memory (OOM) kills. While this ensures stability, it results in immense financial waste. Here is our exact engineering playbook for driving FinOps efficiency.</p>

<h3>1. Replacing Cluster Autoscaler with Karpenter</h3>
<p>Standard Managed Node Groups often provision rigid, oversized EC2 instances that sit half-empty. By migrating to <strong>Karpenter</strong>, your Kubernetes cluster provisions dynamic, heterogeneous node pools on-demand, packing pods tightly and terminating idle compute instantly.</p>

<h3>2. Dynamic Resource Tuning via Vertical Pod Autoscaler (VPA)</h3>
<p>Run VPA in recommendation mode across staging and production to calculate actual P95 utilization over 14 days, and align Helm chart requests with verifiable historical traffic patterns.</p>`,
    author_id: 'team-2',
    author_name: 'Elena Rostova',
    author_role: 'Head of Cloud & DevOps Infrastructure',
    author_avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    category_id: 'cat-devops',
    category_name: 'DevOps & Cloud',
    tags: ['Kubernetes', 'AWS', 'FinOps', 'Terraform', 'Cost Optimization'],
    read_time: '8 min read',
    status: 'published',
    published_at: '2026-07-14',
    featured: true,
    seo: {
      meta_title: 'Kubernetes FinOps & AWS Cost Reduction | Solvera Tech',
      meta_description: 'Learn how to optimize EKS cluster sizing, leverage Karpenter, and cut cloud compute waste by 40%+.',
      no_index: false
    }
  },
  {
    id: 'post-3',
    slug: 'technical-seo-schema-graphs-2026',
    title: 'Building Entity-First JSON-LD Schema Graphs for AI Search Crawlers',
    cover_image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Why flat meta tags are no longer sufficient and how interconnected Schema.org graphs establish undeniable domain authority for AI answer engines.',
    content: `<h2>The Shift from Keyword Matching to Knowledge Entities</h2>
<p>Modern search engines like Google, alongside AI conversational agents such as SearchGPT and Perplexity, do not simply parse text strings—they construct interconnected knowledge graphs. If your website does not explicitly declare its entities via linked JSON-LD nodes, your content risks being ignored during synthesis.</p>

<h3>1. Connecting Entities via Unique @id URIs</h3>
<p>Never treat schema markup as isolated objects on a page. Every service, author, organization, and article must share deterministic <code>@id</code> references that link back to your canonical knowledge root.</p>`,
    author_id: 'team-3',
    author_name: 'Devon Chen',
    author_role: 'Lead Technical SEO Engineer',
    author_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    category_id: 'cat-seo',
    category_name: 'Technical SEO',
    tags: ['SEO', 'JSON-LD', 'Knowledge Graphs', 'AI Search'],
    read_time: '5 min read',
    status: 'published',
    published_at: '2026-06-30',
    featured: false,
    seo: {
      meta_title: 'Entity-First JSON-LD Schema Architecture | Solvera Tech',
      meta_description: 'How to build interconnected Schema.org knowledge graphs for Google and AI search grounding.',
      no_index: false
    }
  },
  {
    id: 'post-4',
    slug: 'design-tokens-tailwind-figma-sync',
    title: 'Bridging the Figma-to-Code Gap: True Design Token Synchronicity',
    cover_image_url: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'How to establish automated token pipelines where Figma variable updates trigger automated CSS and Tailwind PRs with zero manual handoff friction.',
    content: `<h2>Eliminating the Handoff Bottleneck</h2>
<p>Design debt occurs when Figma styles diverge from production CSS. By treating design variables as single sources of truth stored in versioned JSON repositories, engineering and design teams maintain mathematical harmony across release cycles.</p>`,
    author_id: 'team-4',
    author_name: 'Aria Sterling',
    author_role: 'Design Systems & Product Lead',
    author_avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    category_id: 'cat-design',
    category_name: 'Design Systems',
    tags: ['Design Systems', 'Figma', 'Tailwind CSS', 'UI/UX'],
    read_time: '7 min read',
    status: 'published',
    published_at: '2026-06-11',
    featured: false,
    seo: {
      meta_title: 'Figma to Tailwind Design Token Sync | Solvera Tech',
      meta_description: 'Automate your design token pipeline from Figma variables to Tailwind CSS with CI/CD validation.',
      no_index: false
    }
  },
  {
    id: 'post-5',
    slug: 'postgresql-index-tuning-p99-latency',
    title: 'Taming P99 Latency: PostgreSQL Index Tuning and Connection Pooling',
    cover_image_url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'A practical guide to analyzing pg_stat_statements, selecting composite and partial indexes, and configuring PgBouncer for high-concurrency workloads.',
    content: `<h2>Diagnosing Slow Queries Before They Cascade</h2>
<p>When database CPU spikes to 100%, adding more compute instances is rarely the correct solution. More often, missing composite indexes or connection pool starvation are choking throughput. Here is how we diagnose and fix query bottlenecks.</p>`,
    author_id: 'team-1',
    author_name: 'Marcus Vance',
    author_role: 'Principal Architect & Founder',
    author_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    category_id: 'cat-reliability',
    category_name: 'SRE & Performance',
    tags: ['PostgreSQL', 'Database Tuning', 'PgBouncer', 'Performance'],
    read_time: '9 min read',
    status: 'published',
    published_at: '2026-05-22',
    featured: false,
    seo: {
      meta_title: 'PostgreSQL Index Tuning & PgBouncer Setup | Solvera Tech',
      meta_description: 'Practical database performance tuning guide to resolve P99 query latency and connection saturation.',
      no_index: false
    }
  },
  {
    id: 'post-6',
    slug: 'soc2-hardening-for-b2b-web-platforms',
    title: 'The Pragmatic SOC 2 Type II Security Checklist for Web Engineers',
    cover_image_url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Essential security headers, strict Content Security Policies, envelope encryption, and audit logging required to pass compliance audits cleanly.',
    content: `<h2>Security as an Architectural Prerequisite</h2>
<p>Passing a SOC 2 audit should not require pausing product development for three months. By baking security controls directly into your application boilerplate, security becomes continuous and effortless.</p>`,
    author_id: 'team-2',
    author_name: 'Elena Rostova',
    author_role: 'Head of Cloud & DevOps Infrastructure',
    author_avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    category_id: 'cat-devops',
    category_name: 'DevOps & Cloud',
    tags: ['Security', 'SOC2', 'Compliance', 'CSP'],
    read_time: '7 min read',
    status: 'published',
    published_at: '2026-05-04',
    featured: false,
    seo: {
      meta_title: 'SOC 2 Type II Web Application Security Guide | Solvera Tech',
      meta_description: 'Pragmatic engineering checklist for implementing CSP headers, audit trails, and zero-trust authentication.',
      no_index: false
    }
  }
];

export const initialTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Julian Sterling',
    role: 'Chief Technology Officer',
    company: 'Apex Financial Technologies',
    photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    quote: 'Solvera Tech transformed our trading dashboard from a latency bottleneck into our greatest competitive advantage. Their engineers possess rare depth in both modern frontend performance and low-level browser execution.',
    rating: 5,
    project_type: 'Full-Stack Modernization & Latency Optimization',
    published: true,
    created_at: '2026-06-20'
  },
  {
    id: 'test-2',
    name: 'Dr. Sarah Lin',
    role: 'VP of Engineering',
    company: 'CardioPulse Health',
    photo_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    quote: 'Migrating 42 production microservices with zero downtime seemed impossible on our timeline. Solvera Tech executed the entire Kubernetes migration with flawless precision and zero disruption to our patient data pipelines.',
    rating: 5,
    project_type: 'HIPAA Kubernetes Infrastructure & DevOps',
    published: true,
    created_at: '2026-05-25'
  },
  {
    id: 'test-3',
    name: 'Henrik Lindqvist',
    role: 'Managing Director',
    company: 'Nordic Gear Global',
    photo_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    quote: 'Our organic search traffic and revenue more than doubled in six months after Solvera Tech overhauled our technical SEO and Core Web Vitals. They speak engineering and business results with equal fluency.',
    rating: 5,
    project_type: 'Technical SEO & Next.js ISR Overhaul',
    published: true,
    created_at: '2026-04-15'
  },
  {
    id: 'test-4',
    name: 'Rachel Gallagher',
    role: 'Head of Product',
    company: 'DataFlow Systems',
    photo_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    quote: 'The design system Solvera Tech engineered for our analytics suite cut our front-end sprint cycles from 6 weeks to 11 days. The code-to-design token synchronization is pure magic for our engineering pods.',
    rating: 5,
    project_type: 'Design System & B2B SaaS Product UI/UX',
    published: true,
    created_at: '2026-03-28'
  },
  {
    id: 'test-5',
    name: 'Carlos Mendoza',
    role: 'VP of Infrastructure',
    company: 'LogiChain Logistics',
    photo_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    quote: 'Having Solvera Tech on our 24/7 SLA tier is the best insurance policy our executive team ever bought. When traffic surges 10x during peak dispatch, their team proactively handles tuning before any incident occurs.',
    rating: 5,
    project_type: '24/7 High-Availability Maintenance & Database Tuning',
    published: true,
    created_at: '2026-02-18'
  },
  {
    id: 'test-6',
    name: 'Samantha Ross',
    role: 'Founder & CEO',
    company: 'Veloce AI Platform',
    photo_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    quote: 'Their technical copywriting and developer documentation elevated our API product from an unproven startup into an enterprise-ready platform that closed Fortune 500 pilots within weeks.',
    rating: 5,
    project_type: 'Developer Documentation & Technical Copywriting',
    published: true,
    created_at: '2026-01-30'
  }
];

export const initialTeamMembers: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Marcus Vance',
    role: 'Principal Architect & Founder',
    photo_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Former Staff Engineer with 14+ years designing high-throughput distributed systems, Next.js core architectures, and sub-millisecond trading gateways.',
    expertise: ['Distributed Systems', 'Next.js Architecture', 'Performance Engineering', 'TypeScript'],
    social_links: {
      linkedin: 'https://linkedin.com/in/marcus-vance',
      github: 'https://github.com/marcusvance',
      twitter: 'https://twitter.com/marcusvance'
    },
    position: 1,
    published: true
  },
  {
    id: 'team-2',
    name: 'Elena Rostova',
    role: 'Head of Cloud & DevOps Infrastructure',
    photo_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    bio: 'Kubernetes and Cloud Security specialist with a proven track record managing multi-region AWS/GCP clusters for HealthTech and FinTech enterprises.',
    expertise: ['Kubernetes (EKS/GKE)', 'Terraform IaC', 'GitOps & CI/CD', 'SOC2 / HIPAA Compliance'],
    social_links: {
      linkedin: 'https://linkedin.com/in/elena-rostova',
      github: 'https://github.com/erostova'
    },
    position: 2,
    published: true
  },
  {
    id: 'team-3',
    name: 'Devon Chen',
    role: 'Lead Technical SEO Engineer',
    photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'Specialist in programmatic search architectures, knowledge graph entities, Core Web Vitals optimization, and enterprise crawl efficiency.',
    expertise: ['Core Web Vitals', 'JSON-LD Schema Graphs', 'Programmatic SEO', 'Lighthouse CI'],
    social_links: {
      linkedin: 'https://linkedin.com/in/devon-chen',
      twitter: 'https://twitter.com/devonchen'
    },
    position: 3,
    published: true
  },
  {
    id: 'team-4',
    name: 'Aria Sterling',
    role: 'Design Systems & Product Lead',
    photo_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    bio: 'Pioneered tokenized design systems for complex B2B analytics dashboards with strict WCAG AAA accessibility and interactive motion polish.',
    expertise: ['Design Tokens', 'Figma Systems', 'Product UI/UX', 'Accessible Motion Design'],
    social_links: {
      linkedin: 'https://linkedin.com/in/aria-sterling',
      github: 'https://github.com/asterling'
    },
    position: 4,
    published: true
  },
  {
    id: 'team-5',
    name: 'Julian Mercer',
    role: 'Lead Technical Writer & Content Strategist',
    photo_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    bio: 'Ex-developer turned technical copywriter with expertise translating dense cloud architectures into compelling developer docs and executive narratives.',
    expertise: ['API Documentation', 'Technical Copywriting', 'Executive Narratives', 'Developer Experience'],
    social_links: {
      linkedin: 'https://linkedin.com/in/julian-mercer'
    },
    position: 5,
    published: true
  }
];

export const initialLeads: Lead[] = [
  {
    id: 'lead-1',
    name: 'David K.',
    email: 'david@enterprise-cloud.io',
    phone: '+1 (555) 342-9901',
    company: 'Enterprise Cloud Corp',
    service_interest: 'DevOps & Cloud Infrastructure',
    budget_range: '$25,000 - $50,000',
    timeline: 'Immediate (Next 30 Days)',
    message: 'We need an urgent audit of our multi-region AWS Kubernetes clusters to remediate high latency spikes and establish SOC 2 compliance before our Series B diligence.',
    status: 'new',
    created_at: '2026-08-16T11:20:00Z',
    ip_address: '198.51.100.42',
    honeypot_flag: false
  },
  {
    id: 'lead-2',
    name: 'Melissa Thorne',
    email: 'mthorne@quantanalytics.com',
    phone: '+1 (555) 781-4320',
    company: 'Quant Analytics Lab',
    service_interest: 'Web Development',
    budget_range: '$50,000+',
    timeline: '1-3 Months',
    message: 'Seeking a senior frontend engineering team to re-architect our data visualization platform in Next.js and Tailwind with sub-second response times.',
    status: 'read',
    created_at: '2026-08-15T16:45:00Z',
    ip_address: '203.0.113.19',
    honeypot_flag: false
  },
  {
    id: 'lead-3',
    name: 'Robert Vance',
    email: 'rvance@ecommercehub.co',
    phone: '+1 (555) 902-1144',
    company: 'E-Commerce Hub Global',
    service_interest: 'SEO Optimization',
    budget_range: '$10,000 - $25,000',
    timeline: 'Flexible',
    message: 'Looking for a technical SEO firm to fix our Core Web Vitals across 100,000 product variants and build an automated Schema.org entity graph.',
    status: 'contacted',
    created_at: '2026-08-14T09:15:00Z',
    ip_address: '198.51.100.88',
    honeypot_flag: false
  }
];

export const initialRedirects: RedirectRule[] = [
  {
    id: 'redir-1',
    source_path: '/services/cloud',
    destination_path: '/services/devops-cloud',
    redirect_type: 301,
    hits: 142,
    created_at: '2026-01-01'
  },
  {
    id: 'redir-2',
    source_path: '/case-studies',
    destination_path: '/portfolio',
    redirect_type: 301,
    hits: 389,
    created_at: '2026-01-01'
  },
  {
    id: 'redir-3',
    source_path: '/contact-us',
    destination_path: '/contact',
    redirect_type: 301,
    hits: 87,
    created_at: '2026-01-01'
  }
];

export const engagementModels: EngagementModel[] = [
  {
    id: 'eng-sprint',
    name: 'Fixed-Scope Engineering Sprint',
    badge: 'Fast-Track Remediation',
    tagline: 'Rapid diagnosis and tactical execution for critical bottlenecks or specific feature milestones.',
    ideal_for: 'Teams requiring urgent performance remediation, technical audits, or targeted feature rollouts with well-defined deliverables.',
    pricing_model: 'Transparent milestone-based sprint pricing',
    features: [
      'Comprehensive architecture diagnosis within 72 hours',
      'Dedicated 2-week agile sprint with daily async updates',
      'Direct communication in your Slack or Teams workspace',
      'Full source code, automated tests, and deployment scripts',
      'Post-deployment 14-day warranty and handoff review'
    ],
    deliverable_cadence: 'Bi-weekly sprint delivery cycles',
    cta_text: 'Book a Sprint Consultation',
    recommended: false
  },
  {
    id: 'eng-pod',
    name: 'Dedicated Engineering Pod',
    badge: 'Most Popular',
    tagline: 'Embedded, high-velocity multidisciplinary engineering team driving your primary technical roadmap.',
    ideal_for: 'Growth-stage companies and enterprises scaling modern web, cloud infrastructure, and product design without hiring overhead.',
    pricing_model: 'Predictable monthly capacity allocation',
    features: [
      'Dedicated Staff-Level Architect, Cloud Engineer & Senior Developers',
      'Seamless integration into your agile sprint ceremonies and Jira/Linear',
      'Continuous CI/CD pipeline optimization and code review standards',
      'Zero-debt architecture with automated testing and documentation',
      'Flexible month-to-month scaling with 30 days notice'
    ],
    deliverable_cadence: 'Continuous daily commits & weekly sprint demos',
    cta_text: 'Assemble Your Dedicated Pod',
    recommended: true
  },
  {
    id: 'eng-retainer',
    name: 'Strategic Advisory & Retainer',
    badge: 'Executive Oversight',
    tagline: 'High-leverage architectural advisory, technical due diligence, and code review governance for CTOs.',
    ideal_for: 'Executive technical leaders seeking external validation, cloud security audits, or fractional Chief Architect guidance.',
    pricing_model: 'Monthly advisory retainer',
    features: [
      'Weekly 1-on-1 architecture reviews with Principal Architect',
      'Pre-merger / funding technical due diligence audits',
      'RFC and technology selection roadmap governance',
      'Priority emergency escalation channel with 2-hour SLA',
      'Vendor and cloud contract negotiation support'
    ],
    deliverable_cadence: 'Weekly advisory sessions & quarterly roadmaps',
    cta_text: 'Explore Advisory Retainers',
    recommended: false
  },
  {
    id: 'eng-sla',
    name: 'Enterprise 24/7 SLA & Maintenance',
    badge: 'Mission-Critical',
    tagline: 'Guaranteed uptime, multi-region synthetic monitoring, automated vulnerability patching, and emergency triage.',
    ideal_for: 'High-traffic eCommerce, FinTech, or healthcare platforms where every second of downtime results in tangible revenue loss.',
    pricing_model: 'Tiered SLA with financial uptime credits',
    features: [
      'Guaranteed 15-minute response time for Severity 1 incidents',
      '60-second synthetic multi-region uptime and API health checks',
      'Continuous vulnerability scanning and zero-day patch deployments',
      'Automated offsite backup verification and disaster recovery drills',
      'Dedicated monthly hours for non-emergency performance enhancements'
    ],
    deliverable_cadence: '24/7 continuous monitoring & monthly health reviews',
    cta_text: 'Secure Your Enterprise SLA',
    recommended: false
  }
];

export const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Services',
    question: 'How quickly can Solvera Tech onboard and begin active development?',
    answer: 'For Fixed-Scope Sprints and Technical Audits, our team can mobilize within 3 to 5 business days. For Dedicated Engineering Pods, we typically conduct a 48-hour discovery alignment and begin our first sprint within 1 week of contract execution.'
  },
  {
    id: 'faq-2',
    category: 'Services',
    question: 'Do you build custom solutions or use off-the-shelf templates?',
    answer: 'Every line of code and infrastructure configuration we produce is completely custom, tailored strictly to your technical requirements, security parameters, and business goals. We do not use bloated pre-built themes.'
  },
  {
    id: 'faq-3',
    category: 'DevOps & Tech',
    question: 'What cloud platforms and infrastructure technologies do you specialize in?',
    answer: 'We hold deep expertise across Amazon Web Services (AWS), Google Cloud Platform (GCP), and Microsoft Azure. Our core DevOps toolchain includes Terraform / OpenTofu for Infrastructure as Code, Kubernetes (EKS, GKE, AKS), Docker, ArgoCD, GitHub Actions, and Prometheus/Grafana.'
  },
  {
    id: 'faq-4',
    category: 'DevOps & Tech',
    question: 'How do you ensure our web applications meet strict sub-second performance benchmarks?',
    answer: 'We engineer with Core Web Vitals as a foundational constraint from day one. This includes React Server Components to eliminate unnecessary client JavaScript, edge-cached ISR caching on Vercel/Cloudflare, automated AVIF/WebP image optimization, and strict bundle-size budget enforcement in our CI pipelines.'
  },
  {
    id: 'faq-5',
    category: 'Pricing & Contract',
    question: 'How do your pricing models work, and are there long-term lock-ins?',
    answer: 'We believe in transparent, value-driven pricing. Sprints and audits operate on fixed milestone pricing. Dedicated Pods operate on predictable monthly billing with standard 30-day notice periods, giving you maximum agility without rigid multi-year lock-ins.'
  },
  {
    id: 'faq-6',
    category: 'Pricing & Contract',
    question: 'Who owns the intellectual property (IP) of the code and designs created?',
    answer: 'You own 100% of all intellectual property, source code, design assets, and infrastructure repositories upon milestone payment. We transfer complete repository access directly to your organization.'
  },
  {
    id: 'faq-7',
    category: 'Security & SLA',
    question: 'What security standards and compliance frameworks do you adhere to?',
    answer: 'Our engineering practices are built around SOC 2 Type II, HIPAA, and ISO 27001 security baselines. We enforce strict Content Security Policies (CSP), envelope encryption at rest (AES-256), TLS 1.3 in transit, and continuous automated static analysis scanning in our CI pipelines.'
  },
  {
    id: 'faq-8',
    category: 'Security & SLA',
    question: 'What happens if a critical production incident occurs outside standard business hours?',
    answer: 'Clients enrolled in our Enterprise Maintenance and SLA tiers receive direct access to our 24/7 on-call engineering pager escalation system with a contractual 15-minute response time SLA and automated incident status coordination.'
  }
];

export const initialUsers: UserProfile[] = [
  {
    id: 'usr-admin-primary',
    email: 'admin@solvera-tech.com',
    name: 'Super Administrator',
    role: 'admin',
    password: 'admin@solvera2026',
    status: 'active',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
    created_at: '2026-01-15T08:00:00.000Z',
    last_login: '2026-08-16T10:30:00.000Z',
  },
  {
    id: 'usr-editor-content',
    email: 'editor@solvera-tech.com',
    name: 'Content & SEO Lead',
    role: 'editor',
    password: 'editor@solvera2026',
    status: 'active',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
    created_at: '2026-02-01T09:15:00.000Z',
    last_login: '2026-08-15T16:45:00.000Z',
  },
  {
    id: 'usr-analyst-readonly',
    email: 'analyst@solvera-tech.com',
    name: 'Engineering Analyst',
    role: 'viewer',
    password: 'viewer@solvera2026',
    status: 'active',
    avatar_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&h=200&q=80',
    created_at: '2026-03-10T11:20:00.000Z',
    last_login: '2026-08-14T09:10:00.000Z',
  }
];

export const initialHeroSlides: HeroSlide[] = [
  {
    id: 'slide-1',
    badge: 'Enterprise IT Consulting & Resilient Systems',
    title: 'We diagnose complex bottlenecks & build',
    highlighted_text: 'fault-tolerant web platforms',
    subtitle: 'Partnering with engineering leaders to eliminate technical debt, optimize infrastructure costs by 40%+, and deliver strict 99.99% uptime SLAs.',
    primary_cta_text: 'Schedule Technical Discovery',
    primary_cta_link: '/contact',
    secondary_cta_text: 'Explore Case Studies',
    secondary_cta_link: '/portfolio',
    bg_gradient: 'from-slate-950 via-slate-900 to-slate-950',
    bg_image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
    tech_tags: ['Kubernetes', 'AWS/GCP', 'TypeScript', 'Terraform', 'Next.js', 'PostgreSQL'],
    metrics_badge: '99.99% SLA • <0.8s LCP',
    position: 1,
    published: true,
  },
  {
    id: 'slide-2',
    badge: 'WordPress & WooCommerce Engineering',
    title: 'Enterprise Headless WordPress &',
    highlighted_text: 'high-scale WooCommerce systems',
    subtitle: 'Custom plugin engineering, Core Web Vitals optimization, sub-second checkout pipelines, and Redis object caching built for millions of transactions.',
    primary_cta_text: 'View WordPress Solutions',
    primary_cta_link: '/services/wordpress-woocommerce-engineering',
    secondary_cta_text: 'Request Performance Audit',
    secondary_cta_link: '/contact',
    bg_gradient: 'from-slate-950 via-blue-950/40 to-slate-950',
    bg_image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80',
    tech_tags: ['WordPress Core', 'WooCommerce', 'Headless GraphQL', 'Redis Cache', 'Elasticsearch'],
    metrics_badge: '98+ Lighthouse • 3.2x Faster Checkout',
    position: 2,
    published: true,
  },
  {
    id: 'slide-3',
    badge: 'Cloud Infrastructure & Kubernetes',
    title: 'Automated CI/CD pipelines &',
    highlighted_text: 'zero-downtime FinOps architecture',
    subtitle: 'Modernize legacy monoliths into elastic microservices. Cut cloud waste by 42% on average while fortifying security posture to SOC 2 Type II standards.',
    primary_cta_text: 'Explore Cloud Architectures',
    primary_cta_link: '/services/cloud-infrastructure-devops',
    secondary_cta_text: 'Contact Our Architects',
    secondary_cta_link: '/contact',
    bg_gradient: 'from-slate-950 via-red-950/30 to-slate-950',
    bg_image_url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80',
    tech_tags: ['Terraform', 'AWS Multi-AZ', 'Istio Mesh', 'Docker', 'Prometheus', 'Grafana'],
    metrics_badge: '42% Cost Reduction • Zero Downtime',
    position: 3,
    published: true,
  }
];

export const initialActivityLogs: ActivityLog[] = [
  {
    id: 'log-1',
    user_email: 'admin@solvera-tech.com',
    user_name: 'Super Administrator',
    action: 'LOGIN',
    entity: 'SYSTEM',
    details: 'Authenticated successfully into Solvera Control Hub from IP 198.51.100.24',
    timestamp: '2026-08-16T14:10:22.000Z',
    ip_address: '198.51.100.24',
    status: 'success',
  },
  {
    id: 'log-2',
    user_email: 'admin@solvera-tech.com',
    user_name: 'Super Administrator',
    action: 'UPDATE',
    entity: 'SERVICE',
    details: 'Updated SLA specifications and deliverables for WordPress & WooCommerce Engineering',
    timestamp: '2026-08-16T13:45:10.000Z',
    ip_address: '198.51.100.24',
    status: 'success',
  },
  {
    id: 'log-3',
    user_email: 'editor@solvera-tech.com',
    user_name: 'Content & SEO Lead',
    action: 'UPDATE',
    entity: 'POST',
    details: 'Published deep dive article: "Headless WordPress vs Traditional Monolith in 2026"',
    timestamp: '2026-08-16T11:20:00.000Z',
    ip_address: '203.0.113.88',
    status: 'success',
  },
  {
    id: 'log-4',
    user_email: 'system@solvera-tech.com',
    user_name: 'Automated CRM Webhook',
    action: 'CREATE',
    entity: 'LEAD',
    details: 'New technical discovery lead received from Vanguard Financial (Budget: $50k-$100k)',
    timestamp: '2026-08-16T09:14:30.000Z',
    ip_address: '52.14.99.102',
    status: 'success',
  },
  {
    id: 'log-5',
    user_email: 'admin@solvera-tech.com',
    user_name: 'Super Administrator',
    action: 'BACKUP',
    entity: 'BACKUP',
    details: 'Created point-in-time snapshot: "Pre-Q3 Campaign Launch"',
    timestamp: '2026-08-15T18:30:00.000Z',
    ip_address: '198.51.100.24',
    status: 'success',
  },
  {
    id: 'log-6',
    user_email: 'editor@solvera-tech.com',
    user_name: 'Content & SEO Lead',
    action: 'SETTINGS_UPDATE',
    entity: 'SETTINGS',
    details: 'Regenerated Schema.org structured data and updated OpenGraph image URL',
    timestamp: '2026-08-15T14:12:00.000Z',
    ip_address: '203.0.113.88',
    status: 'success',
  }
];

export const initialPerformanceMetrics: PerformanceMetricData = {
  lcp: 0.76, // 0.76s (Excellent, < 2.5s)
  inp: 38,   // 38ms (Excellent, < 200ms)
  cls: 0.004, // 0.004 (Excellent, < 0.1)
  ttfb: 142,  // 142ms (Target < 800ms)
  uptime_sla: 99.995,
  avg_latency: 48,
  cache_hit_ratio: 94.8,
  daily_requests: 184520,
  error_rate: 0.002,
  lighthouse_performance: 99,
  lighthouse_accessibility: 100,
  lighthouse_best_practices: 100,
  lighthouse_seo: 100,
  history: [
    { time: '00:00', latency: 46, rpm: 120, error_count: 0 },
    { time: '04:00', latency: 42, rpm: 95, error_count: 0 },
    { time: '08:00', latency: 54, rpm: 340, error_count: 1 },
    { time: '12:00', latency: 58, rpm: 510, error_count: 0 },
    { time: '16:00', latency: 49, rpm: 430, error_count: 0 },
    { time: '20:00', latency: 45, rpm: 280, error_count: 0 },
    { time: '23:59', latency: 44, rpm: 160, error_count: 0 },
  ]
};

export const initialSEOPages: SEOPageMeta[] = [
  {
    route: '/',
    page_name: 'Home / Primary Landing',
    title: 'Solvera Tech Labs | Enterprise IT Consulting & Cloud Architecture',
    description: 'Engineering-first IT consultancy diagnosing complex system bottlenecks, cutting cloud infrastructure waste, and building resilient web platforms with 99.99% SLAs.',
    canonical_url: 'https://solvera-tech.com/',
    keywords: ['IT consulting', 'cloud architecture', 'kubernetes', 'high performance web', 'devops', 'enterprise SLA'],
    og_image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&h=630&q=80',
    no_index: false,
    priority: 1.0,
    change_freq: 'weekly',
  },
  {
    route: '/services',
    page_name: 'Core Engineering Disciplines',
    title: 'Engineering Disciplines & Consulting Services | Solvera Tech Labs',
    description: 'Explore our 6 core disciplines: Custom Web, WordPress/WooCommerce, Cloud & DevOps, Performance SEO, UI/UX Systems, and Enterprise Security.',
    canonical_url: 'https://solvera-tech.com/services',
    keywords: ['web engineering', 'wordpress agency', 'cloud devops consulting', 'finops', 'soc2'],
    og_image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&h=630&q=80',
    no_index: false,
    priority: 0.9,
    change_freq: 'weekly',
  },
  {
    route: '/services/wordpress-woocommerce-engineering',
    page_name: 'Service: WordPress & WooCommerce',
    title: 'Enterprise WordPress & High-Scale WooCommerce | Solvera Tech Labs',
    description: 'High-performance headless WordPress, custom plugin development, Redis object caching, and database indexing for high-traffic stores.',
    canonical_url: 'https://solvera-tech.com/services/wordpress-woocommerce-engineering',
    keywords: ['enterprise wordpress', 'woocommerce developer', 'headless woocommerce', 'redis cache wordpress', 'core web vitals'],
    og_image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&h=630&q=80',
    no_index: false,
    priority: 0.9,
    change_freq: 'weekly',
  },
  {
    route: '/portfolio',
    page_name: 'Case Studies & Proof',
    title: 'Proven Engineering Case Studies & Client Results | Solvera Tech Labs',
    description: 'Real architectures, zero placeholders. Verifiable case studies in high-frequency trading latency cuts, Kubernetes migrations, and global SEO lift.',
    canonical_url: 'https://solvera-tech.com/portfolio',
    keywords: ['case studies', 'architecture proof', 'kubernetes migration', 'cloud cost savings'],
    og_image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&h=630&q=80',
    no_index: false,
    priority: 0.8,
    change_freq: 'monthly',
  },
  {
    route: '/blog',
    page_name: 'Technical Blog',
    title: 'Engineering Blog, Deep Dives & Benchmarks | Solvera Tech Labs',
    description: 'In-depth architectural guides, performance benchmarks, and real-world post-mortems from principal systems engineers.',
    canonical_url: 'https://solvera-tech.com/blog',
    keywords: ['tech blog', 'architecture patterns', 'cloud benchmarks', 'performance optimization'],
    og_image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&h=630&q=80',
    no_index: false,
    priority: 0.8,
    change_freq: 'daily',
  },
  {
    route: '/about',
    page_name: 'About Company',
    title: 'About Solvera Tech Labs | Engineering First IT Consultancy',
    description: 'We are a specialized engineering laboratory focused on eliminating technical debt and engineering mission-critical infrastructure.',
    canonical_url: 'https://solvera-tech.com/about',
    keywords: ['about solvera', 'tech consultancy', 'engineering team'],
    og_image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=630&q=80',
    no_index: false,
    priority: 0.7,
    change_freq: 'monthly',
  },
  {
    route: '/contact',
    page_name: 'Contact & Discovery',
    title: 'Schedule Technical Discovery & Architecture Audit | Solvera Tech Labs',
    description: 'Connect directly with a Principal Solutions Architect. Fast NDA execution and 24-hour diagnostic turnaround.',
    canonical_url: 'https://solvera-tech.com/contact',
    keywords: ['hire cloud architect', 'technical audit', 'contact solvera'],
    og_image: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=1200&h=630&q=80',
    no_index: false,
    priority: 0.8,
    change_freq: 'monthly',
  },
  {
    route: '/faq',
    page_name: 'FAQ Knowledgebase',
    title: 'Consulting & Engineering FAQ | Solvera Tech Labs',
    description: 'Frequently asked questions about engagement models, SLA guarantees, security compliance, and codebase IP ownership.',
    canonical_url: 'https://solvera-tech.com/faq',
    keywords: ['consulting faq', 'sla guarantees', 'ip ownership'],
    og_image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&h=630&q=80',
    no_index: false,
    priority: 0.6,
    change_freq: 'monthly',
  },
  {
    route: '/testimonials',
    page_name: 'Client Testimonials',
    title: 'Client Endorsements & Executive Reviews | Solvera Tech Labs',
    description: 'Verified feedback from CTOs, VPs of Engineering, and Founders who rely on Solvera Tech Labs for mission-critical software.',
    canonical_url: 'https://solvera-tech.com/testimonials',
    keywords: ['client reviews', 'cto testimonials', 'solvera tech reviews'],
    og_image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&h=630&q=80',
    no_index: false,
    priority: 0.6,
    change_freq: 'monthly',
  }
];

export const initialMediaItems: MediaItem[] = [
  {
    id: 'med-hero-cloud',
    name: 'cloud-infrastructure-mesh.jpg',
    url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80',
    type: 'image',
    category: 'hero',
    mime_type: 'image/jpeg',
    size_kb: 428,
    width: 1920,
    height: 1080,
    alt_text: 'Global cloud infrastructure mesh with high-speed node connectivity',
    uploaded_at: '2026-08-01T10:00:00Z',
    used_in_count: 3
  },
  {
    id: 'med-wp-woo',
    name: 'wordpress-headless-architecture.jpg',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80',
    type: 'image',
    category: 'architecture',
    mime_type: 'image/jpeg',
    size_kb: 382,
    width: 1600,
    height: 900,
    alt_text: 'Headless WordPress and WooCommerce enterprise dashboard analytics',
    uploaded_at: '2026-08-02T11:30:00Z',
    used_in_count: 2
  },
  {
    id: 'med-sec-shield',
    name: 'zero-trust-security-matrix.jpg',
    url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=80',
    type: 'image',
    category: 'hero',
    mime_type: 'image/jpeg',
    size_kb: 512,
    width: 1920,
    height: 1080,
    alt_text: 'Zero-trust cryptographic security perimeter visualization',
    uploaded_at: '2026-08-05T09:15:00Z',
    used_in_count: 2
  },
  {
    id: 'med-wp-report',
    name: '2026-enterprise-cloud-optimization-guide.pdf',
    url: 'https://solvera-tech.com/downloads/2026-enterprise-cloud-optimization-guide.pdf',
    type: 'document',
    category: 'whitepaper',
    mime_type: 'application/pdf',
    size_kb: 2450,
    alt_text: 'Solvera Tech Labs 2026 Enterprise Cloud Modernization & WordPress Architecture Whitepaper',
    uploaded_at: '2026-08-10T14:00:00Z',
    used_in_count: 5
  },
  {
    id: 'med-arch-k8s',
    name: 'kubernetes-multi-region-topology.png',
    url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80',
    type: 'image',
    category: 'architecture',
    mime_type: 'image/png',
    size_kb: 690,
    width: 1400,
    height: 800,
    alt_text: 'Kubernetes multi-region active-active cluster network topology',
    uploaded_at: '2026-08-11T16:20:00Z',
    used_in_count: 4
  },
  {
    id: 'med-client-fintech',
    name: 'apex-global-fintech-case.jpg',
    url: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    category: 'clients',
    mime_type: 'image/jpeg',
    size_kb: 310,
    width: 1200,
    height: 800,
    alt_text: 'Apex Global fintech banking portal interface overhaul',
    uploaded_at: '2026-08-12T08:45:00Z',
    used_in_count: 2
  },
  {
    id: 'med-blog-ai',
    name: 'distributed-caching-redis-edge.jpg',
    url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    category: 'blog',
    mime_type: 'image/jpeg',
    size_kb: 440,
    width: 1200,
    height: 675,
    alt_text: 'Distributed Edge Caching with Redis Cluster and CDN purging',
    uploaded_at: '2026-08-14T12:00:00Z',
    used_in_count: 1
  }
];

