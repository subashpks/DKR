
import React from 'react';
import { Task, Stats, User, ScheduleItem, VerticalType } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DashboardProps {
  tasks: Task[];
  users: User[];
  stats: Stats;
  schedule?: ScheduleItem[];
  setActiveVertical: (v: VerticalType | 'Dashboard') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ tasks, users, stats, schedule, setActiveVertical }) => {
  const now = new Date();
  const todayName = now.toLocaleDateString('en-US', { weekday: 'long' });
  const todayISO = now.toISOString().split('T')[0];

  // Recurring Classes
  const todaysSchedule = schedule?.filter(s => s.day === todayName)
    .sort((a, b) => a.startTime.localeCompare(b.startTime)) || [];

  // One-off Tasks/Meetings assigned to Admin for today
  const todaysTasks = tasks.filter(t => t.deadline === todayISO)
    .sort((a, b) => a.title.localeCompare(b.title));

  const chartData = [
    { name: 'Research', tasks: tasks.filter(t => t.vertical === 'Research').length },
    { name: 'Academic', tasks: tasks.filter(t => t.vertical === 'Academic').length },
    { name: 'Events', tasks: tasks.filter(t => t.vertical === 'Event').length },
    { name: 'Admin', tasks: tasks.filter(t => t.vertical === 'Admin').length },
  ];

  const statusData = [
    { name: 'Pending', value: tasks.filter(t => t.status === 'Pending').length, color: '#94a3b8' },
    { name: 'Active', value: tasks.filter(t => t.status === 'In Progress').length, color: '#0057e1' },
    { name: 'Done', value: tasks.filter(t => t.status === 'Completed').length, color: '#10b981' },
  ];

  return (
    <div className="space-y-10 p-2 bg-accent-wash rounded-[2.5rem]">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Tasks', value: stats.totalTasks, icon: 'M13 10V3L4 14h7v7l9-11h-7z', color: 'bg-blue-50 text-blue-600', target: 'Research' },
          { label: 'Active Researchers', value: stats.activeStudents, icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z', color: 'bg-purple-50 text-purple-600', target: 'Users' },
          { label: 'Ongoing Research', value: stats.pendingResearch, icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.618.309a6 6 0 01-3.86.517l-2.387-.477a2 2 0 00-1.022.547l-1.16 1.16a2 2 0 002.828 2.828l1.16-1.16z', color: 'bg-emerald-50 text-emerald-600', target: 'Research' },
          { label: 'Completion Rate', value: `${stats.totalTasks > 0 ? Math.round((stats.completedTasks / stats.totalTasks) * 100) : 0}%`, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'bg-orange-50 text-orange-600', target: 'Dashboard' },
        ].map((stat, i) => (
          <div 
            key={i} 
            onClick={() => setActiveVertical(stat.target as any)}
            className="bg-white p-7 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-6">
              <div className={`p-3 rounded-2xl ${stat.color} group-hover:scale-110 transition-transform`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                </svg>
              </div>
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">View Module</span>
            </div>
            <h3 className="text-3xl font-black text-slate-800 tracking-tighter">{stat.value}</h3>
            <p className="text-base font-bold text-slate-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Agenda (Unified Classes and Tasks) */}
        <div 
          className="lg:col-span-1 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-800 tracking-tight uppercase">Today's Agenda</h3>
            <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-black rounded-lg uppercase tracking-widest">{todayName}</span>
          </div>
          
          <div className="flex-1 space-y-6 max-h-[500px] overflow-y-auto custom-scrollbar pr-2">
            {/* Classes Section */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2">Academic Classes</h4>
              {todaysSchedule.length > 0 ? todaysSchedule.map(s => (
                <div key={s.id} className="p-4 bg-slate-50 rounded-2xl border-l-4 border-[#0057e1]">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[10px] font-black text-[#0057e1] uppercase tracking-widest">{s.type}</span>
                    <span className="text-xs font-bold text-slate-400">{s.startTime}</span>
                  </div>
                  <h5 className="text-sm font-bold text-slate-800 leading-tight">{s.title}</h5>
                  <p className="text-[11px] font-bold text-slate-500 mt-2 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    {s.location}
                  </p>
                </div>
              )) : (
                <p className="text-xs font-bold text-slate-300 text-center py-4 italic">No classes scheduled</p>
              )}
            </div>

            {/* Daily Tasks/Meetings Section */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2">Tasks & Meetings</h4>
              {todaysTasks.length > 0 ? todaysTasks.map(t => (
                <div key={t.id} className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                  <div className="flex justify-between items-center mb-1">
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest ${
                      t.vertical === 'Academic' ? 'bg-blue-50 text-blue-600' :
                      t.vertical === 'Research' ? 'bg-purple-50 text-purple-600' :
                      'bg-slate-50 text-slate-600'
                    }`}>
                      {t.vertical}
                    </span>
                    <span className="text-[9px] font-black text-slate-300">DUE TODAY</span>
                  </div>
                  <h5 className="text-sm font-bold text-slate-800 leading-tight">{t.title}</h5>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{t.description}</p>
                </div>
              )) : (
                <p className="text-xs font-bold text-slate-300 text-center py-4 italic">No specific tasks for today</p>
              )}
            </div>
          </div>
        </div>

        {/* Work Distribution Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-xl font-black text-slate-800 mb-8 tracking-tight uppercase">Vertical Distribution</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }} 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                />
                <Bar dataKey="tasks" fill="#0057e1" radius={[8, 8, 0, 0]} barSize={50} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
