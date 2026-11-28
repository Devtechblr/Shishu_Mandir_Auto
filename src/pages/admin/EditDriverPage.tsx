import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Send, ShieldAlert, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Driver } from '../../types';

export const EditDriverPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { drivers, hubs, submitEditDriverRequest } = useApp();

  const driver = drivers.find((d) => d.id === id);

  const [fullName, setFullName] = useState(driver?.fullName || '');
  const [phone, setPhone] = useState(driver?.phone || '');
  const [email, setEmail] = useState(driver?.email || '');
  const [address, setAddress] = useState(driver?.address || '');
  const [licenceNumber, setLicenceNumber] = useState(driver?.licenceNumber || '');
  const [licenceExpiry, setLicenceExpiry] = useState(driver?.licenceExpiry || '');
  const [autoRegNumber, setAutoRegNumber] = useState(driver?.autoRegistrationNumber || '');
  const [assignedHubId, setAssignedHubId] = useState(driver?.assignedHubId || '');
  const [yearsOfExperience, setYearsOfExperience] = useState(
    String(driver?.yearsOfExperience ?? 0)
  );

  const changedFields = useMemo(() => {
    if (!driver) return [];
    const selectedHub = hubs.find((h) => h.id === assignedHubId);
    const diffs: { label: string; oldVal: string; newVal: string }[] = [];

    if (fullName !== driver.fullName)
      diffs.push({ label: 'Full Name', oldVal: driver.fullName, newVal: fullName });
    if (phone !== driver.phone)
      diffs.push({ label: 'Phone Number', oldVal: driver.phone, newVal: phone });
    if (email !== driver.email)
      diffs.push({ label: 'Email', oldVal: driver.email, newVal: email });
    if (address !== driver.address)
      diffs.push({ label: 'Address', oldVal: driver.address, newVal: address });
    if (licenceNumber !== driver.licenceNumber)
      diffs.push({
        label: 'Licence Number',
        oldVal: driver.licenceNumber,
        newVal: licenceNumber,
      });
    if (licenceExpiry !== driver.licenceExpiry)
      diffs.push({
        label: 'Licence Expiry',
        oldVal: driver.licenceExpiry,
        newVal: licenceExpiry,
      });
    if (autoRegNumber !== driver.autoRegistrationNumber)
      diffs.push({
        label: 'Auto Registration No.',
        oldVal: driver.autoRegistrationNumber,
        newVal: autoRegNumber,
      });
    if (assignedHubId !== driver.assignedHubId)
      diffs.push({
        label: 'Assigned Hub',
        oldVal: driver.assignedHubName,
        newVal: selectedHub?.name || assignedHubId,
      });
    if (Number(yearsOfExperience) !== driver.yearsOfExperience)
      diffs.push({
        label: 'Experience (Yrs)',
        oldVal: String(driver.yearsOfExperience),
        newVal: yearsOfExperience,
      });

    return diffs;
  }, [
    driver,
    fullName,
    phone,
    email,
    address,
    licenceNumber,
    licenceExpiry,
    autoRegNumber,
    assignedHubId,
    yearsOfExperience,
    hubs,
  ]);

  if (!driver) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-600">Driver record not found.</p>
        <button
          onClick={() => navigate('/admin/drivers')}
          className="mt-4 rounded-xl bg-indigo-950 px-4 py-2 text-sm font-semibold text-white"
        >
          Back to Driver Management
        </button>
      </div>
    );
  }

  const handleAction = (asDraft: boolean) => {
    const selectedHub = hubs.find((h) => h.id === assignedHubId);
    const previousData: Partial<Driver> = {
      fullName: driver.fullName,
      phone: driver.phone,
      email: driver.email,
      address: driver.address,
      licenceNumber: driver.licenceNumber,
      licenceExpiry: driver.licenceExpiry,
      autoRegistrationNumber: driver.autoRegistrationNumber,
      assignedHubId: driver.assignedHubId,
      assignedHubName: driver.assignedHubName,
      yearsOfExperience: driver.yearsOfExperience,
    };

    const proposedData: Partial<Driver> = {
      fullName,
      phone,
      email,
      address,
      licenceNumber,
      licenceExpiry,
      autoRegistrationNumber: autoRegNumber,
      assignedHubId,
      assignedHubName: selectedHub?.name || driver.assignedHubName,
      yearsOfExperience: Number(yearsOfExperience),
    };

    submitEditDriverRequest(driver.id, previousData, proposedData, asDraft);
    navigate('/admin/approvals');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate('/admin/drivers')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:underline mb-2 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Driver Management
          </button>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">
            Edit Driver: {driver.fullName} ({driver.id})
          </h1>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-900">
        <ShieldAlert className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
        <p>
          <strong>Approval Required:</strong> Edited details do <strong>not</strong> update
          the official driver profile immediately. Saving or submitting creates a{' '}
          <strong>Profile Update</strong> request for Super Admin review.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editable Form */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 font-heading border-b border-slate-100 pb-3">
            Update Driver Fields
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Assigned Hub
              </label>
              <select
                value={assignedHubId}
                onChange={(e) => setAssignedHubId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              >
                {hubs.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Auto Registration Number
              </label>
              <input
                type="text"
                value={autoRegNumber}
                onChange={(e) => setAutoRegNumber(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Driving Licence Number
              </label>
              <input
                type="text"
                value={licenceNumber}
                onChange={(e) => setLicenceNumber(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Licence Expiry Date
              </label>
              <input
                type="date"
                value={licenceExpiry}
                onChange={(e) => setLicenceExpiry(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Years of Experience
              </label>
              <input
                type="number"
                value={yearsOfExperience}
                onChange={(e) => setYearsOfExperience(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Address
              </label>
              <textarea
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              disabled={changedFields.length === 0}
              onClick={() => handleAction(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>Save Changes (Draft)</span>
            </button>
            <button
              type="button"
              disabled={changedFields.length === 0}
              onClick={() => handleAction(false)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#168D45] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40 hover:bg-[#0D642F] cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Submit for Approval</span>
            </button>
          </div>
        </div>

        {/* Live Change Comparison */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-4 h-fit">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Proposed Changes ({changedFields.length})
          </h2>

          {changedFields.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">
              Modify any field on the left to preview the before &amp; after comparison.
            </p>
          ) : (
            <div className="space-y-3">
              {changedFields.map((diff) => (
                <div
                  key={diff.label}
                  className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-3 text-xs space-y-1.5"
                >
                  <p className="font-bold text-slate-800">{diff.label}</p>
                  <div className="text-slate-500 line-through">{diff.oldVal}</div>
                  <div className="flex items-center gap-1 font-semibold text-emerald-700">
                    <ArrowRight className="h-3 w-3 shrink-0" />
                    <span>{diff.newVal}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
