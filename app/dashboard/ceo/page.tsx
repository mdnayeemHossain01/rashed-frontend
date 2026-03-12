import { cookies } from 'next/headers';
import Sidebar from '@/app/components/Sidebar';

async function getStats() {
  try {
    const res = await fetch('http://localhost:8080/api/dashboard/stats', { cache: 'no-store' });
    if (!res.ok) return null;
    return res.json();
  } catch (err) {
    return null;
  }
}

export default async function CEODashboard() {
  const data = await getStats();
  const stats = data?.stats || { total_employees: 0, total_departments: 0, system_status: 'Offline' };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      {/* 1. Navigation */}
      <Sidebar active="overview" />

      {/* 2. Main Content */}
      <main className="flex-1 ml-64 p-10">
        
        {/* HEADER: Company Identity */}
        <header className="mb-10 border-b border-slate-200 pb-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Rashed Org</h1>
              <p className="text-lg text-slate-500 mt-2 italic">"Innovating for a Better Tomorrow"</p>
            </div>
            <div className="text-right">
              <div className="inline-block bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-1">
                Annual Goal
              </div>
              <p className="text-2xl font-bold text-slate-700">$5.2M / $10M</p>
              <div className="w-32 h-2 bg-slate-200 rounded-full mt-2 ml-auto overflow-hidden">
                <div className="h-full bg-blue-600 w-[52%]"></div>
              </div>
            </div>
          </div>
        </header>

        {/* SECTION 1: Strategic Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          
          {/* Card A: Our Mission */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Our Mission</h3>
              <p className="text-xl font-medium leading-relaxed">
                To empower communities through technology and sustainable development.
              </p>
            </div>
            <div className="absolute -bottom-4 -right-4 text-9xl text-white opacity-5">🎯</div>
          </div>

          {/* Card B: Donation & Impact */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Charity Fund</h3>
              <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold">Active</span>
            </div>
            <p className="text-3xl font-bold text-slate-800">$142,000</p>
            <p className="text-sm text-slate-500 mt-1">Donated this fiscal year</p>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Education</span>
                <span className="font-bold text-slate-700">40%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-[40%]"></div>
              </div>
            </div>
          </div>

          {/* Card C: Quick Stats */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Live Operations</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-blue-50 rounded-xl text-center">
                  <p className="text-2xl font-bold text-blue-600">{stats.total_employees}</p>
                  <p className="text-xs text-slate-500 font-bold uppercase">Staff</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-xl text-center">
                  <p className="text-2xl font-bold text-purple-600">{stats.total_departments}</p>
                  <p className="text-xs text-slate-500 font-bold uppercase">Depts</p>
                </div>
              </div>
          </div>
        </div>

        {/* SECTION 2: Recent Activities */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Executive Notices</h3>
          <div className="space-y-4">
            <div className="flex items-center p-4 bg-slate-50 rounded-lg border border-slate-100">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-4">📢</div>
              <div>
                <p className="text-sm font-bold text-slate-800">Q1 Board Meeting Scheduled</p>
                <p className="text-xs text-slate-500">Discussion on UK Expansion Plans.</p>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}