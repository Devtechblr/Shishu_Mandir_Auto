// Step 1: the Registration Admin fills in the lady driver's details
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FilePlus2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { inputClass, labelClass } from './applicationUi';

export const NewApplicationPage: React.FC<{ basePath: string }> = ({ basePath }) => {
  const { hubs, createApplication } = useApp();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [f, setF] = useState({
    fullName: '',
    phone: '',
    dateOfBirth: '',
    gender: 'Female',
    address: '',
    aadhaarNumber: '',
    email: '',
    guardianName: '',
    education: '',
    hubId: '',
    notes: '',
  });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (f.aadhaarNumber && !/^\d{12}$/.test(f.aadhaarNumber.replace(/\s/g, ''))) return setError('Aadhaar number must be 12 digits.');
    setBusy(true);
    try {
      const hub = hubs.find((h) => h.id === f.hubId);
      const id = await createApplication({
        ...f,
        aadhaarNumber: f.aadhaarNumber.replace(/\s/g, ''),
        hubName: hub?.name || '',
      });
      navigate(`${basePath}/applications/${id}`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 font-heading">New Application</h1>
        <p className="mt-1 text-sm text-slate-600">
          Step 1: enter the lady driver's details. Next, the application is reviewed (approved or rejected).
        </p>
      </div>

      <form onSubmit={submit} className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelClass}>Full name *</label>
            <input className={inputClass} required value={f.fullName} onChange={set('fullName')} placeholder="As in Aadhaar" />
          </div>
          <div>
            <label className={labelClass}>Mobile number * (she logs in to the app with it)</label>
            <input className={inputClass} required inputMode="numeric" value={f.phone} onChange={set('phone')} placeholder="10-digit number" />
          </div>
          <div>
            <label className={labelClass}>Date of birth</label>
            <input className={inputClass} type="date" value={f.dateOfBirth} onChange={set('dateOfBirth')} />
          </div>
          <div>
            <label className={labelClass}>Gender</label>
            <select className={inputClass} value={f.gender} onChange={set('gender')}>
              <option>Female</option>
              <option>Male</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Aadhaar number</label>
            <input className={inputClass} inputMode="numeric" value={f.aadhaarNumber} onChange={set('aadhaarNumber')} placeholder="12 digits" />
          </div>
          <div>
            <label className={labelClass}>Father / husband / guardian name</label>
            <input className={inputClass} value={f.guardianName} onChange={set('guardianName')} />
          </div>
          <div>
            <label className={labelClass}>Education</label>
            <input className={inputClass} value={f.education} onChange={set('education')} placeholder="e.g. 10th pass" />
          </div>
          <div>
            <label className={labelClass}>E-mail (optional)</label>
            <input className={inputClass} type="email" value={f.email} onChange={set('email')} />
          </div>
          <div>
            <label className={labelClass}>Hub / area</label>
            <select className={inputClass} value={f.hubId} onChange={set('hubId')}>
              <option value="">Not decided yet</option>
              {hubs.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Address *</label>
            <textarea className={inputClass} required rows={2} value={f.address} onChange={set('address')} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Notes</label>
            <textarea className={inputClass} rows={2} value={f.notes} onChange={set('notes')} placeholder="Anything else the team should know" />
          </div>
        </div>

        {error && <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-medium text-red-700">{error}</p>}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => navigate(-1)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700">
            Cancel
          </button>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-[#168D45] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D642F] disabled:opacity-60 cursor-pointer"
          >
            <FilePlus2 className="h-4 w-4" />
            {busy ? 'Saving...' : 'Create Application'}
          </button>
        </div>
      </form>
    </div>
  );
};
