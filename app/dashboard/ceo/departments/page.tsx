'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/app/components/Sidebar'; 

export default function DepartmentsPage() {
  const router = useRouter();
  const [departments, setDepartments] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({ name: '', code: '', budget: '' });

  // 1. Fetch Data on Load
  useEffect(() => {
    fetch('http://localhost:8080/api/departments')
      .then(res => res.json())
      .then(data => setDepartments(data))
      .catch(err => console.error("Failed to load", err));
  }, []);

  // 2. Handle Submit
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('http://localhost:8080/api/departments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed to create');

      // Success!
      setIsModalOpen(false); // Close Modal
      setFormData({ name: '', code: '', budget: '' }); // Reset Form
      window.location.reload(); // Refresh Page to see new item
      
    } catch (err) {
      alert("Error creating department. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      
      <Sidebar active="departments" />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Departments</h2>
            <p className="text-slate-500 mt-1">Manage organizational structure and budgets.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 shadow-sm transition"
          >
            + Add New
          </button>
        </header>

        {/* The List */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Code</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Name</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Budget</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept: any) => (
                <tr 
                    key={dept.id} 
                    // === CLICK ACTION to visit Room ===
                    onClick={() => router.push(`/dashboard/ceo/departments/${dept.id}`)}
                    className="border-b border-slate-100 hover:bg-blue-50 cursor-pointer transition"
                >
                  <td className="p-4 font-mono text-slate-500 text-sm">{dept.code}</td>
                  <td className="p-4 font-bold text-slate-800">{dept.name}</td>
                  <td className="p-4 text-green-600 font-bold">${parseInt(dept.budget).toLocaleString()}</td>
                  <td className="p-4">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold uppercase">
                      {dept.status || 'Active'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* === THE MODAL (Pop-up Form) === */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">Add New Department</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700">Department Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full p-2 border rounded mt-1"
                  placeholder="e.g. Legal Team"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700">Code</label>
                  <input 
                    type="text" 
                    required
                    maxLength={4}
                    className="w-full p-2 border rounded mt-1 uppercase"
                    placeholder="LGL"
                    value={formData.code}
                    onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700">Budget ($)</label>
                  <input 
                    type="number" 
                    className="w-full p-2 border rounded mt-1"
                    placeholder="0"
                    value={formData.budget}
                    onChange={e => setFormData({...formData, budget: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-bold"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700"
                >
                  {loading ? 'Saving...' : 'Create Department'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}