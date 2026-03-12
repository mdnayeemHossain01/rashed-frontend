'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation'; // <--- FIX 1: Import the stable hook
import Sidebar from '@/app/components/Sidebar';

export default function EmployeeProfile() {
  // <--- FIX 2: Use the hook instead of props
  const params = useParams();
  const id = params?.id; 

  const [data, setData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview'); 

  useEffect(() => {
    if (!id) return; // Wait for ID to exist

    fetch(`http://localhost:8080/api/employees/${id}`)
      .then(res => res.json())
      .then(setData)
      .catch(console.error);
  }, [id]);

  if (!data) return <div className="p-10 text-slate-500">Loading Enterprise Data...</div>;
  
  const { profile, salary_history, reviews, tasks } = data;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      <Sidebar active="employees" />

      <main className="flex-1 ml-64 p-10">
        {/* HEADER: The ID Card */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8 flex items-center gap-8">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-3xl text-white font-bold shadow-lg">
                {profile.full_name.charAt(0)}
            </div>
            <div className="flex-1">
                <h1 className="text-3xl font-bold text-slate-900">{profile.full_name}</h1>
                <p className="text-slate-500 text-lg">{profile.job_title} • <span className="text-blue-600 font-bold">{profile.department_name}</span></p>
                <div className="flex gap-3 mt-4">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wide">● Active</span>
                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wide">Role: {profile.role}</span>
                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wide">Joined: {new Date(profile.joined_at).toLocaleDateString()}</span>
                </div>
            </div>
            <div className="text-right">
                <p className="text-xs text-slate-400 uppercase font-bold">Employee ID</p>
                <p className="text-2xl font-mono text-slate-700">#{profile.id.toString().padStart(4, '0')}</p>
            </div>
        </div>

        {/* NAVIGATION TABS */}
        <div className="border-b border-slate-200 mb-8 flex space-x-8">
            {['overview', 'financials', 'performance'].map((tab) => (
                <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 text-sm font-bold uppercase tracking-wider transition ${
                        activeTab === tab ? 'border-b-4 border-blue-600 text-blue-600' : 'text-slate-400 hover:text-slate-600'
                    }`}
                >
                    {tab}
                </button>
            ))}
        </div>

        {/* === TAB 1: OVERVIEW (Work & Tasks) === */}
        {activeTab === 'overview' && (
            <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <span>📂</span> Active Assignments
                    </h3>
                    {tasks.length === 0 ? <p className="text-slate-400 italic">No active tasks assigned.</p> : (
                        <div className="space-y-3">
                            {tasks.map((t: any) => (
                                <div key={t.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-lg border border-slate-100 hover:border-blue-200 transition">
                                    <div>
                                        <span className="block font-bold text-slate-700">{t.title}</span>
                                        <span className="text-xs text-slate-400">Due: {new Date(t.due_date).toLocaleDateString()}</span>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                                        t.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                                    }`}>
                                        {t.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                
                {/* Contact Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
                    <h3 className="font-bold text-slate-800 mb-4">Contact Details</h3>
                    <div className="space-y-4 text-sm">
                        <div>
                            <p className="text-xs text-slate-400 uppercase font-bold">Email Address</p>
                            <p className="font-mono text-slate-700">{profile.email}</p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 uppercase font-bold">Office Location</p>
                            <p className="text-slate-700">HQ - Floor 4</p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 uppercase font-bold">Manager</p>
                            <p className="text-blue-600 font-bold cursor-pointer">View Manager Profile →</p>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* === TAB 2: FINANCIALS (Salary History) === */}
        {activeTab === 'financials' && (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-end mb-6">
                    <h3 className="font-bold text-slate-800 text-xl">Compensation History</h3>
                    <button className="text-sm bg-slate-900 text-white px-4 py-2 rounded font-bold hover:bg-slate-700">
                        + Update Salary
                    </button>
                </div>
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b-2 border-slate-100 text-xs text-slate-400 uppercase tracking-wider">
                            <th className="pb-4">Effective Date</th>
                            <th className="pb-4">Event Type</th>
                            <th className="pb-4">Annual Salary</th>
                            <th className="pb-4 text-right">Change</th>
                        </tr>
                    </thead>
                    <tbody>
                        {salary_history.map((s: any, i: number) => (
                            <tr key={s.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition">
                                <td className="py-4 text-sm font-mono text-slate-500">{new Date(s.effective_date).toLocaleDateString()}</td>
                                <td className="py-4 text-sm font-bold text-slate-700">{s.reason}</td>
                                <td className="py-4 text-sm font-mono font-bold text-green-600">${s.amount.toLocaleString()}</td>
                                <td className="py-4 text-right">
                                    {i < salary_history.length - 1 ? (
                                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">
                                            + {Math.round(((s.amount - salary_history[i+1].amount) / salary_history[i+1].amount) * 100)}%
                                        </span>
                                    ) : <span className="text-xs text-slate-300">—</span>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}

        {/* === TAB 3: PERFORMANCE (Reviews) === */}
        {activeTab === 'performance' && (
            <div className="grid grid-cols-1 gap-6">
                {reviews.map((r: any) => (
                    <div key={r.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex gap-6">
                        <div className="text-center min-w-[100px]">
                            <div className={`text-3xl font-bold mb-1 ${r.score >= 4 ? 'text-green-600' : 'text-yellow-500'}`}>
                                {r.score}<span className="text-sm text-slate-300">/5</span>
                            </div>
                            <p className="text-xs text-slate-400 uppercase font-bold">Overall Score</p>
                        </div>
                        <div className="flex-1 border-l border-slate-100 pl-6">
                            <div className="flex justify-between mb-2">
                                <h4 className="font-bold text-slate-800">Annual Performance Review</h4>
                                <span className="text-xs font-bold text-slate-400">{new Date(r.review_date).toLocaleDateString()}</span>
                            </div>
                            <p className="text-slate-600 italic leading-relaxed">"{r.comments}"</p>
                            <div className="mt-4 flex gap-2">
                                <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded font-bold">Leadership: Excellent</span>
                                <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded font-bold">Technical: Strong</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </main>
    </div>
  );
}