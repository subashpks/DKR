
import React, { useState, useMemo } from 'react';
import { Task, VerticalType, User, ScheduleItem, EventProject, Semester } from '../types';
import TaskModal from './TaskModal';
import EventManager from './EventManager';

interface VerticalViewProps {
  type: VerticalType;
  tasks: Task[];
  users: User[];
  eventProjects?: EventProject[];
  semesters?: Semester[];
  schedule?: ScheduleItem[];
  onAddTask: (task: Partial<Task>) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onAddEventProject?: (data: { title: string; description: string; memberIds: string[] }) => void;
  onUpdateEventProject?: (eventId: string, data: { title: string; description: string; memberIds: string[] }) => void;
  onAddEventStage?: (eventId: string, stageName: string) => void;
  onAddSemester?: (sem: Partial<Semester>) => void;
  onSetActiveSemester?: (id: string) => void;
  onAddScheduleItem?: (item: Partial<ScheduleItem>) => void;
  onDeleteScheduleItem?: (id: string) => void;
}

const VerticalView: React.FC<VerticalViewProps> = ({ 
  type, tasks, users, eventProjects, semesters, schedule, 
  onAddTask, onUpdateTask, onDeleteTask, onAddEventProject, onUpdateEventProject, onAddEventStage,
  onAddSemester, onSetActiveSemester, onAddScheduleItem, onDeleteScheduleItem
}) => {
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'Month' | 'Week' | 'Day'>('Month');
  
  const filteredTasks = tasks.filter(t => t.vertical === type);
  const activeSemester = semesters?.find(s => s.isActive);
  const filteredSchedule = schedule?.filter(s => s.semesterId === activeSemester?.id) || [];

  const monthData = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const prevMonthDays = new Date(year, month, 0).getDate();
    const days = [];
    
    // Previous month overlap
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: prevMonthDays - i, month: month - 1, year, current: false });
    }
    // Current month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, month, year, current: true });
    }
    // Next month overlap
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({ day: i, month: month + 1, year, current: false });
    }
    return days;
  }, [currentDate]);

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
  };

  const isToday = (d: number, m: number, y: number) => {
    const today = new Date();
    return d === today.getDate() && m === today.getMonth() && y === today.getFullYear();
  };

  if (type === 'Event' && eventProjects) {
    return (
      <EventManager 
        eventProjects={eventProjects}
        tasks={tasks}
        users={users}
        onAddEventProject={onAddEventProject!}
        onUpdateEventProject={onUpdateEventProject!}
        onAddEventStage={onAddEventStage!}
        onAddTask={onAddTask}
        onUpdateTask={onUpdateTask}
        onDeleteTask={onDeleteTask}
      />
    );
  }

  const getDayEvents = (d: number, m: number, y: number) => {
    const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dayName = new Date(y, m, d).toLocaleDateString('en-US', { weekday: 'long' });
    
    const dayTasks = filteredTasks.filter(t => t.deadline === dateStr);
    const daySchedule = filteredSchedule.filter(s => s.day === dayName);
    
    return [
      ...daySchedule.map(s => ({ ...s, isSchedule: true, color: 'bg-blue-600', time: s.startTime })),
      ...dayTasks.map(t => ({ ...t, isSchedule: false, color: t.status === 'Completed' ? 'bg-emerald-500' : 'bg-[#4b5cc4]', time: t.startTime || '00:00' }))
    ].sort((a, b) => a.time.localeCompare(b.time));
  };

  return (
    <div className="flex h-full bg-[#f3f3f3] -m-8 lg:-m-12 overflow-hidden animate-in fade-in duration-300">
      {/* Sidebar - Teams Style */}
      <div className="w-64 bg-white border-r border-slate-200 hidden xl:flex flex-col p-4 shrink-0">
        <h2 className="text-xl font-bold text-slate-800 mb-6 px-2">Calendar</h2>
        
        {/* Mini Calendar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2 px-2">
            <span className="text-sm font-bold text-slate-700">
              {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
            </span>
            <div className="flex gap-1">
              <button onClick={() => changeMonth(-1)} className="p-1 hover:bg-slate-100 rounded text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7"/></svg>
              </button>
              <button onClick={() => changeMonth(1)} className="p-1 hover:bg-slate-100 rounded text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 text-[10px] font-bold text-slate-400 text-center mb-2">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {monthData.slice(0, 35).map((d, i) => (
              <div 
                key={i} 
                className={`text-[11px] py-1 rounded-full cursor-pointer transition-colors ${
                  d.current ? 'text-slate-800 font-bold' : 'text-slate-300'
                } ${isToday(d.day, d.month, d.year) ? 'bg-[#4b5cc4] text-white' : 'hover:bg-slate-100'}`}
              >
                {d.day}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <button className="text-blue-600 text-sm font-bold flex items-center gap-2 px-2 hover:underline">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4"/></svg>
            Add calendar
          </button>
          
          <div className="pt-4 border-t border-slate-100 space-y-3 px-2">
            <label className="flex items-center gap-3 text-sm font-medium text-slate-600 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-[#4b5cc4] border-slate-300 focus:ring-0" />
              Calendar
            </label>
            <label className="flex items-center gap-3 text-sm font-medium text-slate-600 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded text-pink-500 border-slate-300 focus:ring-0" />
              Personal
            </label>
            <label className="flex items-center gap-3 text-sm font-medium text-slate-600 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded text-emerald-500 border-slate-300 focus:ring-0" />
              Departmental
            </label>
          </div>
        </div>
      </div>

      {/* Main Calendar Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-white shadow-2xl relative z-10">
        {/* Toolbar */}
        <div className="h-16 border-b border-slate-200 flex items-center justify-between px-6 bg-white shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex border border-slate-200 rounded-md overflow-hidden bg-white shadow-sm">
              <button onClick={() => changeMonth(-1)} className="p-2 hover:bg-slate-50 border-r border-slate-200 text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7"/></svg>
              </button>
              <button 
                onClick={() => setCurrentDate(new Date())}
                className="px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 border-r border-slate-200"
              >
                Today
              </button>
              <button onClick={() => changeMonth(1)} className="p-2 hover:bg-slate-50 text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/></svg>
              </button>
            </div>
            <h2 className="text-lg font-bold text-slate-800 tracking-tight">
              {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex border border-slate-200 rounded-md overflow-hidden bg-white mr-2">
              {(['Day', 'Week', 'Month'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setViewMode(m)}
                  className={`px-4 py-2 text-sm font-semibold border-r last:border-r-0 border-slate-200 transition-colors ${
                    viewMode === m ? 'bg-slate-100 text-blue-600' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            
            <button 
              onClick={() => setIsCreating(true)}
              className="bg-[#4b5cc4] hover:bg-[#3f4dab] text-white px-5 py-2 rounded-md text-sm font-bold flex items-center gap-2 shadow-sm transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4"/></svg>
              New task
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Day Headers */}
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50/50 shrink-0">
            {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => (
              <div key={day} className="py-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-center border-r border-slate-100 last:border-r-0">
                {day}
              </div>
            ))}
          </div>

          {/* Month Grid */}
          <div className="flex-1 grid grid-cols-7 grid-rows-6 auto-rows-fr overflow-y-auto custom-scrollbar">
            {monthData.map((d, i) => {
              const events = getDayEvents(d.day, d.month, d.year);
              const isCurr = d.current;
              const isT = isToday(d.day, d.month, d.year);

              return (
                <div 
                  key={i} 
                  onClick={() => isCurr && !isCreating && setIsCreating(true)}
                  className={`min-h-[120px] border-r border-b border-slate-100 p-2 flex flex-col gap-1 transition-colors group cursor-pointer ${
                    !isCurr ? 'bg-slate-50/30' : 'bg-white hover:bg-slate-50/50'
                  } ${isT ? 'ring-2 ring-[#4b5cc4] ring-inset z-10' : ''}`}
                >
                  <div className="flex justify-between items-start mb-1 px-1">
                    <span className={`text-sm font-bold ${
                      isT ? 'text-[#4b5cc4]' : isCurr ? 'text-slate-700' : 'text-slate-300'
                    }`}>
                      {d.day}
                    </span>
                    {isT && (
                      <span className="text-[10px] text-blue-500 font-bold bg-blue-50 px-1.5 py-0.5 rounded">TODAY</span>
                    )}
                  </div>
                  
                  <div className="space-y-1 overflow-y-auto max-h-[120px] custom-scrollbar">
                    {events.map((ev: any, idx) => (
                      <div 
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!ev.isSchedule) setEditingTask(ev);
                        }}
                        className={`${ev.color} text-white text-[10px] font-bold px-2 py-1 rounded-sm shadow-sm truncate flex items-center gap-1 cursor-pointer hover:opacity-90 active:scale-95 transition-all`}
                      >
                        <span className="opacity-70 whitespace-nowrap">{ev.time}</span>
                        <span className="truncate">{ev.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {(isCreating || editingTask) && (
        <TaskModal 
          isOpen={true}
          onClose={() => { setIsCreating(false); setEditingTask(null); }}
          task={editingTask || undefined}
          initialVertical={type}
          users={users}
          onSubmit={(data) => {
            if (editingTask) {
              onUpdateTask({ ...editingTask, ...data } as Task);
            } else {
              onAddTask(data);
            }
            setIsCreating(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
};

export default VerticalView;
