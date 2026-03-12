'use client';

import { useState, useEffect, useRef } from 'react';

export default function ChatWidget({ departmentId, userId, userName }: any) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [file, setFile] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // DEBUG: Check who is trying to chat
  useEffect(() => {
    console.log(`💬 ChatWidget Init: Dept=${departmentId}, User=${userId}, Name=${userName}`);
  }, [departmentId, userId, userName]);

  // 1. Load Chat History
  const fetchChat = async () => {
    if (!departmentId) return;
    try {
        const res = await fetch(`http://localhost:8080/api/chat/${departmentId}`);
        const data = await res.json();
        setMessages(data);
        setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (err) {
        console.error("Failed to load chat:", err);
    }
  };

  useEffect(() => {
    fetchChat();
    const interval = setInterval(fetchChat, 5000); // Poll every 5s
    return () => clearInterval(interval);
  }, [departmentId]);

  // 2. Handle File
  const handleFileChange = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFile(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // 3. Send Message
  const sendMessage = async (e: any) => {
    e.preventDefault();
    if (!inputText.trim() && !file) return;

    if (!userId) {
        alert("Error: User ID missing. Please relogin.");
        return;
    }

    console.log("🚀 Sending Message as User:", userId);

    try {
        const res = await fetch('http://localhost:8080/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                department_id: departmentId, 
                user_id: userId, 
                message: inputText,
                attachment: file
            })
        });
        
        if (!res.ok) {
            const err = await res.json();
            console.error("Server Error:", err);
            alert("Failed to send: " + (err.error || "Unknown Error"));
        } else {
            setInputText("");
            setFile(null);
            fetchChat(); 
        }
    } catch (err) {
        console.error("Network Error:", err);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 h-[500px] flex flex-col">
        <div className="p-4 border-b border-slate-100 bg-slate-50 rounded-t-xl flex justify-between items-center">
            <h3 className="font-bold text-slate-800 flex items-center gap-2"><span>🔒</span> Secure Team Comms</h3>
            <span className="text-xs text-green-600 font-bold bg-green-100 px-2 py-1 rounded-full">● Live</span>
        </div>
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
            {messages.map((msg: any) => (
                <div key={msg.id} className={`flex flex-col ${msg.full_name === userName ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-xl text-sm shadow-sm ${msg.full_name === userName ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'}`}>
                        {msg.message}
                        {msg.attachment_url && <div className="mt-2 text-xs underline">📎 Attachment</div>}
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.full_name}</span>
                </div>
            ))}
            <div ref={bottomRef} />
        </div>
        <form onSubmit={sendMessage} className="p-3 border-t border-slate-100 bg-white rounded-b-xl flex gap-2">
            <input type="text" value={inputText} onChange={e => setInputText(e.target.value)} className="flex-1 p-2 border rounded-lg text-sm" placeholder="Type a message..." />
            <button type="submit" className="bg-blue-600 text-white px-4 rounded-lg font-bold text-sm">Send</button>
        </form>
    </div>
  );
}
