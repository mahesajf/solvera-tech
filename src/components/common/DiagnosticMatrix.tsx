import React, { useState } from 'react';
import { 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Terminal, 
  Cpu, 
  Server, 
  Database, 
  Zap, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface DiagnosticScenario {
  id: string;
  category: string;
  problemTitle: string;
  symptom: string;
  rootCause: string;
  solutionArchitecture: string;
  codeSnippet: string;
  metricGain: { label: string; before: string; after: string; delta: string };
}

const scenarios: DiagnosticScenario[] = [
  {
    id: 'scen-web',
    category: 'Full-Stack Performance',
    problemTitle: 'Sluggish Client Waterfalls & 4.8s LCP',
    symptom: 'Large bundle sizes and cascading nested useEffect promises blocking DOM paint on high-traffic landing pages.',
    rootCause: 'Unoptimized client-side data orchestration serializing API roundtrips over high-latency cellular networks.',
    solutionArchitecture: 'Parallelized React Server Components (RSC) with Edge ISR streaming and atomic Zod cache validation.',
    codeSnippet: `// Solvera RSC Edge Pipeline
export const runtime = 'edge';
export const revalidate = 3600; // Instant Edge ISR

export default async function CatalogPage() {
  const [entities, telemetry] = await Promise.all([
    fetchCachedEntities(),
    getStreamedTelemetry()
  ]);
  return <CatalogView entities={entities} metrics={telemetry} />;
}`,
    metricGain: {
      label: 'Largest Contentful Paint',
      before: '4.8s (Failed)',
      after: '0.82s (Pristine)',
      delta: '-83% Latency'
    }
  },
  {
    id: 'scen-devops',
    category: 'Cloud & Kubernetes',
    problemTitle: 'Uncontrolled AWS EKS Idle Over-Provisioning',
    symptom: 'Monthly cloud spend ballooning by 280% due to static node groups and rigid pod memory ceilings.',
    rootCause: 'Static cluster autoscaler provisioning oversized instances that sit at <18% average P95 CPU utilization.',
    solutionArchitecture: 'Karpenter just-in-time heterogeneous node provisioning with KEDA event-driven horizontal autoscaling.',
    codeSnippet: `# Solvera Karpenter NodePool Spec
apiVersion: karpenter.sh/v1beta1
kind: NodePool
metadata:
  name: solvera-dynamic-compute
spec:
  template:
    spec:
      requirements:
        - key: "karpenter.k8s.aws/instance-category"
          operator: In
          values: ["c", "m", "r"]
      limits:
        cpu: "1000"
      disruption:
        consolidationPolicy: WhenUnderutilized`,
    metricGain: {
      label: 'Monthly Cloud Infrastructure Spend',
      before: '$48,500 / mo',
      after: '$28,100 / mo',
      delta: '42% Cost Slashed'
    }
  },
  {
    id: 'scen-db',
    category: 'Database & SRE',
    problemTitle: 'P99 Query Spikes & Cascade Pool Lockups',
    symptom: 'Database CPU spiking to 100% during 10x dispatch rushes, exhausting backend connections.',
    rootCause: 'Missing composite partial indexes and unbuffered direct write connections starving read transactions.',
    solutionArchitecture: 'PgBouncer transactional connection pooling, Redis write-behind queuing, and optimized partial index graphs.',
    codeSnippet: `-- Solvera Composite Partial Index Strategy
CREATE INDEX CONCURRENTLY idx_telemetry_active_p99
ON events_stream (tenant_id, created_at DESC)
WHERE status = 'pending' AND processed_at IS NULL;
-- Reduces sequential table scans from 12.4s to 4.2ms`,
    metricGain: {
      label: 'P99 Query Execution Latency',
      before: '1,420 ms',
      after: '14.8 ms',
      delta: '98.9% Faster'
    }
  },
  {
    id: 'scen-seo',
    category: 'Technical SEO',
    problemTitle: 'Indexation Churn & AI Crawler Blindspots',
    symptom: 'Client-rendered SPA pages rendering empty HTML to search crawlers, resulting in 40% organic impression loss.',
    rootCause: 'Search engines timing out on JavaScript execution and missing interconnected JSON-LD schema entity graphs.',
    solutionArchitecture: 'Next.js App Router metadata streaming with linked JSON-LD schema graph connecting Organization, Service, and Articles.',
    codeSnippet: `// Solvera Entity-Linked Schema Graph
export function generateMetadata() {
  return {
    alternates: { canonical: 'https://solvera-tech.com/services/web-development' },
    openGraph: { type: 'website', siteName: 'Solvera Tech' },
    other: { 'jsonld-graph': JSON.stringify(linkedEntityGraph) }
  };
}`,
    metricGain: {
      label: 'Organic Search Impressions',
      before: '18,400 / mo',
      after: '74,200 / mo',
      delta: '+303% Growth'
    }
  }
];

export const DiagnosticMatrix: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('scen-web');
  const activeScenario = scenarios.find(s => s.id === activeTab) || scenarios[0];

  return (
    <div className="bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
      {/* Top Console Telemetry Header */}
      <div className="bg-slate-900/90 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
          </div>
          <div className="h-4 w-px bg-slate-700 mx-1"></div>
          <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
            <Terminal className="w-4 h-4 text-red-400" />
            <span className="font-semibold text-white">SOLVERA_DIAGNOSTIC_CORE</span>
            <span className="text-slate-500 hidden sm:inline">v4.2.0-prod</span>
          </div>
        </div>

        {/* Live Telemetry Badges */}
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800/80 border border-slate-700 text-slate-300">
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Telemetry: Active</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800/80 border border-slate-700 text-slate-300">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Edge Response: 12ms</span>
          </div>
        </div>
      </div>

      {/* Scenario Selector Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-slate-800 bg-slate-900/40">
        {scenarios.map((scen) => (
          <button
            key={scen.id}
            onClick={() => setActiveTab(scen.id)}
            className={`px-4 py-3 text-left transition-all border-r border-slate-800 last:border-r-0 relative ${
              activeTab === scen.id
                ? 'bg-slate-900 text-white font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/20'
            }`}
          >
            {activeTab === scen.id && (
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-red-600"></div>
            )}
            <div className="text-[10px] font-mono uppercase tracking-wider text-red-400">
              {scen.category}
            </div>
            <div className="text-xs font-medium truncate mt-0.5">
              {scen.problemTitle}
            </div>
          </button>
        ))}
      </div>

      {/* Main Diagnostic Body */}
      <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Diagnosis & Architectural Solution */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-red-950/80 text-red-300 border border-red-800/60 mb-2">
              <AlertTriangle className="w-3 h-3 text-red-400" />
              <span>Diagnosed Bottleneck</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
              {activeScenario.problemTitle}
            </h3>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {activeScenario.symptom}
            </p>
          </div>

          {/* Root Cause vs Intervention */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
              <div className="text-[11px] font-mono uppercase text-slate-400 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span>Root Cause Analysis</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeScenario.rootCause}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
              <div className="text-[11px] font-mono uppercase text-emerald-400 font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Solvera Intervention</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeScenario.solutionArchitecture}
              </p>
            </div>
          </div>

          {/* Quantitative Metric Callout */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-slate-900 via-slate-900 to-red-950/30 border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase">
                {activeScenario.metricGain.label}
              </div>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xs font-mono line-through text-slate-500">
                  {activeScenario.metricGain.before}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-sm font-bold text-emerald-400 font-mono">
                  {activeScenario.metricGain.after}
                </span>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-red-600/20 border border-red-500/30 text-red-300 text-xs font-mono font-bold">
              {activeScenario.metricGain.delta}
            </div>
          </div>
        </div>

        {/* Right Column: Code & Specification Payload */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-slate-400" />
              <span>Architectural Spec</span>
            </span>
            <span className="text-[11px] text-emerald-400">Verified Ready</span>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 font-mono text-[11px] text-slate-300 leading-relaxed overflow-x-auto shadow-inner">
            <pre className="whitespace-pre">{activeScenario.codeSnippet}</pre>
          </div>

          <div className="flex items-center justify-between pt-1 text-[11px] font-mono text-slate-400">
            <span>Protocol: Deterministic Delivery</span>
            <span className="text-slate-300 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Zero-Downtime Guarantee
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
