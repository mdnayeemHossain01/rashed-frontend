'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Sidebar from '@/app/components/Sidebar';
import ChatWidget from '@/app/components/ChatWidget';

export default function DepartmentView() {
  const params = useParams(); 
  const router = useRouter();
  const id = params?.id; 

  const [dept, setDept] = useState<any>(null);
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    // FIX: Using finally() allows the loading state to clear even if there is an error
    fetch(`http://localhost:8080/api/departments/${id}`)
      .then(res => {
          if (!res.ok) throw new Error("Dept not found");
          return res.json();
      })
      .then(data => {
         setDept(data.department || data);
         setStaff(data.staff || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false)); 
  }, [id]);

  if (loading) return <div className="ml-64 p-10 text-slate-500 font-bold">Loading Department Data...</div>;
  if (!dept) return <div className="ml-64 p-10 text-red-500 font-bold">Department Not Found (ID: {id})</div>;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      <Sidebar active="departments" />
      <main className="flex-1 ml-64 p-10">
        <header className="flex justify-between items-center mb-8">
            <div>
                <button onClick={() => router.back()} className="text-slate-400 text-sm mb-1 hover:text-slate-600">← Back to Dashboard</button>
                <h1 className="text-3xl font-bold text-slate-800">{dept.name} <span className="text-slate-400 font-normal">Overview</span></h1>
            </div>
            <div className="text-right">
                <p className="text-sm font-bold text-slate-600">Budget: ${parseInt(dept.budget).toLocaleString()}</p>
            </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT: TEAM ROSTER */}
            <div className="lg:col-span-2">
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2"><span>👥</span> Team Roster</h3>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Name</th>
                                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Role</th>
                                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {staff.length === 0 ? (
                                <tr><td colSpan={3} className="p-4 text-center text-slate-400">No employees found.</td></tr>
                            ) : (
                                staff.map((s: any) => (
                                    <tr key={s.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                                        <td className="p-4 font-bold text-slate-700">{s.full_name}</td>
                                        <td className="p-4"><span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold uppercase">{s.job_title || s.role}</span></td>
                                        <td className="p-4">
                                            <button onClick={() => router.push(`/dashboard/ceo/employees/${s.id}`)} className="text-blue-600 text-sm font-bold hover:underline">View Profile →</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* RIGHT: LIVE DEPT CHAT */}
            <div className="lg:col-span-1">
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2"><span>📡</span> Live Comms Intercept</h3>
                <ChatWidget departmentId={id} userId={999} userName="Rashed CEO" />
            </div>
        </div>
      </main>
    </div>
  );
}