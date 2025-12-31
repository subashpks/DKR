
import React from 'react';
import { VerticalType, User } from '../types';

interface SidebarProps {
  activeVertical: VerticalType | 'Dashboard';
  setActiveVertical: (v: VerticalType | 'Dashboard') => void;
  adminUser: User;
}

const Sidebar: React.FC<SidebarProps> = ({ activeVertical, setActiveVertical, adminUser }) => {
  const items = [
    { id: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'Research', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
    { id: 'Academic', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { id: 'Event', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { id: 'Admin', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
    { id: 'Users', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
  ];

  return (
    <div className="w-24 lg:w-72 bg-white border-r border-slate-200 flex flex-col h-screen transition-all duration-300">
      <div className="p-8 flex items-center gap-4">
        <div className="w-12 h-12 bg-[#0057e1] rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-blue-200">D</div>
        <div className="hidden lg:block">
          <span className="block font-black text-slate-800 text-base tracking-tighter uppercase leading-none">Dr. DKR Portal</span>
          <span className="text-xs text-slate-400 font-bold tracking-widest uppercase">Admin Panel</span>
        </div>
      </div>
      
      <nav className="flex-1 px-5 py-6 space-y-3 overflow-y-auto custom-scrollbar">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveVertical(item.id as any)}
            className={`w-full flex items-center gap-5 px-4 py-4 rounded-2xl transition-all ${
              activeVertical === item.id 
                ? 'bg-[#0057e1] text-white shadow-xl shadow-blue-100' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <svg className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
            </svg>
            <span className="hidden lg:block font-bold text-base">{item.id === 'Users' ? 'User Directory' : item.id}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-100">
        <button 
          onClick={() => setActiveVertical('Admin')}
          className={`w-full flex items-center gap-4 p-3 rounded-[1.5rem] transition-all hover:bg-slate-50 ${activeVertical === 'Admin' ? 'ring-2 ring-blue-100 bg-blue-50/50' : 'bg-slate-50'}`}
        >
          <img src={adminUser.avatar} className="w-12 h-12 rounded-full border-2 border-white shadow-md shrink-0" alt="Admin Avatar" />
          <div className="hidden lg:block text-left overflow-hidden">
            <p className="text-base font-bold text-slate-800 truncate">{adminUser.name}</p>
            <p className="text-xs font-bold text-blue-600 uppercase">Self Profile</p>
          </div>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
