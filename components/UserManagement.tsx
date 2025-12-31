
import React, { useState } from 'react';
import { User } from '../types';

interface UserManagementProps {
  users: User[];
  adminUser: User;
  onUpdateAdmin: (user: User) => void;
  onAddUser: (user: User) => void;
  onUpdateUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
  isSelfMode?: boolean;
}

const UserManagement: React.FC<UserManagementProps> = ({ 
  users, adminUser, onUpdateAdmin, onAddUser, onUpdateUser, onDeleteUser, isSelfMode = false 
}) => {
  const [showModal, setShowModal] = useState<User | 'new' | null>(null);

  const UserFormModal = ({ user, isNew }: { user?: User, isNew?: boolean }) => {
    const [formData, setFormData] = useState<Partial<User>>(user || {
      name: '',
      email: '',
      role: 'Student',
      password: '',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (isSelfMode || user?.id === adminUser.id) {
        onUpdateAdmin(formData as User);
      } else if (isNew) {
        onAddUser({ ...formData, id: `u-${Date.now()}` } as User);
      } else {
        onUpdateUser(formData as User);
      }
      setShowModal(null);
    };

    return (
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[200] flex items-center justify-center p-6">
        <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-10 animate-in zoom-in-95 duration-200">
          <h3 className="text-3xl font-black text-slate-800 mb-8 tracking-tight">
            {isSelfMode ? 'Update My Profile' : isNew ? 'Register New User' : 'Edit User Profile'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex justify-center mb-8">
              <div className="relative group">
                <img src={formData.avatar} className="w-24 h-24 rounded-full border-4 border-slate-50 shadow-lg" alt="avatar" />
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random()}`})}
                  className="absolute bottom-0 right-0 bg-[#0057e1] text-white p-2 rounded-full shadow-xl hover:scale-110 transition-transform"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Full Name</label>
                <input 
                  required 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl font-bold focus:ring-4 focus:ring-blue-500/10 outline-none"
                  placeholder="e.g. Dr. DKR"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Email Address</label>
                <input 
                  required 
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl font-bold focus:ring-4 focus:ring-blue-500/10 outline-none"
                  placeholder="name@nitsri.ac.in"
                />
              </div>
              {!isSelfMode && (
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Role Designation</label>
                  <select 
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value as any})}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl font-bold outline-none"
                  >
                    <option value="Student">Student / Researcher</option>
                    <option value="Associate">Staff / Associate</option>
                    <option value="Professor">Professor / Admin</option>
                  </select>
                </div>
              )}
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">System Password</label>
                <input 
                  required 
                  type="password"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                  className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl font-bold focus:ring-4 focus:ring-blue-500/10 outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <button type="button" onClick={() => setShowModal(null)} className="px-8 py-4 bg-slate-100 text-slate-400 rounded-2xl font-black">Discard</button>
              <button type="submit" className="flex-1 bg-[#0057e1] text-white py-4 rounded-2xl font-black shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all">
                {isNew ? 'Create Identity' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  if (isSelfMode) {
    return (
      <div className="space-y-10 animate-in fade-in duration-500 max-w-2xl mx-auto">
        <div className="text-center">
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">Admin Profile</h2>
          <p className="text-lg text-slate-500 mt-2">Manage your institutional identity and system credentials.</p>
        </div>
        
        <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-xl flex flex-col items-center">
          <img src={adminUser.avatar} className="w-32 h-32 rounded-full border-4 border-blue-50 shadow-2xl mb-8" alt="admin" />
          <h3 className="text-3xl font-black text-slate-800 mb-1">{adminUser.name}</h3>
          <p className="text-blue-600 font-black uppercase tracking-widest mb-10">{adminUser.role}</p>
          
          <div className="w-full space-y-6 mb-10">
            <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm"><svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</p>
                  <p className="text-base font-bold text-slate-800">{adminUser.email}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm"><svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg></div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Password Security</p>
                  <p className="text-base font-bold text-slate-800">••••••••••••</p>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => setShowModal(adminUser)}
            className="w-full bg-[#0057e1] text-white py-5 rounded-[2rem] text-xl font-black shadow-2xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-3"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
            Edit Profile Credentials
          </button>
        </div>

        {showModal && <UserFormModal user={adminUser} />}
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">User Directory</h2>
          <p className="text-lg text-slate-500 mt-2">Central hub for managing students, associates, and institutional access.</p>
        </div>
        <button 
          onClick={() => setShowModal('new')}
          className="bg-[#0057e1] text-white px-8 py-5 rounded-[2rem] text-lg font-black flex items-center gap-3 hover:bg-blue-700 shadow-2xl shadow-blue-100 transition-all active:scale-95"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/></svg>
          Register New User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {users.map(user => (
          <div key={user.id} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-blue-200 transition-all group">
            <div className="flex items-start justify-between mb-8">
              <img src={user.avatar} className="w-20 h-20 rounded-full border-2 border-slate-50 shadow-lg" alt="avatar" />
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                <button 
                  onClick={() => setShowModal(user)}
                  className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                </button>
                <button 
                  onClick={() => confirm(`Delete user ${user.name}?`) && onDeleteUser(user.id)}
                  className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              </div>
            </div>
            
            <h3 className="text-2xl font-black text-slate-800 tracking-tight leading-none mb-2">{user.name}</h3>
            <p className="text-sm font-bold text-slate-400 mb-6 truncate">{user.email}</p>
            
            <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
              <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                user.role === 'Student' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'
              }`}>
                {user.role}
              </span>
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">ID: {user.id.toUpperCase()}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <UserFormModal 
          user={showModal === 'new' ? undefined : showModal} 
          isNew={showModal === 'new'} 
        />
      )}
    </div>
  );
};

export default UserManagement;
