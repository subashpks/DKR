
import React, { useState } from 'react';
import { Task, User, EventProject } from '../types';
import TaskModal from './TaskModal';
import ProjectModal from './ProjectModal';

interface EventManagerProps {
  eventProjects: EventProject[];
  tasks: Task[];
  users: User[];
  onAddEventProject: (data: { title: string; description: string; memberIds: string[]; eventDate?: string }) => void;
  onUpdateEventProject: (eventId: string, data: { title: string; description: string; memberIds: string[]; eventDate?: string }) => void;
  onAddEventStage: (eventId: string, stageName: string) => void;
  onAddTask: (t: Partial<Task>) => void;
  onUpdateTask: (t: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

const EventManager: React.FC<EventManagerProps> = ({ 
  eventProjects, tasks, users, 
  onAddEventProject, onUpdateEventProject, onAddEventStage, 
  onAddTask, onUpdateTask, onDeleteTask 
}) => {
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [showEventProjectModal, setShowEventProjectModal] = useState(false);
  const [showEditEventModal, setShowEditEventModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState<{ stage: string, task?: Task } | null>(null);
  const [showStagePrompt, setShowStagePrompt] = useState(false);
  const [newStageName, setNewStageName] = useState('');

  const selectedEvent = eventProjects.find(e => e.id === selectedEventId);
  const eventTasks = tasks.filter(t => t.eventProjectId === selectedEventId);

  const getStageTasks = (stage: string) => eventTasks.filter(t => t.eventStage === stage);

  if (!selectedEventId) {
    return (
      <div className="space-y-10 animate-in fade-in duration-500">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-black text-slate-800 tracking-tight">Event Management</h2>
            <p className="text-lg text-slate-500 mt-2">Manage upcoming departmental events and coordination logistics.</p>
          </div>
          <button 
            onClick={() => setShowEventProjectModal(true)}
            className="bg-[#0057e1] text-white px-8 py-5 rounded-[2rem] text-lg font-black flex items-center gap-3 hover:bg-blue-700 shadow-2xl shadow-blue-100 transition-all active:scale-95"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4"/></svg>
            Initialize Event
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eventProjects.map(event => (
            <div 
              key={event.id} 
              onClick={() => setSelectedEventId(event.id)}
              className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-blue-200 transition-all cursor-pointer group flex flex-col"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center font-black text-2xl group-hover:bg-orange-600 group-hover:text-white transition-colors shadow-sm">
                  {event.title.charAt(0)}
                </div>
              </div>
              
              <h3 className="text-2xl font-black text-slate-800 mb-3 tracking-tight group-hover:text-orange-600 transition-colors">{event.title}</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed line-clamp-2 mb-8 flex-grow">{event.description}</p>
              
              <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                <div className="flex -space-x-3">
                  {event.teamIds.map(tid => (
                    <img key={tid} src={users.find(u => u.id === tid)?.avatar} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="member" />
                  ))}
                </div>
                <div className="text-right leading-none">
                  <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Event Date</p>
                  <p className="text-sm font-black text-slate-600">{event.eventDate}</p>
                </div>
              </div>
            </div>
          ))}
          {eventProjects.length === 0 && (
            <div className="col-span-full py-20 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
              <p className="text-slate-400 text-lg font-medium">No active events in the system.</p>
            </div>
          )}
        </div>

        <ProjectModal 
          isOpen={showEventProjectModal}
          onClose={() => setShowEventProjectModal(false)}
          users={users}
          type="Event"
          title="Initialize New Event"
          onSubmit={(data) => {
            onAddEventProject(data);
            setShowEventProjectModal(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <button 
          onClick={() => setSelectedEventId(null)}
          className="flex items-center gap-3 text-sm font-black text-slate-400 uppercase tracking-widest hover:text-[#0057e1] transition-colors group"
        >
          <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7"/></svg>
          Back to Events
        </button>
        <button 
          onClick={() => setShowEditEventModal(true)}
          className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl text-xs uppercase tracking-widest hover:bg-slate-50 transition-colors shadow-sm"
        >
          Edit Event Details
        </button>
      </div>

      <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl font-black text-slate-800 mb-4 tracking-tighter">{selectedEvent.title}</h2>
          <p className="text-slate-500 text-lg font-medium mb-10 max-w-2xl">{selectedEvent.description}</p>
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex -space-x-4">
              {selectedEvent.teamIds.map(tid => (
                <img key={tid} src={users.find(u => u.id === tid)?.avatar} className="w-16 h-16 rounded-full border-4 border-white shadow-lg" alt="member" />
              ))}
            </div>
            <div className="h-12 w-px bg-slate-200"></div>
            <div className="flex flex-col">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Event Date</span>
              <span className="text-xl font-black text-[#e40917]">{selectedEvent.eventDate}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Stages</span>
              <span className="text-xl font-black text-slate-800">{selectedEvent.stages.length} Levels</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-black text-slate-800 tracking-tight">Event Pipeline</h3>
        <button 
          onClick={() => setShowStagePrompt(true)}
          className="bg-blue-50 text-blue-600 px-6 py-3 rounded-xl text-sm font-black hover:bg-blue-100 transition-all flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4"/></svg>
          Add New Level
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {selectedEvent.stages.map(stage => {
          const stageTasks = getStageTasks(stage);
          return (
            <div key={stage} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-xl font-black text-slate-800 tracking-tighter">{stage}</h4>
                <button 
                  onClick={() => setShowTaskModal({ stage })}
                  className="text-blue-600 p-3 bg-blue-50 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4"/></svg>
                </button>
              </div>
              
              <div className="space-y-4">
                {stageTasks.map(task => (
                  <div 
                    key={task.id} 
                    onClick={() => setShowTaskModal({ stage, task })}
                    className="p-5 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:bg-white hover:shadow-lg transition-all"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-base font-bold text-slate-800 truncate">{task.title}</p>
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest ${task.status === 'Completed' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
                        {task.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <img src={users.find(u => u.id === task.assignedTo)?.avatar} className="w-5 h-5 rounded-full" />
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">{users.find(u => u.id === task.assignedTo)?.name} • {task.deadline}</p>
                    </div>
                  </div>
                ))}
                {stageTasks.length === 0 && (
                  <div className="py-8 flex flex-col items-center justify-center text-slate-300 border-2 border-dashed border-slate-50 rounded-2xl">
                    <p className="text-[10px] font-black uppercase tracking-widest">No Sub-tasks</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showStagePrompt && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[120] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-sm rounded-[2rem] shadow-2xl p-8 animate-in zoom-in-95 duration-200">
            <h3 className="text-2xl font-black text-slate-800 mb-6">Create Event Level</h3>
            <div className="space-y-6">
              <input 
                type="text" 
                autoFocus
                value={newStageName}
                onChange={e => setNewStageName(e.target.value)}
                placeholder="Stage Name (e.g. Venue Booking)" 
                className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-xl font-bold focus:ring-4 focus:ring-blue-500/10 outline-none" 
              />
              <div className="flex gap-4">
                <button onClick={() => setShowStagePrompt(false)} className="px-6 py-3 bg-slate-100 text-slate-400 rounded-xl font-bold">Cancel</button>
                <button 
                  onClick={() => {
                    if (newStageName) {
                      onAddEventStage(selectedEvent.id, newStageName);
                      setNewStageName('');
                      setShowStagePrompt(false);
                    }
                  }}
                  className="flex-1 bg-[#0057e1] text-white py-3 rounded-xl font-black shadow-lg shadow-blue-100"
                >Add Stage</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showTaskModal && (
        <TaskModal 
          isOpen={true}
          onClose={() => setShowTaskModal(null)}
          task={showTaskModal.task}
          initialVertical="Event"
          users={users.filter(u => selectedEvent.teamIds.includes(u.id))}
          onSubmit={(data) => {
            if (showTaskModal.task) {
              onUpdateTask({ ...showTaskModal.task, ...data });
            } else {
              onAddTask({
                ...data,
                eventProjectId: selectedEvent.id,
                eventStage: showTaskModal.stage,
                vertical: 'Event'
              });
            }
            setShowTaskModal(null);
          }}
        />
      )}

      {selectedEvent && (
        <ProjectModal 
          isOpen={showEditEventModal}
          onClose={() => setShowEditEventModal(false)}
          users={users}
          type="Event"
          title="Edit Event Details"
          initialData={{
            title: selectedEvent.title,
            description: selectedEvent.description,
            memberIds: selectedEvent.teamIds,
            eventDate: selectedEvent.eventDate
          }}
          onSubmit={(data) => {
            onUpdateEventProject(selectedEvent.id, data);
            setShowEditEventModal(false);
          }}
        />
      )}
    </div>
  );
};

export default EventManager;
