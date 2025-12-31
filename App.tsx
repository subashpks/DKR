
import React, { useState, useEffect } from 'react';
import { VerticalType, Task, User, Stats, ResearchProject, ResearchStage, EventProject, Semester, ScheduleItem } from './types';
import { MOCK_TASKS, MOCK_USERS, MOCK_SCHEDULE, MOCK_PROJECTS, MOCK_ADMIN } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import VerticalView from './components/VerticalView';
import ResearchManager from './components/ResearchManager';
import UserManagement from './components/UserManagement';
import TaskModal from './components/TaskModal';

const App: React.FC = () => {
  const [activeVertical, setActiveVertical] = useState<VerticalType | 'Dashboard'>('Dashboard');
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [projects, setProjects] = useState<ResearchProject[]>(MOCK_PROJECTS);
  const [eventProjects, setEventProjects] = useState<EventProject[]>([]);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [adminUser, setAdminUser] = useState<User>(MOCK_ADMIN);
  const [semesters, setSemesters] = useState<Semester[]>([
    { id: 'sem-1', name: 'Spring 2024', startDate: '2024-02-01', endDate: '2024-06-30', isActive: true }
  ]);
  const [schedule, setSchedule] = useState<ScheduleItem[]>(MOCK_SCHEDULE.map(s => ({ ...s, semesterId: 'sem-1', type: 'Lecture', batch: 'B.Tech 3rd Year' } as any)));
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const stats: Stats = {
    totalTasks: tasks.length,
    completedTasks: tasks.filter(t => t.status === 'Completed').length,
    pendingResearch: tasks.filter(t => t.vertical === 'Research' && t.status !== 'Completed').length,
    activeStudents: users.filter(u => u.role === 'Student').length,
  };

  const handleAddTask = (newTask: Partial<Task>) => {
    // Fixed missing type and repetition properties in Task object
    const task: Task = {
      id: `task-${Date.now()}`,
      title: newTask.title || 'Untitled Task',
      description: newTask.description || '',
      vertical: newTask.vertical || 'Admin',
      type: newTask.type || 'Meeting',
      repetition: newTask.repetition || 'None',
      status: newTask.status || 'Pending',
      assignedTo: newTask.assignedTo || adminUser.id,
      deadline: newTask.deadline || new Date().toISOString().split('T')[0],
      startTime: newTask.startTime || '09:00',
      endTime: newTask.endTime || '10:00',
      createdAt: new Date().toISOString(),
      updates: [],
      checklist: newTask.checklist || [],
      researchProjectId: newTask.researchProjectId,
      researchStage: newTask.researchStage,
      eventProjectId: newTask.eventProjectId,
      eventStage: newTask.eventStage,
    };
    setTasks(prev => [...prev, task]);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const handleDeleteTask = (taskId: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      setTasks(prev => prev.filter(t => t.id !== taskId));
    }
  };

  const handleAddProject = (data: { title: string; description: string; memberIds: string[] }) => {
    const project: ResearchProject = {
      id: `project-${Date.now()}`,
      title: data.title,
      description: data.description,
      studentIds: data.memberIds,
      createdAt: new Date().toISOString(),
      approvedStages: [],
    };
    setProjects(prev => [...prev, project]);
  };

  const handleUpdateProject = (projectId: string, data: { title: string; description: string; memberIds: string[] }) => {
    setProjects(prev => prev.map(p => p.id === projectId ? {
      ...p,
      title: data.title,
      description: data.description,
      studentIds: data.memberIds
    } : p));
  };

  const handleAddEventProject = (data: { title: string; description: string; memberIds: string[]; eventDate?: string }) => {
    const evProject: EventProject = {
      id: `ev-${Date.now()}`,
      title: data.title,
      description: data.description,
      teamIds: data.memberIds,
      createdAt: new Date().toISOString(),
      eventDate: data.eventDate || new Date(Date.now() + 604800000).toISOString().split('T')[0],
      stages: ['Planning', 'Logistics']
    };
    setEventProjects(prev => [...prev, evProject]);
  };

  const handleUpdateEventProject = (eventId: string, data: { title: string; description: string; memberIds: string[]; eventDate?: string }) => {
    setEventProjects(prev => prev.map(ep => ep.id === eventId ? {
      ...ep,
      title: data.title,
      description: data.description,
      teamIds: data.memberIds,
      eventDate: data.eventDate || ep.eventDate
    } : ep));
  };

  const handleAddEventStage = (eventId: string, stageName: string) => {
    setEventProjects(prev => prev.map(ep => {
      if (ep.id === eventId) {
        if (!ep.stages.includes(stageName)) {
          return { ...ep, stages: [...ep.stages, stageName] };
        }
      }
      return ep;
    }));
  };

  const handleApproveStage = (projectId: string, stage: ResearchStage) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        if (!p.approvedStages.includes(stage)) {
          return { ...p, approvedStages: [...p.approvedStages, stage] };
        }
      }
      return p;
    }));
  };

  const handleAddScheduleItem = (item: Partial<ScheduleItem>) => {
    const newItem: ScheduleItem = {
      id: `sch-${Date.now()}`,
      semesterId: item.semesterId || '',
      title: item.title || '',
      type: item.type || 'Lecture',
      batch: item.batch || '',
      startTime: item.startTime || '',
      endTime: item.endTime || '',
      day: item.day || 'Monday',
      location: item.location || '',
    };
    setSchedule(prev => [...prev, newItem]);
  };

  const handleDeleteScheduleItem = (id: string) => {
    if (confirm('Delete this recurring slot?')) {
      setSchedule(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleAddSemester = (sem: Partial<Semester>) => {
    const newSem: Semester = {
      id: `sem-${Date.now()}`,
      name: sem.name || '',
      startDate: sem.startDate || '',
      endDate: sem.endDate || '',
      isActive: false
    };
    setSemesters(prev => [...prev, newSem]);
  };

  const handleSetActiveSemester = (id: string) => {
    setSemesters(prev => prev.map(s => ({ ...s, isActive: s.id === id })));
  };

  const handleUpdateAdmin = (updatedAdmin: User) => {
    setAdminUser(updatedAdmin);
    setUsers(prev => prev.map(u => u.id === updatedAdmin.id ? updatedAdmin : u));
  };

  const handleAddUser = (newUser: User) => {
    setUsers(prev => [...prev, newUser]);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    if (updatedUser.id === adminUser.id) setAdminUser(updatedUser);
  };

  const handleDeleteUser = (userId: string) => {
    if (userId === adminUser.id) {
      alert("Cannot delete primary admin account.");
      return;
    }
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  return (
    <div className="flex h-screen bg-[#fcfcfc] text-slate-900">
      <Sidebar 
        activeVertical={activeVertical} 
        setActiveVertical={setActiveVertical} 
        adminUser={adminUser}
      />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-20 shrink-0 bg-white border-b border-slate-200 flex items-center justify-between px-10 z-20">
          <div className="flex items-center gap-6">
            <h1 className="text-sm font-black text-slate-400 tracking-[0.25em] uppercase">
              {activeVertical === 'Dashboard' ? 'Dr. DKR Command Center' : `Vertical / ${activeVertical}`}
            </h1>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-3 text-[10px] font-black text-slate-400 tracking-widest">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.4)]"></span>
              CORE SYSTEM ACTIVE
            </div>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="text-sm font-black text-slate-600 tracking-tight">
              {currentTime.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase()}
            </div>
            <button className="relative p-2.5 text-slate-400 hover:text-[#0057e1] transition-all hover:scale-110">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-2 right-2 w-3 h-3 bg-[#e40917] rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 lg:p-12 custom-scrollbar">
          <div className="max-w-[1800px] mx-auto w-full h-full">
            {activeVertical === 'Dashboard' && <Dashboard tasks={tasks} users={users} stats={stats} schedule={schedule} setActiveVertical={setActiveVertical} />}
            
            {activeVertical === 'Research' && (
              <ResearchManager 
                projects={projects} 
                tasks={tasks} 
                users={users} 
                onAddProject={handleAddProject}
                onUpdateProject={handleUpdateProject}
                onAddTask={handleAddTask}
                onUpdateTask={handleUpdateTask}
                onDeleteTask={handleDeleteTask}
                onApproveStage={handleApproveStage}
              />
            )}

            {activeVertical === 'Users' && (
              <UserManagement 
                users={users} 
                adminUser={adminUser}
                onUpdateAdmin={handleUpdateAdmin}
                onAddUser={handleAddUser}
                onUpdateUser={handleUpdateUser}
                onDeleteUser={handleDeleteUser}
              />
            )}

            {activeVertical === 'Admin' && (
              <UserManagement 
                users={users} 
                adminUser={adminUser}
                onUpdateAdmin={handleUpdateAdmin}
                onAddUser={handleAddUser}
                onUpdateUser={handleUpdateUser}
                onDeleteUser={handleDeleteUser}
                isSelfMode={true}
              />
            )}

            {activeVertical !== 'Dashboard' && activeVertical !== 'Research' && activeVertical !== 'Users' && activeVertical !== 'Admin' && (
              <VerticalView 
                type={activeVertical as VerticalType} 
                tasks={tasks} 
                users={users} 
                eventProjects={activeVertical === 'Event' ? eventProjects : undefined}
                semesters={activeVertical === 'Academic' ? semesters : undefined}
                schedule={activeVertical === 'Academic' ? schedule : undefined}
                onAddTask={handleAddTask}
                onUpdateTask={handleUpdateTask}
                onDeleteTask={handleDeleteTask}
                onAddEventProject={activeVertical === 'Event' ? handleAddEventProject : undefined}
                onUpdateEventProject={activeVertical === 'Event' ? handleUpdateEventProject : undefined}
                onAddEventStage={activeVertical === 'Event' ? handleAddEventStage : undefined}
                onAddSemester={activeVertical === 'Academic' ? handleAddSemester : undefined}
                onSetActiveSemester={activeVertical === 'Academic' ? handleSetActiveSemester : undefined}
                onAddScheduleItem={activeVertical === 'Academic' ? handleAddScheduleItem : undefined}
                onDeleteScheduleItem={activeVertical === 'Academic' ? handleDeleteScheduleItem : undefined}
              />
            )}

            {isCreating && (
              <TaskModal 
                isOpen={true}
                onClose={() => setIsCreating(false)}
                initialVertical={activeVertical === 'Dashboard' ? 'Admin' : (activeVertical as VerticalType)}
                users={users}
                onSubmit={(data) => {
                  handleAddTask(data);
                  setIsCreating(false);
                }}
              />
            )}
          </div>
        </div>
      </main>

      <div className="fixed bottom-12 right-12 group z-30">
        <button 
          onClick={() => setIsCreating(true)}
          className="w-16 h-16 bg-[#0057e1] text-white rounded-full flex items-center justify-center shadow-[0_20px_40px_rgba(0,87,225,0.3)] hover:bg-[#0046b8] transition-all transform hover:scale-110 active:scale-95 group">
          <svg className="w-8 h-8 transition-transform group-hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4"/></svg>
        </button>
      </div>
    </div>
  );
};

export default App;
