import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Car,
  UploadCloud,
  Save,
  Send,
  CheckCircle2,
  ShieldAlert,
  FileCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DocumentVerificationStatus, Driver } from '../../types';
import { StatusBadge } from '../../components/StatusBadge';

export const AddDriverPage: React.FC = () => {
  const { hubs, drivers, submitNewDriverRequest } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState('Female');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [photoFileName, setPhotoFileName] = useState('');

  const [licenceNumber, setLicenceNumber] = useState('');
  const [licenceExpiry, setLicenceExpiry] = useState('');
  const [autoRegNumber, setAutoRegNumber] = useState('');
  const [assignedHubId, setAssignedHubId] = useState(hubs[0]?.id || 'HUB-001');
  const [yearsOfExperience, setYearsOfExperience] = useState('3');

  type DocState = {
    fileName: string;
    fileSize?: string;
    fileType?: string;
    fileDataUrl?: string;
    status: DocumentVerificationStatus;
  };

  const [docs, setDocs] = useState<{
    aadhaar: DocState;
    licence: DocState;
    rc: DocState;
    photo: DocState;
  }>({
    aadhaar: { fileName: '', status: 'Pending' },
    licence: { fileName: '', status: 'Pending' },
    rc: { fileName: '', status: 'Pending' },
    photo: { fileName: '', status: 'Pending' },
  });

  const [submittedRequestInfo, setSubmittedRequestInfo] = useState<{
    requestId: string;
    status: string;
  } | null>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleFileChange = (
    key: 'aadhaar' | 'licence' | 'rc' | 'photo',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeLabel = formatFileSize(file.size);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : undefined;
      setDocs((prev) => ({
        ...prev,
        [key]: {
          fileName: file.name,
          fileSize: sizeLabel,
          fileType: file.type,
          fileDataUrl: dataUrl,
          status: 'Verified',
        },
      }));
    };
    reader.readAsDataURL(file);

    if (key === 'photo') {
      setPhotoFileName(file.name);
    }
  };

  const handleDocStatusChange = (
    key: 'aadhaar' | 'licence' | 'rc' | 'photo',
    status: DocumentVerificationStatus
  ) => {
    setDocs((prev) => ({
      ...prev,
      [key]: { ...prev[key], status },
    }));
  };

  const buildDriverPayload = (): Driver => {
    const selectedHub = hubs.find((h) => h.id === assignedHubId) || hubs[0];
    const nextNum = 1011 + drivers.length;
    const today = new Date().toISOString().slice(0, 10);

    return {
      id: `DRV-${nextNum}`,
      fullName: fullName.trim() || 'New Woman Driver',
      dateOfBirth: dateOfBirth || '1992-01-01',
      gender,
      phone: phone.trim() || '+91 98450 00000',
      email: email.trim() || 'driver@shishumandir.org',
      address: address.trim() || 'Bengaluru, Karnataka',
      photoUrl:
        docs.photo.fileDataUrl ||
        `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
          fullName.trim() || 'New Driver'
        )}&backgroundColor=4c1d95&textColor=ffffff&fontWeight=600`,
      licenceNumber: licenceNumber.trim() || 'KA03 20220000001',
      licenceExpiry: licenceExpiry || '2032-01-01',
      autoRegistrationNumber: autoRegNumber.trim() || 'KA-03-AD-0001',
      assignedHubId: selectedHub?.id || '',
      assignedHubName: selectedHub?.name || 'Not assigned',
      yearsOfExperience: Number(yearsOfExperience) || 1,
      status: 'Active',
      verificationStatus: 'Pending',
      joinedDate: today,
      lastUpdated: today,
      totalRides: 0,
      distanceKm: 0,
      earningsInr: 0,
      lastActiveAt: `${today} 09:00`,
      rating: 5.0,
      documents: {
        aadhaar: {
          name: 'Aadhaar Card',
          fileName: docs.aadhaar.fileName || 'aadhaar_card.pdf',
          fileSize: docs.aadhaar.fileSize || '1.1 MB',
          fileType: docs.aadhaar.fileType,
          fileDataUrl: docs.aadhaar.fileDataUrl,
          uploadedAt: today,
          verificationStatus: docs.aadhaar.status,
          previewType: 'aadhaar',
        },
        licence: {
          name: 'Driving Licence',
          fileName: docs.licence.fileName || 'driving_licence.pdf',
          fileSize: docs.licence.fileSize || '920 KB',
          fileType: docs.licence.fileType,
          fileDataUrl: docs.licence.fileDataUrl,
          uploadedAt: today,
          verificationStatus: docs.licence.status,
          previewType: 'licence',
        },
        rc: {
          name: 'Auto Registration Certificate',
          fileName: docs.rc.fileName || 'auto_rc.pdf',
          fileSize: docs.rc.fileSize || '1.0 MB',
          fileType: docs.rc.fileType,
          fileDataUrl: docs.rc.fileDataUrl,
          uploadedAt: today,
          verificationStatus: docs.rc.status,
          previewType: 'rc',
        },
        photo: {
          name: 'Driver Photograph',
          fileName: docs.photo.fileName || photoFileName || 'driver_photo.jpg',
          fileSize: docs.photo.fileSize || '380 KB',
          fileType: docs.photo.fileType,
          fileDataUrl: docs.photo.fileDataUrl,
          uploadedAt: today,
          verificationStatus: docs.photo.status,
          previewType: 'photo',
        },
      },
    };
  };

  const handleSubmit = (e: React.FormEvent, asDraft: boolean) => {
    e.preventDefault();
    const payload = buildDriverPayload();
    const req = submitNewDriverRequest(payload, asDraft);
    setSubmittedRequestInfo({ requestId: req.requestId, status: req.status });
  };

  if (submittedRequestInfo) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 font-heading">
            {submittedRequestInfo.status === 'Draft'
              ? 'Driver Registration Saved as Draft'
              : 'Submitted for Super Admin Approval'}
          </h2>
          <p className="text-sm text-slate-600">
            Request ID:{' '}
            <span className="font-mono font-bold text-slate-900">
              {submittedRequestInfo.requestId}
            </span>
          </p>
          <div className="pt-1">
            <StatusBadge status={submittedRequestInfo.status} size="md" />
          </div>
          <p className="text-xs text-slate-500 max-w-md mx-auto pt-2">
            Admin can enter driver details and verify uploaded documents, but final approval is
            exclusively handled by the Super Admin.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            onClick={() => navigate('/admin/approvals')}
            className="rounded-xl bg-indigo-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-900 cursor-pointer"
          >
            Track in Approval Requests
          </button>
          <button
            onClick={() => {
              setSubmittedRequestInfo(null);
              setFullName('');
              setPhone('');
              setEmail('');
            }}
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Register Another Driver
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 font-heading">
          Add New Woman Auto Driver
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Complete the structured onboarding form and verify documents before submitting for
          Super Admin approval.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-xs text-indigo-900">
        <ShieldAlert className="h-4 w-4 text-indigo-700 shrink-0 mt-0.5" />
        <p>
          <strong>Governance Notice:</strong> Submitting this form creates an approval request
          with status <strong>Pending Approval</strong>. Drivers are added to the official
          active directory only after Super Admin approval.
        </p>
      </div>

      <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-6">
        {/* Section 1: Personal Information */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-800">
              <User className="h-4 w-4" />
            </div>
            <h2 className="text-base font-bold text-slate-900 font-heading">
              1. Personal Information
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Radha Krishnan"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Date of Birth *
              </label>
              <input
                type="date"
                required
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Gender *
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              >
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98450 12345"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="driver.name@shishumandir.org"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Profile Photo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange('photo', e)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-indigo-700"
              />
              {photoFileName && (
                <p className="mt-1 text-[11px] text-emerald-700">Selected: {photoFileName}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Residential Address *
              </label>
              <textarea
                rows={2}
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter full residential address..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Section 2: Driving Information */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <Car className="h-4 w-4" />
            </div>
            <h2 className="text-base font-bold text-slate-900 font-heading">
              2. Driving Information
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Driving Licence Number *
              </label>
              <input
                type="text"
                required
                value={licenceNumber}
                onChange={(e) => setLicenceNumber(e.target.value)}
                placeholder="KA03 20200012345"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Licence Expiry Date *
              </label>
              <input
                type="date"
                required
                value={licenceExpiry}
                onChange={(e) => setLicenceExpiry(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Auto Registration Number *
              </label>
              <input
                type="text"
                required
                value={autoRegNumber}
                onChange={(e) => setAutoRegNumber(e.target.value)}
                placeholder="KA-03-AD-4589"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Assigned Hub *
              </label>
              <select
                value={assignedHubId}
                onChange={(e) => setAssignedHubId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              >
                {hubs.map((hub) => (
                  <option key={hub.id} value={hub.id}>
                    {hub.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Years of Driving Experience *
              </label>
              <input
                type="number"
                min={0}
                max={40}
                required
                value={yearsOfExperience}
                onChange={(e) => setYearsOfExperience(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Section 3: Document Upload */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 text-purple-700">
              <UploadCloud className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 font-heading">
                3. Document Upload &amp; Verification
              </h2>
              <p className="text-xs text-slate-500">
                Select document files and mark initial Admin verification status.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(
              [
                { key: 'aadhaar', label: 'Aadhaar Card' },
                { key: 'licence', label: 'Driving Licence' },
                { key: 'rc', label: 'Auto Registration Certificate' },
                { key: 'photo', label: 'Driver Photograph' },
              ] as const
            ).map((item) => {
              const docState = docs[item.key];
              return (
                <div
                  key={item.key}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                      <FileCheck className="h-4 w-4 text-purple-600" />
                      {item.label}
                    </span>
                    <StatusBadge status={docState.status} />
                  </div>

                  <input
                    type="file"
                    onChange={(e) => handleFileChange(item.key, e)}
                    className="w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-slate-700 file:shadow-xs"
                  />

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500 truncate">
                      {docState.fileName || 'No file selected yet'}
                    </span>
                    <select
                      value={docState.status}
                      onChange={(e) =>
                        handleDocStatusChange(
                          item.key,
                          e.target.value as DocumentVerificationStatus
                        )
                      }
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Verified">Verified</option>
                      <option value="Needs Review">Needs Review</option>
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={(e) => handleSubmit(e, true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>Save as Draft</span>
          </button>

          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#168D45] px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#0D642F] transition-colors cursor-pointer"
          >
            <Send className="h-4 w-4" />
            <span>Submit for Super Admin Approval</span>
          </button>
        </div>
      </form>
    </div>
  );
};
