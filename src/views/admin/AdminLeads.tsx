import React, { useState } from 'react';
import { 
  Users, 
  Mail, 
  Phone, 
  Building, 
  Calendar, 
  Download, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  ExternalLink,
  Search,
  Filter,
  FileText,
  AlertCircle
} from 'lucide-react';
import { Lead, LeadStatus } from '../../types';
import { db } from '../../lib/supabase';
import { StatusBadge } from '../../components/common/StatusBadge';

interface AdminLeadsProps {
  leads: Lead[];
  onRefresh: () => void;
}

export const AdminLeads: React.FC<AdminLeadsProps> = ({ leads, onRefresh }) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLead, setActiveLead] = useState<Lead | null>(null);
  const [internalNotes, setInternalNotes] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const filteredLeads = leads.filter(l => {
    const matchesStatus = selectedStatus === 'all' || l.status === selectedStatus;
    const matchesSearch = searchQuery === '' ||
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.company && l.company.toLowerCase().includes(searchQuery.toLowerCase())) ||
      l.service_interested.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = async (leadId: string, newStatus: LeadStatus) => {
    setIsUpdating(true);
    try {
      await db.updateLeadStatus(leadId, newStatus, internalNotes || undefined);
      if (activeLead && activeLead.id === leadId) {
        setActiveLead({ ...activeLead, status: newStatus, internal_notes: internalNotes });
      }
      onRefresh();
    } catch (err: any) {
      alert(err?.message || 'Failed to update lead status');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async (leadId: string) => {
    if (!confirm('Are you sure you want to delete this inquiry record?')) return;
    try {
      await db.deleteLead(leadId);
      if (activeLead?.id === leadId) {
        setActiveLead(null);
      }
      onRefresh();
    } catch (err: any) {
      alert(err?.message || 'Failed to delete lead');
    }
  };

  const exportCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Company', 'Service', 'Budget', 'Timeline', 'Status', 'Date', 'Message'];
    const rows = leads.map(l => [
      l.id,
      `"${l.name.replace(/"/g, '""')}"`,
      `"${l.email}"`,
      `"${l.phone || ''}"`,
      `"${(l.company || '').replace(/"/g, '""')}"`,
      `"${l.service_interested.replace(/"/g, '""')}"`,
      `"${l.budget_range}"`,
      `"${l.timeline}"`,
      l.status,
      l.created_at,
      `"${l.message.replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `solveratech_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-950 font-heading">
            Engineering Leads & Discovery Pipeline
          </h2>
          <p className="text-xs text-slate-500 font-mono">
            {leads.length} total inquiries • {leads.filter(l => l.status === 'new').length} awaiting response
          </p>
        </div>
        <button
          onClick={exportCSV}
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-semibold flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Pipeline CSV</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-wrap gap-1.5">
          {['all', 'new', 'read', 'contacted', 'archived'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all ${
                selectedStatus === status
                  ? 'bg-slate-900 text-white font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status} {status !== 'all' && `(${leads.filter(l => l.status === status).length})`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by client or email..."
            className="w-full pl-9 pr-4 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
          />
        </div>
      </div>

      {/* Main Grid: List + Detail Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Leads Table */}
        <div className={`${activeLead ? 'lg:col-span-7' : 'lg:col-span-12'} bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-6 py-3.5">Lead / Contact</th>
                  <th className="px-4 py-3.5">Service Requested</th>
                  <th className="px-4 py-3.5">Budget</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => {
                      setActiveLead(lead);
                      setInternalNotes(lead.internal_notes || '');
                    }}
                    className={`hover:bg-slate-50/80 transition-colors cursor-pointer ${
                      activeLead?.id === lead.id ? 'bg-red-50/40' : ''
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900 text-sm">
                        {lead.name}
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        {lead.company ? `${lead.company} • ` : ''}{lead.email}
                      </div>
                    </td>
                    <td className="px-4 py-4 font-mono text-[11px] text-slate-800">
                      {lead.service_interested}
                    </td>
                    <td className="px-4 py-4 font-mono text-[11px] font-bold text-red-600">
                      {lead.budget_range}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={lead.status} />
                    </td>
                    <td className="px-4 py-4 font-mono text-[11px] text-slate-400">
                      {new Date(lead.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredLeads.length === 0 && (
            <div className="p-12 text-center text-xs font-mono text-slate-500">
              No inquiries found for this filter.
            </div>
          )}
        </div>

        {/* Lead Detail Panel */}
        {activeLead && (
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-lg p-6 space-y-6 animate-in fade-in duration-200 sticky top-24">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-950 font-heading">{activeLead.name}</h3>
                  <StatusBadge status={activeLead.status} />
                </div>
                <div className="text-xs text-slate-500 font-mono mt-0.5">
                  {activeLead.company || 'Direct Contact'} • {new Date(activeLead.created_at).toLocaleString()}
                </div>
              </div>
              <button
                onClick={() => setActiveLead(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Email</span>
                <a href={`mailto:${activeLead.email}`} className="text-red-600 font-bold hover:underline truncate block">
                  {activeLead.email}
                </a>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Phone</span>
                <span className="text-slate-900">{activeLead.phone || 'None provided'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Budget</span>
                <span className="text-slate-900 font-bold">{activeLead.budget_range}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Timeline</span>
                <span className="text-slate-900">{activeLead.timeline}</span>
              </div>
            </div>

            {/* Message Body */}
            <div className="space-y-2">
              <div className="text-xs font-bold font-mono text-slate-900 uppercase">
                Technical Requirements & Scope
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed whitespace-pre-wrap font-sans">
                {activeLead.message}
              </div>
            </div>

            {/* Attachment if present */}
            {activeLead.attachment_url && (
              <div className="space-y-2">
                <div className="text-xs font-bold font-mono text-slate-900 uppercase">
                  Uploaded Architectural Diagram
                </div>
                <a
                  href={activeLead.attachment_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-slate-200 hover:border-red-600 flex items-center justify-between text-xs font-mono text-slate-800 transition-colors"
                >
                  <span className="truncate">View Attached System Architecture Spec</span>
                  <ExternalLink className="w-4 h-4 text-red-600 shrink-0" />
                </a>
              </div>
            )}

            {/* Status Selector & Internal Notes */}
            <div className="space-y-4 pt-2 border-t border-slate-200">
              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-700 font-semibold">
                  Update Lead Status
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['new', 'read', 'contacted', 'archived'] as LeadStatus[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleStatusChange(activeLead.id, st)}
                      className={`py-1.5 text-xs font-mono capitalize rounded-lg border transition-all ${
                        activeLead.status === st
                          ? 'bg-slate-900 text-white font-bold border-slate-900'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-700 font-semibold">
                  Internal Architectural Notes
                </label>
                <textarea
                  rows={3}
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  placeholder="Record discovery call notes, technical blockers, assigned architect..."
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
                />
                <button
                  type="button"
                  onClick={() => handleStatusChange(activeLead.id, activeLead.status)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-medium mt-1"
                >
                  Save Internal Note
                </button>
              </div>

              <div className="pt-2 flex justify-between items-center text-xs">
                <button
                  type="button"
                  onClick={() => handleDelete(activeLead.id)}
                  className="text-red-600 hover:text-red-700 font-mono flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Inquiry</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
