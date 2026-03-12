'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardTrafficCop() {
  const router = useRouter();

  useEffect(() => {
    // 1. Check who is logged in
    const storedUser = localStorage.getItem('user');
    
    // 2. If nobody is logged in, kick them to the login screen
    if (!storedUser) {
      router.push('/login');
      return;
    }

    const user = JSON.parse(storedUser);

    // 3. The Traffic Cop Logic: Send them to their specific dashboard
    if (user.role === 'CEO') {
      router.push('/dashboard/ceo');
    } else {
      router.push('/dashboard/workspace');
    }
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-4">
          {/* A smooth loading spinner while it routes them */}
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="text-slate-500 font-bold tracking-wide">Authenticating Secure Connection...</p>
      </div>
    </div>
  );
}