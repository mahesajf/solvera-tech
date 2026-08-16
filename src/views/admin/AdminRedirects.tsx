import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink,
  ArrowRight,
  RefreshCw,
  Search
} from 'lucide-react';
import { RedirectRule } from '../../types';
import { db } from '../../lib/supabase';

interface AdminRedirectsProps {
  redirects: RedirectRule[];
  onRefresh: () => void;
  onNavigatePublic: (path: string) => void;
}

export const AdminRedirects: React.FC<AdminRedirectsProps> = ({
  redirects,
  onRefresh,
  onNavigatePublic,
}) => {
  const [isCreating, setIsCreating] = useState(false);
  const [sourcePath, setSourcePath] = useState('');
  const [destinationPath, setDestinationPath] = useState('');
  const [redirectType, setRedirectType] = useState<301 | 302>(301);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const filteredRedirects = redirects.filter(r =>
    r.source_path.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.destination_path.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    let cleanSource = sourcePath.trim();
    let cleanDest = destinationPath.trim();

    if (!cleanSource.startsWith('/')) cleanSource = `/${cleanSource}`;
    if (!cleanDest.startsWith('/') && !cleanDest.startsWith('http')) cleanDest = `/${cleanDest}`;

    if (cleanSource === cleanDest) {
      setError('Source path and destination path cannot be identical (infinite loop hazard).');
      return;
    }

    try {
      const newRule: RedirectRule = {
        id: `redir-${Date.now()}`,
        source_path: cleanSource,
        destination_path: cleanDest,
        redirect_type: redirectType,
        hits: 0,
        created_at: new Date().toISOString().slice(0, 10),
      };

      await db.saveRedirect(newRule);
      setSuccessMsg('Redirect rule activated successfully.');
      setSourcePath('');
      setDestinationPath('');
      setIsCreating(false);
      setError(null);
      setTimeout(() => setSuccessMsg(null), 3000);
      onRefresh();
    } catch (err: any) {
      setError(err?.message || 'Failed to save redirect rule');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this redirect rule?')) return;
    try {
      await db.deleteRedirect(id);
      onRefresh();
    } catch (err: any) {
      alert(err?.message || 'Failed to delete rule');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-950 font-heading">
            SEO & URL Redirect Management
          </h2>
          <p className="text-xs text-slate-500 font-mono">
            Manage permanent (301) and temporary (302) HTTP route redirects with telemetry
          </p>
        </div>

        <button
          onClick={() => setIsCreating(true)}
          className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold shadow-xs flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Redirect Rule</span>
        </button>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Creation Modal / Inline Drawer */}
      {isCreating && (
        <form onSubmit={handleCreate} className="bg-white p-6 rounded-2xl border border-slate-300 shadow-md space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="font-bold text-sm text-slate-950 font-heading">
              New Edge Redirect Rule
            </h3>
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="text-xs font-mono text-slate-400 hover:text-slate-700"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-mono text-slate-700 font-semibold">
                Incoming Path (Source) <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={sourcePath}
                onChange={(e) => setSourcePath(e.target.value)}
                placeholder="/legacy-url-path"
                className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 bg-slate-50"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-mono text-slate-700 font-semibold">
                Destination Route <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={destinationPath}
                onChange={(e) => setDestinationPath(e.target.value)}
                placeholder="/new-target-destination"
                className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 bg-slate-50"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-mono text-slate-700 font-semibold">
                HTTP Status Code
              </label>
              <select
                value={redirectType}
                onChange={(e) => setRedirectType(Number(e.target.value) as 301 | 302)}
                className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 bg-white"
              >
                <option value={301}>301 Moved Permanently (SEO Passing)</option>
                <option value={302}>302 Found / Temporary Redirect</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="text-xs text-red-600 font-mono flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-mono text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold shadow-xs"
            >
              Save & Activate Rule
            </button>
          </div>
        </form>
      )}

      {/* Rules Table */}
      <div className="space-y-3">
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search redirect rules..."
            className="w-full pl-9 pr-4 py-1.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 bg-white"
          />
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-6 py-3.5">Source URL Path</th>
                  <th className="px-4 py-3.5">Target Destination</th>
                  <th className="px-4 py-3.5">Type</th>
                  <th className="px-4 py-3.5">Hit Telemetry</th>
                  <th className="px-4 py-3.5">Created</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-mono">
                {filteredRedirects.map((rule) => (
                  <tr key={rule.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-900">
                      {rule.source_path}
                    </td>
                    <td className="px-4 py-4 text-red-600 font-medium">
                      <div className="flex items-center gap-1.5">
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{rule.destination_path}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        rule.redirect_type === 301
                          ? 'bg-purple-100 text-purple-700 border border-purple-200'
                          : 'bg-amber-100 text-amber-700 border border-amber-200'
                      }`}>
                        HTTP {rule.redirect_type}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-slate-600">
                      {rule.hits.toLocaleString()} hits
                    </td>
                    <td className="px-4 py-4 text-slate-400 text-[11px]">
                      {rule.created_at}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => onNavigatePublic(rule.source_path)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                        title="Test redirect in client"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(rule.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete rule"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredRedirects.length === 0 && (
            <div className="p-12 text-center text-xs font-mono text-slate-500">
              No active redirect rules found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
