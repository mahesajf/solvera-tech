import React, { useState } from 'react';
import { Calculator, ArrowRight, Check, TrendingDown, Clock, Zap, ShieldAlert } from 'lucide-react';

interface ROIModernizerCalculatorProps {
  onSelectEngagement?: (modelName: string) => void;
}

export const ROIModernizerCalculator: React.FC<ROIModernizerCalculatorProps> = ({
  onSelectEngagement,
}) => {
  const [monthlySpend, setMonthlySpend] = useState<number>(25000);
  const [teamSize, setTeamSize] = useState<number>(12);
  const [bottleneck, setBottleneck] = useState<'latency' | 'cloud_cost' | 'seo_vitals' | 'db_spikes' | 'maintenance'>('cloud_cost');

  // Calculation Logic based on industry benchmarks
  const calculateEstimates = () => {
    let cloudSavingsPercent = 0.35;
    let sprintHoursSaved = teamSize * 8.5; // hours saved per dev per month from CI/CD & cleaner architecture
    let latencyBoost = '70% - 85%';

    if (bottleneck === 'cloud_cost') {
      cloudSavingsPercent = 0.42;
      latencyBoost = '40% - 60%';
    } else if (bottleneck === 'latency') {
      cloudSavingsPercent = 0.28;
      latencyBoost = '80% - 92%';
    } else if (bottleneck === 'seo_vitals') {
      cloudSavingsPercent = 0.25;
      latencyBoost = '75% - 90%';
    } else if (bottleneck === 'db_spikes') {
      cloudSavingsPercent = 0.38;
      latencyBoost = '95% P99 reduction';
    } else if (bottleneck === 'maintenance') {
      cloudSavingsPercent = 0.30;
      sprintHoursSaved = teamSize * 14;
      latencyBoost = '99.99% Uptime';
    }

    const annualCloudSaved = Math.round(monthlySpend * 12 * cloudSavingsPercent);
    const annualEngineeringValue = Math.round(sprintHoursSaved * 12 * 95); // calculated at conservative $95/hr developer rate
    const totalAnnualValue = annualCloudSaved + annualEngineeringValue;

    return {
      annualCloudSaved,
      annualEngineeringValue,
      totalAnnualValue,
      sprintHoursSaved: Math.round(sprintHoursSaved),
      latencyBoost,
    };
  };

  const results = calculateEstimates();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
      {/* Top Banner */}
      <div className="bg-slate-900 px-6 py-5 border-b border-slate-800 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-red-600/20 text-red-400 border border-red-500/30">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base font-heading">
              Interactive IT Modernization & ROI Estimator
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              Estimate potential cloud savings and engineering velocity gains
            </p>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono text-emerald-400">
          Model: Benchmarked 2026
        </div>
      </div>

      <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Inputs Form */}
        <div className="lg:col-span-6 space-y-6">
          {/* Monthly Cloud / Infra Spend */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700">
              <span>Estimated Monthly Cloud & Hosting Spend</span>
              <span className="font-mono font-bold text-red-600 text-sm">
                ${monthlySpend.toLocaleString()} / mo
              </span>
            </div>
            <input
              type="range"
              min={5000}
              max={150000}
              step={2500}
              value={monthlySpend}
              onChange={(e) => setMonthlySpend(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>$5,000</span>
              <span>$75,000</span>
              <span>$150,000+</span>
            </div>
          </div>

          {/* Engineering Team Size */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700">
              <span>In-House Developers & Engineers</span>
              <span className="font-mono font-bold text-slate-900 text-sm">
                {teamSize} Engineers
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={60}
              step={1}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>2 devs</span>
              <span>30 devs</span>
              <span>60+ devs</span>
            </div>
          </div>

          {/* Primary Engineering Bottleneck */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-slate-700">
              Primary Target Bottleneck to Remediate
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {[
                { id: 'cloud_cost', label: 'Cloud Overspend & FinOps' },
                { id: 'latency', label: 'Slow Web Frontend & LCP' },
                { id: 'seo_vitals', label: 'Core Web Vitals & SEO' },
                { id: 'db_spikes', label: 'Database Locking & P99' },
                { id: 'maintenance', label: '24/7 SLA & Outages' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setBottleneck(item.id as any)}
                  className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-all ${
                    bottleneck === item.id
                      ? 'border-red-600 bg-red-50/80 text-red-950 font-semibold'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {bottleneck === item.id && <Check className="w-4 h-4 text-red-600 shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Output Dashboard */}
        <div className="lg:col-span-6 bg-slate-50 rounded-xl p-6 border border-slate-200 space-y-6">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
            Projected 12-Month Quantified Value
          </div>

          {/* Big Highlight Total */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-1">
            <div className="text-xs text-slate-500 font-medium">Estimated Total Annual Economic Impact</div>
            <div className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-heading tracking-tight">
              ${results.totalAnnualValue.toLocaleString()}
            </div>
            <div className="text-xs text-emerald-600 font-medium flex items-center gap-1 pt-1">
              <TrendingDown className="w-4 h-4" />
              <span>Direct infrastructure cost reduction + developer sprint acceleration</span>
            </div>
          </div>

          {/* Breakdown Pills */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-white border border-slate-200 space-y-1">
              <div className="text-slate-500 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Direct Cloud Savings</span>
              </div>
              <div className="text-lg font-bold text-slate-900 font-mono">
                ${results.annualCloudSaved.toLocaleString()}/yr
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white border border-slate-200 space-y-1">
              <div className="text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-sky-500" />
                <span>Dev Time Reclaimed</span>
              </div>
              <div className="text-lg font-bold text-slate-900 font-mono">
                {results.sprintHoursSaved} hrs / mo
              </div>
            </div>
          </div>

          {/* Recommendation CTA */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onSelectEngagement?.('Dedicated Engineering Pod')}
              className="w-full py-3.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <span>Review Recommended Architecture Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-slate-500 text-center mt-2 font-mono">
              Calculations based on verified Solvera Tech client engagement benchmarks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
