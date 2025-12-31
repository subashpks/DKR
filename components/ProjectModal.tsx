
import React, { useState, useEffect } from 'react';
import { User } from '../types';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: User[];
  title: string;
  onSubmit: (data: { title: string; description: string; memberIds: string[]; eventDate?: string }) => void;
  type: 'Research' | 'Event';
  initialData?: { title: string; description: string; memberIds: string[]; eventDate?: string };
}

const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, users, title, onSubmit, type, initialData }) => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    memberIds: [] as string[],
    eventDate: ''
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title,
        description: initialData.description,
        memberIds: initialData.memberIds,
        eventDate: initialData.eventDate || ''
      });
    } else {
      setForm({
        title: '',
        description: '',
        memberIds: [],
        eventDate: new Date(Date.now() + 604800000).toISOString().split('T')[0]
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const toggleMember = (id: string) => {
    setForm(prev => ({
      ...prev,
      memberIds: prev.memberIds.includes(id) 
        ? prev.memberIds.filter(mid => mid !== id)
        : [...prev.memberIds, id]
    }));
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[110] flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between">
          <h3 className="text-2xl font-black text-slate-800 tracking-tight">{title}</h3>
          <button onClick={onClose} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        
        <form className="p-8 space-y-6" onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}>
          <div className="space-y-4">
            <div className={type === 'Event' ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : ''}>
              <div className="flex-1">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                  {type === 'Research' ? 'Project Title' : 'Event Name'}
                </label>
                <input 
                  required
                  type="text"
                  value={form.title}
                  onChange={e => setForm({...form, title: e.target.value})}
                  className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-xl font-bold focus:ring-4 focus:ring-blue-500/10 outline-none"
                  placeholder={`Enter ${type.toLowerCase()} name...`}
                />
              </div>
              {type === 'Event' && (
                <div className="w-full">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Event Date</label>
                  <input 
                    required
                    type="date"
                    value={form.eventDate}
                    onChange={e => setForm({...form, eventDate: e.target.value})}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-xl font-bold focus:ring-4 focus:ring-blue-500/10 outline-none"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Description</label>
              <textarea 
                rows={2}
                value={form.description}
                onChange={e => setForm({...form, description: e.target.value})}
                className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-xl font-bold focus:ring-4 focus:ring-blue-500/10 outline-none"
                placeholder="Core mission statement or summary..."
              />
            </div>
            
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Resource Team (Multi-select)</label>
              <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto custom-scrollbar bg-slate-50 p-4 rounded-xl border border-slate-100">
                {users.map(user => (
                  <label key={user.id} className="flex items-center gap-3 p-2 hover:bg-white rounded-lg cursor-pointer transition-colors border border-transparent hover:border-slate-100">
                    <input 
                      type="checkbox" 
                      checked={form.memberIds.includes(user.id)}
                      onChange={() => toggleMember(user.id)}
                      className="w-5 h-5 rounded border-slate-300 text-[#0057e1] focus:ring-[#0057e1]"
                    />
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} className="w-8 h-8 rounded-full border border-slate-200" alt="avatar" />
                      <div className="leading-none">
                        <p className="text-sm font-bold text-slate-700">{user.name}</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{user.role}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button type="button" onClick={onClose} className="px-6 py-3 bg-slate-100 text-slate-500 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors">Cancel</button>
            <button type="submit" className="flex-1 bg-[#0057e1] text-white py-3 rounded-xl font-black text-base shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all">
              {initialData ? 'Update Workspace' : 'Create Workspace'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectModal;
