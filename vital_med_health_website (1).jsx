// index.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Moved App.tsx to same directory as index.tsx for simplicity
import './index.css'; // Moved index.css to same directory

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// App.tsx
import React from 'react';
import './App.css'; // Moved App.css to same directory

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-md p-4">
        <h1 className="text-xl font-bold text-teal-600">VitalMedHealth</h1>
      </header>
      <main className="p-6">
        <h2 className="text-2xl font-bold">Welcome to VitalMedHealth</h2>
        <p className="mt-2 text-gray-700">Your professional counseling and functional medicine services, available online and in-person.</p>
      </main>
      <footer className="bg-white shadow-inner p-4 mt-8 text-gray-600">
        <div>Contact: 530-329-0570 | Email: <a href="mailto:hellovitalmed@gmail.com" className="text-teal-600">hellovitalmed@gmail.com</a></div>
      </footer>
    </div>
  );
}

// vercel.json
{
  "version": 2,
  "builds": [
    { "src": "package.json", "use": "@vercel/static-build" }
  ],
  "routes": [
    { "src": "/(.*)", "dest": "/index.html" }
  ],
  "framework": "create-react-app",
  "env": {
    "REACT_APP_COMPANY_NAME": "VitalMedHealth",
    "REACT_APP_CONTACT_EMAIL": "hellovitalmed@gmail.com",
    "REACT_APP_CONTACT_PHONE": "530-329-0570"
  }
}

// README.md
# VitalMedHealth Deployment Guide

This project is a React/TypeScript application for VitalMedHealth.

## Deployment Steps

1. Sign up at [Vercel](https://vercel.com).
2. Connect your GitHub repository or upload your project folder.
3. Ensure your project structure is as follows:
   - `index.tsx`
   - `App.tsx`
   - `index.css`
   - `App.css`
4. Vercel detects `create-react-app` automatically and uses `vercel.json`.
5. Deploy and note the temporary URL.
6. Add your custom domain `vitalmedhealth.com` in Vercel settings.
7. Update DNS at your domain registrar:
   - A Record: `@` → `76.76.21.21`
   - CNAME: `www` → `cname.vercel-dns.com`
8. Wait for DNS propagation. Your site will be live at `https://www.vitalmedhealth.com`.

## Environment Variables
| Variable | Value |
|-----------|-------|
| REACT_APP_COMPANY_NAME | VitalMedHealth |
| REACT_APP_CONTACT_EMAIL | hellovitalmed@gmail.com |
| REACT_APP_CONTACT_PHONE | 530-329-0570 |

## Support
For issues, contact Vercel support or email **hellovitalmed@gmail.com**.
