'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Sidebar({ active }: { active: string }) {
  const [role, setRole] = useState('Employee');

  useEffect(() => {
    // Check if user is CEO or Employee
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setRole(user.role || 'Employee');
  }, []);

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-full z-20 shadow-xl">
      <div className="p-6 border-b border-slate-800">
        <h2 className="text-xl font-bold tracking-tight text-blue-400">Rashed Org</h2>
        <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">
            {role === 'CEO' ? 'Command Center' : 'Employee Portal'}
        </p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {/* SHARED LINK */}
        <Link href="/dashboard/workspace" className={`block px-4 py-3 rounded-lg font-bold transition ${active === 'workspace' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
            <span>💻</span> My Workspace
        </Link>

        {/* CEO LINKS - This section was missing or hidden */}
        {role === 'CEO' && (
            <>
                <div className="mt-6 mb-2 px-4 text-xs font-bold text-slate-600 uppercase tracking-widest">Executive</div>
                
                <Link href="/dashboard/ceo" className={`block px-4 py-2 rounded-lg font-bold transition ${active === 'overview' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
                    📊 Overview
                </Link>
                <Link href="/dashboard/ceo/departments" className={`block px-4 py-2 rounded-lg font-bold transition ${active === 'departments' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
                    🏢 Departments
                </Link>
                <Link href="/dashboard/ceo/employees" className={`block px-4 py-2 rounded-lg font-bold transition ${active === 'employees' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
                    👥 Employees
                </Link>
                <Link href="/dashboard/ceo/org-chart" className={`block px-4 py-2 rounded-lg font-bold transition ${active === 'org-chart' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
                    🌳 Org Chart
                </Link>
            </>
        )}
      </nav>

      <div className="p-4 border-t border-slate-800">
         <button onClick={() => { localStorage.clear(); window.location.href = '/login'; }} className="w-full text-center text-xs font-bold text-red-400 hover:text-red-300 py-2">
            Sign Out
         </button>
      </div>
    </aside>
  );
}