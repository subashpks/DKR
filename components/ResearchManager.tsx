
import React, { useState } from 'react';
import { Task, User, ResearchProject, RESEARCH_STAGES, ResearchStage, TaskStatus, ChecklistItem } from '../types';
import TaskModal from './TaskModal';
import ProjectModal from './ProjectModal';

interface ResearchManagerProps {
  projects: ResearchProject[];
  tasks: Task[];
  users: User[];
  onAddProject: (data: { title: string; description: string; memberIds: string[] }) => void;
  onUpdateProject: (projectId: string, data: { title: string; description: string; memberIds: string[] }) => void;
  onAddTask: (t: Partial<Task>) => void;
  onUpdateTask: (t: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onApproveStage: (projectId: string, stage: ResearchStage) => void;
}

const ResearchManager: React.FC<ResearchManagerProps> = ({ projects, tasks, users, onAddProject, onUpdateProject, onAddTask, onUpdateTask, onDeleteTask, onApproveStage }) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState<{ stage: ResearchStage, task?: Task } | null>(null);

  const selectedProject = projects.find(p => p.id === selectedProjectId);
  const projectTasks = tasks.filter(t => t.researchProjectId === selectedProjectId);

  const getStageTasks = (stage: ResearchStage) => projectTasks.filter(t => t.researchStage === stage);

  const isStageApproved = (stage: ResearchStage) => {
    return selectedProject?.approvedStages.includes(stage) || false;
  };

  const isStageUnlocked = (stage: ResearchStage) => {
    if (!selectedProject) return false;
    const stageIndex = RESEARCH_STAGES.indexOf(stage);
    if (stageIndex === 0) return true;
    const previousStage = RESEARCH_STAGES[stageIndex - 1];
    return selectedProject.approvedStages.includes(previousStage);
  };

  const getStageStatus = (stage: ResearchStage) => {
    if (isStageApproved(stage)) return 'Approved';
    if (isStageUnlocked(stage)) return 'Active';
    return 'Locked';
  };

  const calculateProgress = (project: ResearchProject) => {
    const total = RESEARCH_STAGES.length;
    const completed = project.approvedStages.length;
    return Math.round((completed / total) * 100);
  };

