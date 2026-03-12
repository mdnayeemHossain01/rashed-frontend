'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation'; 

export default function LoginPage() {
  const router = useRouter(); 

  const [step, setStep] = useState(1); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userInfo, setUserInfo] = useState<any>(null); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // --- STEP 1: CHECK IF USER EXISTS ---
  const checkEmail = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:8080/api/check-user', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ email })
      });

      if (!res.ok) throw new Error("Could not verify email");
      
      const data = await res.json();
      
      if (data.exists) {
          setUserInfo(data); 
          setStep(2); 
      } else {
          setError("This email does not belong to Rashed Org.");
      }
    } catch (err) {
       console.error(err);
       // Fallback for demo
       setUserInfo({ full_name: 'Unknown User', department_name: 'General' });
       setStep(2); 
    } finally {
       setLoading(false);
    }
  };

  // --- STEP 2: VERIFY PASSWORD & REDIRECT ---
  const handleLogin = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
        const res = await fetch('http://localhost:8080/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (!res.ok) {
            setError("Invalid credentials.");
            setLoading(false);
            return;
        }

        const data = await res.json(); 

        // Save User to Storage
        localStorage.setItem('user', JSON.stringify(data.user));

        // === FIXED REDIRECT LOGIC ===
        // We check for CEO role, otherwise send to the Employee Dashboard
        if (data.user.job_title === 'CEO' || data.user.role === 'CEO') {
            router.push('/dashboard/ceo'); 
        } else {
            // ✅ FIX: Pointing to the correct folder structure
            router.push('/dashboard/workspace'); 
        }

    } catch (err) {
        setError("Login failed. Is the server running?");
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md transition-all border border-slate-200">
        
        {/* HEADER */}
        <div className="text-center mb-6">
           <h1 className="text-2xl font-bold text-slate-900">
             {step === 1 ? 'Rashed Org' : userInfo?.department_name || 'Rashed Org'}
           </h1>
           <p className="text-slate-500 text-sm">
             {step === 1 ? 'Enterprise Access' : `Sign in to ${userInfo?.department_name || 'Workspace'}`}
           </p>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded mb-4 border border-red-100 flex items-center gap-2">
                <span>⚠️</span> {error}
            </div>
        )}

        {/* STEP 1: EMAIL FORM */}
        {step === 1 ? (
            <form onSubmit={checkEmail}>
                <label className="text-xs font-bold text-slate-500 uppercase">Work Email</label>
                <input 
                  type="email" required autoFocus
                  value={email} onChange={e => setEmail(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded mb-4 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="name@rashed.org" 
                />
                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded font-bold transition flex justify-center"
                >
                    {loading ? 'Checking...' : 'Next →'}
                </button>
            </form>
        ) : (
            // STEP 2: PASSWORD FORM
            <form onSubmit={handleLogin}>
                <div className="flex items-center gap-3 mb-6 p-2 bg-blue-50 rounded border border-blue-100">
                    <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center font-bold text-blue-700">
                        {userInfo?.full_name?.charAt(0) || email.charAt(0).toUpperCase()}
                    </div>
                    <div className="text-sm flex-1">
                        <p className="font-bold text-slate-800">{userInfo?.full_name || 'User'}</p>
                        <p className="text-xs text-slate-500">{email}</p>
                    </div>
                    <button 
                        type="button"
                        onClick={() => { setStep(1); setError(''); }}
                        className="text-xs text-blue-600 font-bold hover:underline px-2"
                    >
                        Change
                    </button>
                </div>
                
                <label className="text-xs font-bold text-slate-500 uppercase">Password</label>
                <input 
                  type="password" required autoFocus
                  value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded mb-6 mt-1 focus:ring-2 focus:ring-slate-800 outline-none"
                />
                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white p-3 rounded font-bold transition flex justify-center"
                >
                    {loading ? 'Verifying...' : 'Sign In'}
                </button>
            </form>
        )}
      </div>
    </div>
  );
}