import React, { useState } from 'react';
import { Eye, Send, X, AlertCircle, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ApprovalRequest } from '../../types';
import { StatusBadge } from '../../components/StatusBadge';

export const AdminApprovalsPage: React.FC = () => {
  const { approvalRequests, submitDraftRequest } = useApp();
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedReq, setSelectedReq] = useState<ApprovalRequest | null>(null);

  const filtered = approvalRequests.filter(
    (r) => statusFilter === 'ALL' || r.status === statusFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">
            Approval Requests
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track status of new driver registrations and profile update requests submitted to
            Super Admin.
          </p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-xs focus:border-indigo-500 focus:outline-none"
        >
          <option value="ALL">All Statuses</option>
          <option value="Draft">Draft</option>
          <option value="Pending Approval">Pending Approval</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        {/* Mobile Card List */}
        <div className="divide-y divide-slate-100 md:hidden">
          {filtered.length === 0 ? (
            <div className="px-4 py-12 text-center text-sm text-slate-500">
              No approval requests found.
            </div>
          ) : (
            filtered.map((req) => (
              <div key={req.requestId} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {req.driverName}
                    </p>
                    <p className="font-mono text-xs text-slate-500">{req.requestId}</p>
                  </div>
                  <StatusBadge status={req.status} />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 rounded-xl px-3 py-2">
                  <span>{req.requestType}</span>
                  <span>{req.submittedDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedReq(req)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Details</span>
                  </button>
                  {req.status === 'Draft' && (
                    <button
                      onClick={() => submitDraftRequest(req.requestId)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#168D45] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0D642F] cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Submit</span>
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3.5">Request ID</th>
                <th className="px-4 py-3.5">Driver Name</th>
                <th className="px-4 py-3.5">Request Type</th>
                <th className="px-4 py-3.5">Submitted Date</th>
                <th className="px-4 py-3.5">Approval Status</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((req) => (
                <tr key={req.requestId} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-700">
                    {req.requestId}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900">
                    {req.driverName}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{req.requestType}</td>
                  <td className="px-4 py-3.5 text-slate-600">{req.submittedDate}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={req.status} />
                  </td>
                  <td className="px-4 py-3.5 text-right space-x-2 whitespace-nowrap">
                    <button
                      onClick={() => setSelectedReq(req)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View</span>
                    </button>
                    {req.status === 'Draft' && (
                      <button
                        onClick={() => submitDraftRequest(req.requestId)}
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-950 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-900 cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Submit</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Request Details Modal (Read-only for Admin — NO Approve/Reject buttons) */}
      {selectedReq && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900 font-heading">
                    {selectedReq.requestId}
                  </h3>
                  <StatusBadge status={selectedReq.status} />
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedReq.requestType} • {selectedReq.driverName}
                </p>
              </div>
              <button
                onClick={() => setSelectedReq(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-sm">
              {selectedReq.status === 'Rejected' && selectedReq.rejectionReason && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900 space-y-1">
                  <p className="font-bold flex items-center gap-1.5">
                    <AlertCircle className="h-4 w-4 text-rose-600" />
                    Super Admin Rejection Reason
                  </p>
                  <p className="leading-relaxed">{selectedReq.rejectionReason}</p>
                </div>
              )}

              {selectedReq.requestType === 'Profile Update' && selectedReq.previousData ? (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Requested Field Changes
                  </h4>
                  {Object.keys(selectedReq.proposedData).map((key) => {
                    const prev = (selectedReq.previousData as Record<string, unknown>)?.[key];
                    const next = (selectedReq.proposedData as Record<string, unknown>)?.[key];
                    if (prev === next || key === 'assignedHubId') return null;
                    return (
                      <div
                        key={key}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs space-y-1"
                      >
                        <p className="font-semibold capitalize text-slate-700">{key}</p>
                        <p className="text-slate-500 line-through">{String(prev ?? '—')}</p>
                        <p className="font-semibold text-emerald-700 flex items-center gap-1">
                          <ArrowRight className="h-3 w-3" />
                          {String(next ?? '—')}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-slate-500">Full Name</p>
                    <p className="font-semibold text-slate-900 mt-0.5">
                      {selectedReq.proposedData.fullName}
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-slate-500">Phone</p>
                    <p className="font-semibold text-slate-900 mt-0.5">
                      {selectedReq.proposedData.phone}
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-slate-500">Assigned Hub</p>
                    <p className="font-semibold text-slate-900 mt-0.5">
                      {selectedReq.proposedData.assignedHubName}
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-slate-500">Auto Reg. No.</p>
                    <p className="font-semibold text-slate-900 mt-0.5">
                      {selectedReq.proposedData.autoRegistrationNumber}
                    </p>
                  </div>
                </div>
              )}

              {selectedReq.reviewedBy && (
                <div className="text-xs text-slate-500 border-t border-slate-100 pt-3">
                  Reviewed by <strong>{selectedReq.reviewedBy}</strong> on{' '}
                  {selectedReq.reviewedDate}
                </div>
              )}
            </div>

            <div className="flex justify-end border-t border-slate-100 bg-slate-50 px-6 py-3.5">
              <button
                onClick={() => setSelectedReq(null)}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
