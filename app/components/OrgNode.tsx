'use client';

export default function OrgNode({ node }: { node: any }) {
  const isCEO = node.role === 'CEO';
  const isVP = node.role === 'VP';

  return (
    <div className="flex flex-col items-center">
      {/* 1. The Employee Card */}
      <div className={`
        relative z-10 flex flex-col items-center p-4 rounded-xl shadow-md border-2 w-64 transition-all hover:-translate-y-1 hover:shadow-xl
        ${isCEO ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-200 text-slate-800'}
        ${isVP ? 'border-blue-500' : ''}
      `}>
        {/* Avatar / Initial */}
        <div className={`
          w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-2 shadow-inner
          ${isCEO ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-500'}
        `}>
          {node.full_name.charAt(0)}
        </div>
        
        {/* Name & Title */}
        <h3 className="font-bold text-lg">{node.full_name}</h3>
        <p className={`text-sm ${isCEO ? 'text-slate-400' : 'text-blue-600 font-medium'}`}>
          {node.job_title}
        </p>
        
        {/* Department Badge */}
        {node.department_code && (
          <span className="mt-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide bg-slate-100 text-slate-500 border border-slate-200">
            {node.department_code}
          </span>
        )}
      </div>

      {/* 2. The Children (Recursion) */}
      {node.children && node.children.length > 0 && (
        <div className="flex flex-col items-center">
          {/* Vertical Line Down from Parent */}
          <div className="w-px h-8 bg-slate-300"></div>

          {/* Container for Children */}
          <div className="flex space-x-8 relative">
            {/* Horizontal Connector Line (Only if more than 1 child) */}
            {node.children.length > 1 && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[calc(100%-16rem)] h-px bg-slate-300"></div>
            )}
            
            {/* Draw Each Child */}
            {node.children.map((child: any, index: number) => (
              <div key={child.id} className="flex flex-col items-center relative">
                 {/* Vertical Line Up to Connector */}
                 {node.children.length > 1 && (
                    <div className={`absolute -top-4 w-[50%] h-px border-t border-slate-300 
                        ${index === 0 ? 'left-1/2 w-[50%]' : ''} 
                        ${index === node.children.length - 1 ? 'right-1/2 w-[50%]' : ''} 
                        ${(index > 0 && index < node.children.length - 1) ? 'w-full' : 'hidden'}
                    `}></div>
                 )}
                 {/* Simple Vertical connector for everyone */}
                 <div className="w-px h-4 bg-slate-300"></div>
                 
                 {/* RECURSION: The component renders itself! */}
                 <OrgNode node={child} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}