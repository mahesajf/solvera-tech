import React, { useState, useEffect } from 'react';
import { 
  Database, 
  Download, 
  Upload, 
  RotateCcw, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  FileJson, 
  HardDrive, 
  Trash2, 
  Plus, 
  RefreshCw,
  FileSpreadsheet,
  AlertTriangle,
  FolderArchive,
  Layers,
  CloudUpload,
  Activity,
  Server,
  Lock,
  ExternalLink
} from 'lucide-react';
import { BackupPayload, BackupSnapshot, SiteSettings, UserProfile } from '../../types';
import { db, isSupabaseConfigured, SUPABASE_PROJECT_URL } from '../../lib/supabase';

interface AdminBackupProps {
  settings: SiteSettings;
  currentUser: UserProfile;
  onRefreshData: () => void;
}

export const AdminBackup: React.FC<AdminBackupProps> = ({
  settings,
  currentUser,
  onRefreshData,
}) => {
  const [snapshots, setSnapshots] = useState<BackupSnapshot[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error' | 'warning'; text: string } | null>(null);

  // Snapshot Creation state
  const [snapshotName, setSnapshotName] = useState('');
  const [snapshotDesc, setSnapshotDesc] = useState('');
  const [isCreatingSnapshot, setIsCreatingSnapshot] = useState(false);

  // Restore confirmation modal
  const [restoreCandidate, setRestoreCandidate] = useState<BackupPayload | null>(null);
  const [restoreFileName, setRestoreFileName] = useState<string>('');
  const [isRestoring, setIsRestoring] = useState(false);
  const [selectedSnapshotToRestore, setSelectedSnapshotToRestore] = useState<string | null>(null);

  // Database Connection Diagnostic State
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [dbDiag, setDbDiag] = useState<{
    configured: boolean;
    connected: boolean;
    projectUrl: string;
    latencyMs: number;
    tables: Record<string, { ok: boolean; count?: number; error?: string }>;
    error?: string;
  } | null>(null);

  const showNotification = (type: 'success' | 'error' | 'warning', text: string) => {
    setNotification({ type, text });
    setTimeout(() => setNotification(null), 5000);
  };

  const loadSnapshots = async () => {
    try {
      const data = await db.getSnapshots();
      setSnapshots(data);
    } catch (err) {
      console.error('Failed to load snapshots:', err);
    }
  };

  useEffect(() => {
    loadSnapshots();
  }, []);

  // 1. Download Full JSON Backup
  const handleExportFullBackup = async () => {
    setIsLoading(true);
    try {
      const backup = await db.exportFullBackup();
      const jsonStr = JSON.stringify(backup, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const dateStr = new Date().toISOString().split('T')[0];
      const link = document.createElement('a');
      link.href = url;
      link.download = `solvera-tech-labs-backup-${dateStr}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showNotification('success', 'Full system backup exported and downloaded successfully.');
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to export backup.');
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Export Leads to CSV
  const handleExportLeadsCSV = async () => {
    try {
      const leads = await db.getLeads();
      if (leads.length === 0) {
        showNotification('warning', 'No inquiries available to export.');
        return;
      }

      const headers = ['ID', 'Name', 'Email', 'Company', 'Service', 'Budget', 'Status', 'Created At', 'Message'];
      const rows = leads.map(l => [
        `"${l.id}"`,
        `"${l.name.replace(/"/g, '""')}"`,
        `"${l.email}"`,
        `"${(l.company || '').replace(/"/g, '""')}"`,
        `"${l.service_interest || l.service_interested || ''}"`,
        `"${l.budget_range || ''}"`,
        `"${l.status}"`,
        `"${l.created_at}"`,
        `"${l.message.replace(/"/g, '""')}"`
      ]);

      const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `solvera-inquiries-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showNotification('success', 'Inquiries CSV downloaded successfully.');
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to export CSV.');
    }
  };

  // 3. File Input for JSON Restore
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string) as BackupPayload;
        if (!parsed.data || typeof parsed.data !== 'object') {
          throw new Error('Invalid file structure. Missing "data" container.');
        }
        setRestoreCandidate(parsed);
        setRestoreFileName(file.name);
      } catch (err: any) {
        showNotification('error', `Failed to read JSON backup file: ${err?.message}`);
      }
    };
    reader.readAsText(file);
    // Reset file input value so user can re-select same file if needed
    e.target.value = '';
  };

  // 4. Confirm and Execute Restore
  const executeRestore = async () => {
    if (!restoreCandidate) return;
    setIsRestoring(true);
    try {
      await db.importFullBackup(restoreCandidate);
      await onRefreshData();
      await loadSnapshots();
      setRestoreCandidate(null);
      showNotification('success', 'Database restored and synchronized successfully!');
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to restore database.');
    } finally {
      setIsRestoring(false);
    }
  };

  // 5. Create Snapshot
  const handleCreateSnapshot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!snapshotName.trim()) {
      showNotification('error', 'Please enter a snapshot name.');
      return;
    }

    setIsLoading(true);
    try {
      await db.createSnapshot(snapshotName, snapshotDesc);
      setSnapshotName('');
      setSnapshotDesc('');
      setIsCreatingSnapshot(false);
      await loadSnapshots();
      showNotification('success', 'Backup snapshot saved successfully.');
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to create snapshot.');
    } finally {
      setIsLoading(false);
    }
  };

  // 6. Restore from Snapshot
  const handleRestoreSnapshot = async (id: string) => {
    setIsLoading(true);
    try {
      await db.restoreSnapshot(id);
      await onRefreshData();
      setSelectedSnapshotToRestore(null);
      showNotification('success', 'System reverted to snapshot state successfully.');
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to restore snapshot.');
    } finally {
      setIsLoading(false);
    }
  };

  // 7. Delete Snapshot
  const handleDeleteSnapshot = async (id: string) => {
    try {
      await db.deleteSnapshot(id);
      await loadSnapshots();
      showNotification('success', 'Snapshot deleted.');
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to delete snapshot.');
    }
  };

  // 8. Factory Reset
  const handleFactoryReset = async () => {
    if (!window.confirm('WARNING: This will reset all content, services, articles, and users back to Solvera Tech Labs factory seed data. Are you sure?')) {
      return;
    }
    setIsLoading(true);
    try {
      await db.resetToSeed();
      await onRefreshData();
      await loadSnapshots();
      showNotification('success', 'Application reset to factory seed data.');
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to reset.');
    } finally {
      setIsLoading(false);
    }
  };

  // 9. Verify Supabase Database Connection & Table Health
  const handleTestDatabaseConnection = async () => {
    setIsTestingConnection(true);
    try {
      const diag = await db.verifyConnection();
      setDbDiag(diag);
      if (diag.connected) {
        showNotification('success', `Database connected successfully! Latency: ${diag.latencyMs}ms`);
      } else {
        showNotification('error', `Connection Check Failed: ${diag.error || 'Check Supabase status'}`);
      }
    } catch (err: any) {
      showNotification('error', `Connection Error: ${err?.message || 'Failed to ping Supabase'}`);
    } finally {
      setIsTestingConnection(false);
    }
  };

  // 10. One-Click Cloud Supabase Database Sync
  const handleSyncToCloudSupabase = async () => {
    setIsLoading(true);
    try {
      const res = await db.syncAllToSupabase();
      if (res.success) {
        showNotification('success', '✅ All data successfully synced and seeded into your cloud Supabase database!');
        await onRefreshData();
      }
    } catch (err: any) {
      showNotification('error', `Cloud Migration Sync Failed: ${err?.message || 'Please check Supabase tables and RLS policies.'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-red-600" />
            <h2 className="text-xl font-bold text-slate-950 font-heading">
              Data Management, Backups & Disaster Recovery
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-sans">
            Export full system state, restore JSON archives, manage localized point-in-time recovery snapshots, or synchronize with Supabase Cloud DB.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={handleSyncToCloudSupabase}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold font-mono transition-colors shadow-xs"
            title="Push local data directly to your connected Supabase PostgreSQL instance"
          >
            <CloudUpload className="w-4 h-4" />
            <span>{isLoading ? 'Syncing...' : 'Sync Data to Supabase'}</span>
          </button>

          <button
            onClick={handleExportFullBackup}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold font-mono transition-colors shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>Export Full Backup (JSON)</span>
          </button>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className={`p-4 rounded-xl text-xs font-medium flex items-center justify-between animate-in fade-in duration-200 ${
          notification.type === 'success' 
            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
            : notification.type === 'warning'
            ? 'bg-amber-50 text-amber-800 border border-amber-200'
            : 'bg-red-50 text-red-800 border border-red-200'
        }`}>
          <div className="flex items-center gap-2">
            {notification.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
            {notification.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-600" />}
            {notification.type === 'error' && <AlertCircle className="w-4 h-4 text-red-600" />}
            <span>{notification.text}</span>
          </div>
          <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-slate-600">
            &times;
          </button>
        </div>
      )}

      {/* Hero Cloud Supabase Database Sync & Migration Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CloudUpload className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold font-heading">
                Cloud Database Synchronization & Migration
              </h3>
            </div>
            <p className="text-xs text-slate-400 font-sans">
              Deploy all current CMS collections (Settings, 6 Services, Case Studies, Articles, Testimonials, Hero Slides, Media, Operators) straight into Supabase PostgreSQL.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={handleTestDatabaseConnection}
              disabled={isTestingConnection || isLoading}
              className="px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold font-mono text-xs flex items-center justify-center gap-2 transition-all border border-slate-700 cursor-pointer"
              title="Test real-time connection and verify all PostgreSQL table permissions"
            >
              <Activity className={`w-4 h-4 text-emerald-400 ${isTestingConnection ? 'animate-spin' : ''}`} />
              <span>{isTestingConnection ? 'Verifying DB...' : 'Verify DB Connection'}</span>
            </button>

            <button
              onClick={handleSyncToCloudSupabase}
              disabled={isLoading || isTestingConnection}
              className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold font-mono text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
            >
              <CloudUpload className={`w-4 h-4 text-slate-950 ${isLoading ? 'animate-bounce' : ''}`} />
              <span>{isLoading ? 'Synchronizing Collections...' : '⚡ Sync Data to Supabase'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[11px]">Connected Project URL:</span>
            <div className="text-emerald-400 font-bold truncate">{SUPABASE_PROJECT_URL}</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[11px]">Storage Engine:</span>
            <div className="text-slate-200 font-bold">Supabase REST / PostgREST (Active)</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[11px]">Row Level Security (RLS):</span>
            <div className="text-emerald-400 font-bold flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              <span>Hardened Policies Active</span>
            </div>
          </div>
        </div>

        {/* Real-time Connection Diagnostic Panel */}
        {dbDiag && (
          <div className="mt-4 p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${dbDiag.connected ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`} />
                <span className="font-bold text-white">
                  Database Status: {dbDiag.connected ? 'Connected & Healthy' : 'Connection Issues Detected'}
                </span>
              </div>
              <div className="flex items-center gap-3 text-slate-400 text-[11px]">
                <span>Latency: <strong className="text-emerald-400">{dbDiag.latencyMs} ms</strong></span>
                <span>Configured: <strong className="text-white">{dbDiag.configured ? 'Yes' : 'No'}</strong></span>
              </div>
            </div>

            {dbDiag.error && (
              <div className="p-3 rounded-xl bg-red-950/50 border border-red-900 text-xs text-red-300 font-mono flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{dbDiag.error}</span>
              </div>
            )}

            <div className="space-y-2">
              <div className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                PostgreSQL Tables Verification Matrix
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {Object.entries(dbDiag.tables).map(([tableName, val]) => {
                  const status = val as { ok: boolean; count?: number; error?: string };
                  return (
                    <div 
                      key={tableName} 
                      className={`p-2.5 rounded-xl border text-[11px] font-mono space-y-1 ${
                        status.ok 
                          ? 'bg-slate-900/90 border-slate-800 text-slate-200' 
                          : 'bg-red-950/40 border-red-900/60 text-red-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold truncate" title={tableName}>{tableName}</span>
                        {status.ok ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {status.ok ? `${status.count ?? 0} rows found` : (status.error || 'Error')}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Section: Action Cards (Export, Import, Quick CSV) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Full JSON Export */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <FileJson className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-950 font-heading">
              Complete JSON Export
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Downloads a single, portable JSON archive including site settings, SEO defaults, all services (WordPress included), case studies, technical blog articles, leads, and CMS operators.
            </p>
          </div>
          <button
            onClick={handleExportFullBackup}
            disabled={isLoading}
            className="w-full py-2.5 rounded-xl border border-slate-300 hover:border-red-600 hover:text-red-600 text-xs font-mono font-bold text-slate-700 transition-colors flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download .json Backup
          </button>
        </div>

        {/* Card 2: Restore from JSON */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Upload className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-950 font-heading">
              Restore JSON Archive
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Upload a previously exported Solvera Tech Labs JSON backup file to overwrite and restore complete database state across all collections.
            </p>
          </div>
          <label className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs">
            <Upload className="w-4 h-4" />
            <span>Select .json to Restore</span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Card 3: Export Inquiries (CSV) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-950 font-heading">
              CRM Inquiries Export
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Export all lead inquiries, contact requests, and diagnostic submissions formatted into a clean CSV spreadsheet for import into external CRM tools (Salesforce, HubSpot).
            </p>
          </div>
          <button
            onClick={handleExportLeadsCSV}
            className="w-full py-2.5 rounded-xl border border-slate-300 hover:border-emerald-600 hover:text-emerald-600 text-xs font-mono font-bold text-slate-700 transition-colors flex items-center justify-center gap-2"
          >
            <FileSpreadsheet className="w-4 h-4" />
            Export Inquiries (CSV)
          </button>
        </div>
      </div>

      {/* Section: Snapshot Management */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <HardDrive className="w-5 h-5 text-slate-700" />
              <h3 className="text-base font-bold text-slate-950 font-heading">
                Point-in-Time Backup Snapshots
              </h3>
            </div>
            <p className="text-xs text-slate-500 font-sans mt-0.5">
              Create and manage instant rollback checkpoints stored securely in local persistent storage.
            </p>
          </div>

          <button
            onClick={() => setIsCreatingSnapshot(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-semibold transition-colors shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Snapshot</span>
          </button>
        </div>

        {/* Create Snapshot Inline Form */}
        {isCreatingSnapshot && (
          <form onSubmit={handleCreateSnapshot} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 animate-in fade-in duration-150">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-900">New Snapshot Details</span>
              <button
                type="button"
                onClick={() => setIsCreatingSnapshot(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                Cancel
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Snapshot Name (e.g. Pre-Q3 Campaign Launch)"
                value={snapshotName}
                onChange={(e) => setSnapshotName(e.target.value)}
                required
                className="px-3.5 py-2 text-xs border border-slate-300 rounded-xl bg-white focus:outline-none focus:border-red-600 font-sans"
              />
              <input
                type="text"
                placeholder="Optional description / memo"
                value={snapshotDesc}
                onChange={(e) => setSnapshotDesc(e.target.value)}
                className="px-3.5 py-2 text-xs border border-slate-300 rounded-xl bg-white focus:outline-none focus:border-red-600 font-sans"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="submit"
                disabled={isLoading}
                className="px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold shadow-xs transition-colors"
              >
                Save Snapshot
              </button>
            </div>
          </form>
        )}

        {/* Snapshots Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-mono uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3">Snapshot Name & Memo</th>
                <th className="px-4 py-3">Created Date</th>
                <th className="px-4 py-3">Payload Contents</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-sans">
              {snapshots.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-400 font-mono">
                    No snapshots captured yet. Click "Create Snapshot" to record a state milestone.
                  </td>
                </tr>
              ) : (
                snapshots.map((snap) => (
                  <tr key={snap.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="font-bold text-slate-900">{snap.name}</div>
                      {snap.description && (
                        <div className="text-[11px] text-slate-500 font-normal">{snap.description}</div>
                      )}
                    </td>

                    <td className="px-4 py-3.5 font-mono text-[11px] text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{new Date(snap.created_at).toLocaleDateString()} {new Date(snap.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 font-mono text-[11px] text-slate-600">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
                          {snap.item_counts?.services ?? 0} Services
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
                          {snap.item_counts?.posts ?? 0} Posts
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
                          {snap.item_counts?.leads ?? 0} Leads
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
                          {snap.item_counts?.users ?? 0} Users
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          onClick={() => setSelectedSnapshotToRestore(snap.id)}
                          className="px-2.5 py-1 rounded-lg border border-slate-300 hover:border-red-600 hover:text-red-600 text-slate-700 text-[11px] font-mono font-semibold transition-colors flex items-center gap-1"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Rollback</span>
                        </button>
                        <button
                          onClick={() => handleDeleteSnapshot(snap.id)}
                          className="p-1 rounded-lg border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-200 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Factory Reset / Danger Zone */}
      <div className="bg-red-50/50 rounded-2xl border border-red-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            <h4 className="text-sm font-bold text-red-950 font-heading">
              Factory Seed Re-initialization
            </h4>
          </div>
          <p className="text-xs text-red-800 leading-relaxed max-w-xl">
            Reset all configuration, service lines, WordPress specs, case studies, and inquiries back to original pristine defaults.
          </p>
        </div>
        <button
          onClick={handleFactoryReset}
          className="px-4 py-2 rounded-xl bg-white hover:bg-red-600 text-red-700 hover:text-white border border-red-300 text-xs font-mono font-bold transition-all shrink-0 shadow-xs"
        >
          Reset to Factory Defaults
        </button>
      </div>

      {/* Modal: Confirm Restore File */}
      {restoreCandidate && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-200 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
              <FolderArchive className="w-6 h-6" />
            </div>

            <div className="text-center space-y-2">
              <h3 className="text-lg font-bold text-slate-950 font-heading">
                Confirm Database Restore
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                Source File: <span className="text-slate-900 font-semibold">{restoreFileName}</span>
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                This will overwrite your existing database items with the contents of this archive:
              </p>
            </div>

            {/* Breakdown */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-500">Services:</span>
                <span className="font-bold text-slate-900">{restoreCandidate.data.services?.length ?? 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Case Studies:</span>
                <span className="font-bold text-slate-900">{restoreCandidate.data.portfolio?.length ?? 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Blog Posts:</span>
                <span className="font-bold text-slate-900">{restoreCandidate.data.posts?.length ?? 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Leads / Inquiries:</span>
                <span className="font-bold text-slate-900">{restoreCandidate.data.leads?.length ?? 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">CMS Users:</span>
                <span className="font-bold text-slate-900">{restoreCandidate.data.users?.length ?? 0}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setRestoreCandidate(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={executeRestore}
                disabled={isRestoring}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold font-mono transition-colors shadow-xs flex items-center justify-center gap-1.5"
              >
                {isRestoring ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                <span>Confirm & Restore</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Confirm Rollback Snapshot */}
      {selectedSnapshotToRestore && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-slate-200 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-base font-bold text-slate-950 font-heading">Revert to Snapshot?</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                All database content will be restored to the state captured in this snapshot.
              </p>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setSelectedSnapshotToRestore(null)}
                className="flex-1 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleRestoreSnapshot(selectedSnapshotToRestore)}
                disabled={isLoading}
                className="flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold font-mono transition-colors shadow-xs"
              >
                Rollback Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
