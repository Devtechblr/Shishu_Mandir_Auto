import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Eye,
  FileText,
  X,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ApprovalRequest, Driver, DriverDocument } from '../../types';
import { StatusBadge } from '../../components/StatusBadge';
import { DocumentPreviewModal } from '../../components/DocumentPreviewModal';

export const SuperAdminApprovalsPage: React.FC = () => {
  const { approvalRequests, approveRequest, rejectRequest, drivers } = useApp();
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedReq, setSelectedReq] = useState<ApprovalRequest | null>(null);
  const [rejectMode, setRejectMode] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [previewDoc, setPreviewDoc] = useState<{
    doc: DriverDocument;
    driverName: string;
  } | null>(null);

  const visibleRequests = approvalRequests.filter(
    (r) => r.status !== 'Draft' && (statusFilter === 'ALL' || r.status === statusFilter)
  );

  const handleApprove = (reqId: string) => {
    approveRequest(reqId);
    setSelectedReq(null);
    setRejectMode(false);
    setRejectionReason('');
  };

  const handleReject = (reqId: string) => {
    if (!rejectionReason.trim()) return;
    rejectRequest(reqId, rejectionReason.trim());
    setSelectedReq(null);
    setRejectMode(false);
    setRejectionReason('');
  };

  const existingDriverForSelected = selectedReq
    ? drivers.find((d) => d.id === selectedReq.driverId)
    : undefined;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">
            Approval Management
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Review driver registrations, inspect uploaded documents, compare profile updates,
            and approve or reject requests.
          </p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-xs focus:border-purple-600 focus:outline-none"
        >
          <option value="ALL">All Submitted Requests</option>
          <option value="Pending Approval">Pending Approval</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Table (Desktop) & Cards (Mobile) */}
      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        {/* Mobile Card List */}
        <div className="divide-y divide-slate-100 md:hidden">
          {visibleRequests.length === 0 ? (
            <div className="px-4 py-12 text-center text-sm text-slate-500">
              No requests match the selected filter.
            </div>
          ) : (
            visibleRequests.map((req) => (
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
                <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600 space-y-1">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Type:</span>
                    <span className="font-medium text-slate-900">{req.requestType}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Submitted By:</span>
                    <span className="font-medium text-slate-900 text-right truncate">
                      {req.submittedBy}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Date:</span>
                    <span>{req.submittedDate}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedReq(req);
                    setRejectMode(false);
                    setRejectionReason('');
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0D642F] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#168D45] transition-colors cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>
                    {req.status === 'Pending Approval' ? 'Review Request' : 'View Details'}
                  </span>
                </button>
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
                <th className="px-4 py-3.5">Submitted By</th>
                <th className="px-4 py-3.5">Submitted Date</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {visibleRequests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-slate-500">
                    No requests match the selected filter.
                  </td>
                </tr>
              ) : (
                visibleRequests.map((req) => (
                  <tr key={req.requestId} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-700">
                      {req.requestId}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">
                      {req.driverName}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{req.requestType}</td>
                    <td className="px-4 py-3.5 text-slate-600">{req.submittedBy}</td>
                    <td className="px-4 py-3.5 text-slate-600">{req.submittedDate}</td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={req.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        onClick={() => {
                          setSelectedReq(req);
                          setRejectMode(false);
                          setRejectionReason('');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D642F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#168D45] transition-colors cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>
                          {req.status === 'Pending Approval' ? 'Review Request' : 'View'}
                        </span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Review Modal */}
      {selectedReq && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-lg font-bold text-slate-900 font-heading">
                    {selectedReq.requestId} — {selectedReq.requestType}
                  </h3>
                  <StatusBadge status={selectedReq.status} />
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Driver: <strong>{selectedReq.driverName}</strong> • Submitted by{' '}
                  {selectedReq.submittedBy} on {selectedReq.submittedDate}
                </p>
              </div>
              <button
                onClick={() => setSelectedReq(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {selectedReq.requestType === 'New Registration' ? (
                <>
                  {/* Driver Info Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="rounded-xl bg-slate-50 p-4 space-y-2">
                      <p className="font-bold uppercase tracking-wider text-slate-500">
                        Personal Information
                      </p>
                      <p>
                        <span className="text-slate-500">Full Name:</span>{' '}
                        <strong className="text-slate-900">
                          {selectedReq.proposedData.fullName}
                        </strong>
                      </p>
                      <p>
                        <span className="text-slate-500">DOB / Gender:</span>{' '}
                        {selectedReq.proposedData.dateOfBirth} •{' '}
                        {selectedReq.proposedData.gender}
                      </p>
                      <p>
                        <span className="text-slate-500">Phone:</span>{' '}
                        {selectedReq.proposedData.phone}
                      </p>
                      <p>
                        <span className="text-slate-500">Email:</span>{' '}
                        {selectedReq.proposedData.email}
                      </p>
                      <p>
                        <span className="text-slate-500">Address:</span>{' '}
                        {selectedReq.proposedData.address}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-4 space-y-2">
                      <p className="font-bold uppercase tracking-wider text-slate-500">
                        Driving &amp; Hub Details
                      </p>
                      <p>
                        <span className="text-slate-500">Licence No.:</span>{' '}
                        <strong className="font-mono text-slate-900">
                          {selectedReq.proposedData.licenceNumber}
                        </strong>
                      </p>
                      <p>
                        <span className="text-slate-500">Licence Expiry:</span>{' '}
                        {selectedReq.proposedData.licenceExpiry}
                      </p>
                      <p>
                        <span className="text-slate-500">Auto Reg. No.:</span>{' '}
                        <strong className="text-slate-900">
                          {selectedReq.proposedData.autoRegistrationNumber}
                        </strong>
                      </p>
                      <p>
                        <span className="text-slate-500">Assigned Hub:</span>{' '}
                        {selectedReq.proposedData.assignedHubName}
                      </p>
                      <p>
                        <span className="text-slate-500">Experience:</span>{' '}
                        {selectedReq.proposedData.yearsOfExperience} years
                      </p>
                    </div>
                  </div>

                  {/* Documents */}
                  {selectedReq.proposedData.documents && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                        Uploaded Documents &amp; Verification Review
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {Object.values(
                          (selectedReq.proposedData as Driver).documents
                        ).map((doc) => (
                          <div
                            key={doc.name}
                            className="flex items-center justify-between rounded-xl border border-slate-200 p-3"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <FileText className="h-4 w-4 text-purple-600 shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-slate-900 truncate">
                                  {doc.name}
                                </p>
                                <p className="text-[11px] text-slate-500 truncate">
                                  {doc.fileName}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <StatusBadge status={doc.verificationStatus} />
                              <button
                                onClick={() =>
                                  setPreviewDoc({
                                    doc,
                                    driverName: selectedReq.driverName,
                                  })
                                }
                                className="text-xs font-semibold text-purple-700 hover:underline cursor-pointer"
                              >
                                Preview
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* Profile Update Side-by-Side Comparison */
                <div className="space-y-4">
                  <div className="rounded-xl bg-purple-50/70 border border-purple-100 p-3.5 text-xs text-purple-900">
                    Comparing existing driver record (
                    <strong>{existingDriverForSelected?.id || selectedReq.driverId}</strong>)
                    with Admin&apos;s proposed changes. Changed fields are highlighted.
                  </div>

                  {/* Mobile Stacked Comparison Cards */}
                  <div className="space-y-2.5 md:hidden">
                    {Object.keys(selectedReq.proposedData).map((key) => {
                      if (key === 'assignedHubId') return null;
                      const prevVal = (
                        selectedReq.previousData as Record<string, unknown>
                      )?.[key];
                      const nextVal = (
                        selectedReq.proposedData as Record<string, unknown>
                      )?.[key];
                      const isChanged = prevVal !== nextVal;

                      return (
                        <div
                          key={key}
                          className={`rounded-xl border p-3 text-xs space-y-1.5 ${
                            isChanged
                              ? 'border-amber-200 bg-amber-50/70'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold capitalize text-slate-800">{key}</span>
                            {isChanged && (
                              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                                Changed
                              </span>
                            )}
                          </div>
                          <p className="text-slate-500">
                            <span className="font-medium">Existing:</span> {String(prevVal ?? '—')}
                          </p>
                          <p className="font-semibold text-emerald-800 flex items-center gap-1">
                            {isChanged && <ArrowRight className="h-3 w-3 shrink-0" />}
                            <span>New: {String(nextVal ?? '—')}</span>
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Desktop Side-by-Side Comparison Table */}
                  <div className="hidden md:block rounded-xl border border-slate-200 overflow-hidden">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                          <th className="px-4 py-3">Field</th>
                          <th className="px-4 py-3">Existing Information</th>
                          <th className="px-4 py-3">Proposed New Information</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {Object.keys(selectedReq.proposedData).map((key) => {
                          if (key === 'assignedHubId') return null;
                          const prevVal = (
                            selectedReq.previousData as Record<string, unknown>
                          )?.[key];
                          const nextVal = (
                            selectedReq.proposedData as Record<string, unknown>
                          )?.[key];
                          const isChanged = prevVal !== nextVal;

                          return (
                            <tr
                              key={key}
                              className={isChanged ? 'bg-amber-50/60' : 'bg-white'}
                            >
                              <td className="px-4 py-3 font-semibold capitalize text-slate-800">
                                {key}
                                {isChanged && (
                                  <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                                    Changed
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-3 text-slate-600">
                                {String(prevVal ?? '—')}
                              </td>
                              <td className="px-4 py-3 font-semibold text-emerald-800">
                                <span className="inline-flex items-center gap-1">
                                  {isChanged && <ArrowRight className="h-3 w-3" />}
                                  {String(nextVal ?? '—')}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Rejection Reason Input when Rejecting */}
              {rejectMode && (
                <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 space-y-3">
                  <label className="block text-xs font-bold text-rose-900 flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4 text-rose-600" />
                    Provide Rejection Reason (visible to Admin) *
                  </label>
                  <textarea
                    rows={3}
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="e.g., Driving licence scan is expired or illegible. Please re-upload."
                    className="w-full rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-rose-500 focus:outline-none"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setRejectMode(false)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      disabled={!rejectionReason.trim()}
                      onClick={() => handleReject(selectedReq.requestId)}
                      className="rounded-lg bg-rose-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-40 cursor-pointer"
                    >
                      Confirm Rejection
                    </button>
                  </div>
                </div>
              )}

              {selectedReq.status === 'Rejected' && selectedReq.rejectionReason && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900">
                  <strong>Rejection Reason:</strong> {selectedReq.rejectionReason}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4">
              {selectedReq.status === 'Pending Approval' ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => handleApprove(selectedReq.requestId)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Approve Request</span>
                  </button>
                  <button
                    onClick={() => setRejectMode(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
                  >
                    <XCircle className="h-4 w-4" />
                    <span>Reject Request</span>
                  </button>
                </div>
              ) : (
                <div className="text-xs text-slate-500">
                  Reviewed by <strong>{selectedReq.reviewedBy}</strong> on{' '}
                  {selectedReq.reviewedDate}
                </div>
              )}

              <button
                onClick={() => setSelectedReq(null)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <DocumentPreviewModal
        doc={previewDoc?.doc || null}
        driverName={previewDoc?.driverName || ''}
        onClose={() => setPreviewDoc(null)}
      />
    </div>
  );
};
