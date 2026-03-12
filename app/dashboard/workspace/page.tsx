'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ChatWidget from '@/app/components/ChatWidget';
import Sidebar from '@/app/components/Sidebar'; // <-- Added so they get the sidebar!

export default function EmployeeWorkspace() {
  const router = useRouter();
  
  const [user, setUser] = useState<any>(null);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Get User from Browser Memory
    const storedUser = localStorage.getItem('user');
    
    if (!storedUser) {
      router.push('/login'); 
      return;
    }

    const userData = JSON.parse(storedUser);
    setUser(userData);

    // 2. Fetch Data from Backend
    console.log(`Fetching data for User ID: ${userData.id}...`);

    fetch(`http://localhost:8080/api/employees/${userData.id}`)
      .then(res => {
          if (res.status === 404 || res.status === 500) {
              throw new Error("User ID mismatch");
          }
          return res.json();
      })
      .then(setData)
      .catch((err) => {
          console.error("❌ CRTICAL ERROR:", err);
          alert("Your session has expired (Database Updated). Please log in again.");
          localStorage.removeItem('user');
          router.push('/login');
      })
      .finally(() => {
          setLoading(false);
      });

  }, [router]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-slate-500 font-bold">Loading Workspace...</div>;
  
  if (!data) return <div className="p-10 text-red-500">Error: User data not found. Try signing out.</div>;

  const salary_history = data.salary_history || [];
  const reviews = data.reviews || [];
  const tasks = data.tasks || [];
  const profile = data.profile || { department_name: 'General' };

  const currentSalary = salary_history.length > 0 ? salary_history[0].amount : 0;
  const lastReview = reviews.length > 0 ? reviews[0] : { score: 'N/A', comments: 'No reviews yet.' };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      {/* 1. Ensure the Sidebar is rendered on the left */}
      <Sidebar active="workspace" />

      {/* 2. Main Content Area */}
      <main className="flex-1 ml-64 flex flex-col">
          
          {/* Top Header */}
          <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shadow-sm sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">R</div>
              <h1 className="font-bold text-slate-700">Rashed Org <span className="text-slate-400 font-normal">| Workspace</span></h1>
            </div>
            <div className="flex items-center gap-4">
               <div className="text-right hidden md:block">
                 <p className="text-sm font-bold text-slate-800">{user?.full_name}</p>
                 <p className="text-xs text-slate-500 uppercase">{user?.job_title}</p>
               </div>
            </div>
          </header>

          {/* Body Content */}
          <div className="p-8 max-w-6xl mx-auto w-full">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-slate-800">👋 Welcome, {user?.full_name?.split(' ')[0]}</h2>
                <p className="text-slate-500">Department: <span className="font-bold text-blue-600">{profile.department_name}</span></p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Tasks */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="p-4 border-b border-slate-100 font-bold text-slate-700">✅ My Assigned Tasks</div>
                        {tasks.length === 0 ? (
                            <div className="p-8 text-center text-slate-400 italic">No active tasks.</div>
                        ) : (
                            tasks.map((t: any) => (
                                <div key={t.id} className="p-4 border-b border-slate-100 flex justify-between items-center">
                                    <div><p className="font-bold text-slate-700">{t.title}</p><p className="text-xs text-slate-400">Due: {new Date(t.due_date).toLocaleDateString()}</p></div>
                                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-bold">{t.status}</span>
                                </div>
                            ))
                        )}
                    </div>
                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="text-xs font-bold text-slate-400 uppercase">Compensation</h3>
                            <div className="text-3xl font-bold text-slate-800">${currentSalary.toLocaleString()}</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                             <h3 className="text-xs font-bold text-slate-400 uppercase">Performance</h3>
                             <div className="text-3xl font-bold text-slate-800">{lastReview.score}/5</div>
                        </div>
                    </div>
                </div>

                {/* Chat */}
                <div className="lg:col-span-1">
                   <ChatWidget departmentId={user?.department_id} userId={user?.id} userName={user?.full_name} />
                </div>
            </div>
          </div>
      </main>
    </div>
  );
}