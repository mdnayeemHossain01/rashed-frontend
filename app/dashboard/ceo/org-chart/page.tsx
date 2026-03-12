'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import OrgNode from '@/app/components/OrgNode'; // Import our new component

export default function OrgChartPage() {
  const [treeData, setTreeData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8080/api/org-chart')
      .then(res => res.json())
      .then(data => {
        setTreeData(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col min-h-screen fixed h-full z-20">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold">Rashed Org</h1>
          <p className="text-xs text-slate-400 mt-1 uppercase">Executive Portal</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard/ceo" className="block text-slate-400 px-4 py-2 hover:bg-slate-800 rounded transition">Overview</Link>
          <Link href="/dashboard/ceo/departments" className="block text-slate-400 px-4 py-2 hover:bg-slate-800 rounded transition">Departments</Link>
          <Link href="/dashboard/ceo/employees" className="block text-slate-400 px-4 py-2 hover:bg-slate-800 rounded transition">Employees</Link>
          <div className="bg-blue-600 px-4 py-2 rounded-md font-bold text-white cursor-default">Org Chart</div>
        </nav>
      </aside>

      {/* Main Canvas */}
      <main className="flex-1 ml-64 p-0 overflow-auto bg-slate-100 relative">
        {/* Background Grid Pattern for "Blueprint" feel */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>

        <div className="p-10 min-w-max min-h-screen flex flex-col items-center">
            <header className="mb-12 text-center">
                <h2 className="text-3xl font-bold text-slate-800">Corporate Hierarchy</h2>
                <p className="text-slate-500 mt-2">Visualizing the chain of command.</p>
            </header>

            {loading ? (
                <div className="text-slate-400 animate-pulse">Loading Structure...</div>
            ) : (
                <div className="flex justify-center">
                    {treeData.map((rootNode: any) => (
                        <OrgNode key={rootNode.id} node={rootNode} />
                    ))}
                </div>
            )}
        </div>
      </main>
    </div>
  );
}