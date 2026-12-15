import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

const root = createRoot(document.getElementById('root')!);

// Without the Firebase settings (VITE_FIREBASE_* at build time) Firebase stops the app
// as it starts, which leaves a blank page. Say what is wrong instead.
const missing = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_APP_ID',
].filter((k) => !import.meta.env[k]);

if (missing.length) {
  root.render(
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6 font-sans">
      <div className="w-full max-w-lg rounded-xl border border-amber-300 bg-white p-6 shadow-sm">
        <h1 className="text-lg font-bold text-slate-900">This site was built without its Firebase settings</h1>
        <p className="mt-2 text-sm text-slate-600">
          Add these environment variables where the site is built (on Netlify: Site configuration → Environment
          variables), then deploy again:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 font-mono text-xs text-slate-800">
          {missing.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-slate-500">The values are in .env.local on the developer's computer.</p>
      </div>
    </div>
  );
} else {
  import('./App.tsx').then(({ default: App }) =>
    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    )
  );
}
