'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/app/components/Sidebar';

export default function EmployeesPage() {
  const router = useRouter();

  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]); 
  
  // Modal State
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [inviteData, setInviteData] = useState({ department_id: '', role: '', manager_id: '' });
  const [generatedLink, setGeneratedLink] = useState(''); 

  // 1. Fetch Employees & Departments 
  useEffect(() => {
    fetch('http://localhost:8080/api/employees').then(res => res.json()).then(setEmployees);
    fetch('http://localhost:8080/api/departments').then(res => res.json()).then(setDepartments);
  }, []);

  // 2. Handle Generate Link
  const handleGenerate = async (e: any) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8080/api/invites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inviteData),
      });
      const data = await res.json();
      setGeneratedLink(data.link); 
    } catch (err) {
      alert("Failed to generate link");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      <Sidebar active="employees" />

      <main className="flex-1 ml-64 p-10">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Employees</h2>
            <p className="text-slate-500 mt-1">Directory of all registered staff.</p>
          </div>
          <button 
            onClick={() => setIsInviteOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 shadow-sm transition"
          >
            + Hire Employee
          </button>
        </header>

        {/* Employee Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Name</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Role</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Department</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Email</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp: any) => (
                <tr 
                    key={emp.id} 
                    onClick={() => router.push(`/dashboard/ceo/employees/${emp.id}`)}
                    className="border-b border-slate-100 hover:bg-blue-50 cursor-pointer transition"
                >
                  <td className="p-4">
                    <div className="font-bold text-slate-800">{emp.full_name}</div>
                    <div className="text-xs text-slate-400">{emp.job_title || 'No Title'}</div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                      emp.role === 'CEO' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {emp.role}
                    </span>
                  </td>
                  <td className="p-4 text-slate-600 font-medium">
                     {emp.department_name ? (
                      <span>{emp.department_name} <span className="text-slate-400 text-xs">({emp.department_code})</span></span>
                    ) : <span className="text-slate-300 italic">Unassigned</span>}
                  </td>
                  <td className="p-4 text-slate-500 text-sm font-mono">{emp.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* === INVITE MODAL === */}
      {isInviteOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">Generate Invite Link</h2>
            
            {!generatedLink ? (
              <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700">Role Title</label>
                  <input type="text" className="w-full p-2 border rounded mt-1" placeholder="e.g. Senior Lawyer"
                    onChange={e => setInviteData({...inviteData, role: e.target.value})} required />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700">Department</label>
                  <select className="w-full p-2 border rounded mt-1"
                    onChange={e => setInviteData({...inviteData, department_id: e.target.value})} required>
                    <option value="">Select Department...</option>
                    {departments.map((d:any) => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>

                <div className="flex justify-end space-x-3 mt-6">
                  <button type="button" onClick={() => setIsInviteOpen(false)} className="px-4 py-2 text-gray-600 font-bold">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold">Generate Link</button>
                </div>
              </form>
            ) : (
              <div className="text-center">
                <div className="bg-green-100 text-green-800 p-4 rounded mb-4 break-all font-mono text-sm border border-green-200">
                  {generatedLink}
                </div>
                <p className="text-sm text-slate-500 mb-6">Copy this link and send it to your new employee.</p>
                <button onClick={() => { setIsInviteOpen(false); setGeneratedLink(''); }} className="w-full py-2 bg-slate-900 text-white rounded font-bold">
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}