  if (!selectedProjectId) {
    return (
      <div className="space-y-10 animate-in fade-in duration-500">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-black text-slate-800 tracking-tight">Research Management</h2>
            <p className="text-lg text-slate-500 mt-2">Oversee all ongoing research projects and their development pipelines.</p>
          </div>
          <button 
            onClick={() => setShowProjectModal(true)}
            className="bg-[#0057e1] text-white px-8 py-5 rounded-[2rem] text-lg font-black flex items-center gap-3 hover:bg-blue-700 shadow-2xl shadow-blue-100 transition-all active:scale-95"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4"/></svg>
            Open New Research
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(project => {
            const progress = calculateProgress(project);
            return (
              <div 
                key={project.id} 
                onClick={() => setSelectedProjectId(project.id)}
                className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-blue-200 transition-all cursor-pointer group flex flex-col"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 bg-blue-50 text-[#0057e1] rounded-2xl flex items-center justify-center font-black text-2xl group-hover:bg-[#0057e1] group-hover:text-white transition-colors shadow-sm">
                    {project.title.charAt(0)}
                  </div>
                  <span className="text-xs font-black bg-slate-50 text-slate-400 px-3 py-1.5 rounded-xl uppercase tracking-widest">v1.0</span>
                </div>
                
                <h3 className="text-2xl font-black text-slate-800 mb-3 tracking-tight group-hover:text-[#0057e1] transition-colors">{project.title}</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed line-clamp-2 mb-8 flex-grow">{project.description}</p>
                
                <div className="space-y-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-black text-slate-400 uppercase tracking-widest">Overall Progress</span>
                    <span className="text-sm font-black text-blue-600">{progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div className="bg-[#0057e1] h-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div className="flex -space-x-3">
                      {project.studentIds.map(sid => (
                        <img 
                          key={sid} 
                          src={users.find(u => u.id === sid)?.avatar} 
                          className="w-10 h-10 rounded-full border-2 border-white shadow-sm" 
                          alt="student" 
                        />
                      ))}
                    </div>
                    <span className="text-sm font-bold text-slate-400">
                      {project.approvedStages.length} Stages Approved
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <ProjectModal 
          isOpen={showProjectModal}
          onClose={() => setShowProjectModal(false)}
          users={users}
          type="Research"
          title="Initialize Research Project"
          onSubmit={(data) => {
            onAddProject(data);
            setShowProjectModal(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <button 
          onClick={() => setSelectedProjectId(null)}
          className="flex items-center gap-3 text-sm font-black text-slate-400 uppercase tracking-widest hover:text-[#0057e1] transition-colors group"
        >
          <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7"/></svg>
          Back to Projects
        </button>
        <button 
          onClick={() => setShowEditProjectModal(true)}
          className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl text-xs uppercase tracking-widest hover:bg-slate-50 transition-colors shadow-sm"
        >
          Edit Research
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-10 h-fit overflow-y-auto max-h-[80vh] custom-scrollbar">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-[0.2em] mb-10 pb-4 border-b border-slate-50">Pipeline Timeline</h3>
            <div className="relative space-y-10 before:absolute before:left-[13px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
              {RESEARCH_STAGES.map((stage) => {
                const status = getStageStatus(stage);
                const isComp = status === 'Approved';
                const isAct = status === 'Active';

                return (
                  <div key={stage} className="relative pl-12">
                    <div className={`absolute left-0 top-1 w-7 h-7 rounded-full border-4 border-white shadow-md flex items-center justify-center z-10 transition-colors ${
                      isComp ? 'bg-emerald-500' : isAct ? 'bg-blue-500' : 'bg-slate-200'
                    }`}>
                      {isComp && <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>}
                      {!isComp && !isAct && <svg className="w-3 h-3 text-slate-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>}
                    </div>
                    <p className={`text-sm font-bold tracking-tight ${isComp ? 'text-emerald-600' : isAct ? 'text-blue-600' : 'text-slate-400'}`}>
                      {stage}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-8">
          <div className="bg-[#0057e1] p-12 rounded-[3rem] text-white shadow-2xl shadow-blue-100 relative overflow-hidden flex flex-col justify-center">
            <div className="relative z-10">
              <h2 className="text-4xl font-black mb-4 tracking-tighter leading-tight">{selectedProject.title}</h2>
              <p className="text-blue-100 text-lg font-medium mb-10 max-w-2xl">{selectedProject.description}</p>
              <div className="flex flex-wrap items-center gap-8">
                <div className="flex -space-x-4">
                  {selectedProject.studentIds.map(sid => (
                    <img key={sid} src={users.find(u => u.id === sid)?.avatar} className="w-16 h-16 rounded-full border-4 border-blue-600 bg-white shadow-lg" alt="student" />
                  ))}
                </div>
                <div className="h-12 w-px bg-blue-400 opacity-30"></div>
                <div className="flex flex-col">
                  <span className="text-xs font-black text-blue-200 uppercase tracking-widest">Active Level</span>
                  <span className="text-xl font-black text-white">{RESEARCH_STAGES.find(s => getStageStatus(s) === 'Active') || 'All Stages Complete'}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {RESEARCH_STAGES.filter(stage => getStageStatus(stage) !== 'Locked').map(stage => {
              const status = getStageStatus(stage);
              const isActive = status === 'Active';
              const isApproved = status === 'Approved';
              const stageTasks = getStageTasks(stage);

              return (
                <div key={stage} className={`bg-white p-10 rounded-[2.5rem] border transition-all group border-slate-100 hover:border-blue-200 shadow-sm hover:shadow-2xl animate-in slide-in-from-bottom-5 duration-500`}>
                  <div className="flex items-center justify-between mb-8">
                    <h4 className="text-xl font-black text-slate-800 tracking-tighter">{stage}</h4>
                    <div className="flex items-center gap-4">
                      {isActive && (
                        <button 
                          onClick={() => onApproveStage(selectedProject.id, stage)}
                          className="text-xs font-black text-emerald-600 bg-emerald-50 px-5 py-2.5 rounded-2xl hover:bg-emerald-100 transition-all active:scale-95"
                        >Approve Level</button>
                      )}
                      {isApproved && (
                        <button 
                          onClick={() => setShowTaskModal({ stage })}
                          className="text-[#0057e1] p-4 bg-blue-50 rounded-2xl hover:bg-[#0057e1] hover:text-white transition-all active:scale-95 shadow-sm"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4"/></svg>
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    {stageTasks.map(task => (
                      <div 
                        key={task.id} 
                        onClick={() => setShowTaskModal({ stage, task })}
                        className="p-6 bg-slate-50 rounded-3xl border border-slate-100 cursor-pointer hover:bg-white hover:shadow-xl transition-all"
                      >
                        <p className="text-lg font-black text-slate-800 truncate">{task.title}</p>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider mt-1">{users.find(u => u.id === task.assignedTo)?.name} • Due {task.deadline}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {showTaskModal && (
        <TaskModal 
          isOpen={true}
          onClose={() => setShowTaskModal(null)}
          task={showTaskModal.task}
          initialVertical="Research"
          users={users.filter(u => selectedProject?.studentIds.includes(u.id))}
          onSubmit={(data) => {
            if (showTaskModal.task) {
              onUpdateTask({ ...showTaskModal.task, ...data });
            } else {
              onAddTask({
                ...data,
                researchProjectId: selectedProjectId!,
                researchStage: showTaskModal.stage,
                vertical: 'Research'
              });
            }
            setShowTaskModal(null);
          }}
        />
      )}

      {selectedProject && (
        <ProjectModal 
          isOpen={showEditProjectModal}
          onClose={() => setShowEditProjectModal(false)}
          users={users}
          type="Research"
          title="Edit Research Project"
          initialData={{
            title: selectedProject.title,
            description: selectedProject.description,
            memberIds: selectedProject.studentIds
          }}
          onSubmit={(data) => {
            onUpdateProject(selectedProject.id, data);
            setShowEditProjectModal(false);
          }}
        />
      )}
    </div>
  );
};

export default ResearchManager;
