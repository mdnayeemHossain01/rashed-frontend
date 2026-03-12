'use client';

import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

function JoinForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token'); // Get the magic key from URL
  const router = useRouter();

  const [formData, setFormData] = useState({ full_name: '', password: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('http://localhost:8080/api/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, token }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to join');

      setStatus('success');
      setTimeout(() => router.push('/login'), 2000); // Redirect to login after 2s

    } catch (err: any) {
      alert(err.message);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50">
        <div className="text-center p-8 bg-white rounded-xl shadow-xl">
          <h1 className="text-2xl font-bold text-green-600 mb-2">🎉 Welcome to Rashed Org!</h1>
          <p className="text-slate-600">Account created successfully.</p>
          <p className="text-sm text-slate-400 mt-4">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md border-t-4 border-blue-600">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Accept Invitation</h1>
        <p className="text-slate-500 mb-6 text-sm">Set up your employee profile to join the team.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700">Full Name</label>
            <input 
              type="text" required
              className="w-full p-3 border rounded-lg bg-slate-50"
              placeholder="e.g. Alice Wonderland"
              value={formData.full_name}
              onChange={e => setFormData({...formData, full_name: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700">Set Password</label>
            <input 
              type="password" required
              className="w-full p-3 border rounded-lg bg-slate-50"
              placeholder="••••••••"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button 
            type="submit" 
            disabled={status === 'loading'}
            className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 shadow-lg transition transform hover:-translate-y-0.5"
          >
            {status === 'loading' ? 'Setting up...' : 'Complete Setup'}
          </button>
        </form>
      </div>
    </div>
  );
}

// Wrapper needed for Next.js when using searchParams
export default function JoinPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <JoinForm />
    </Suspense>
  );
}