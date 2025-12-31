
import React, { useState, useEffect } from 'react';
import { Task, User, VerticalType, ChecklistItem, TaskType, RepetitionType } from '../types';

interface CalendarPickerProps {
  value: string;
  onChange: (date: string) => void;
  label?: string;
  compact?: boolean;
}

const CalendarPicker: React.FC<CalendarPickerProps> = ({ value, onChange, label, compact }) => {
  const [show, setShow] = useState(false);
  const [viewDate, setViewDate] = useState(new Date(value || Date.now()));
  
  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();
  
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthName = viewDate.toLocaleString('default', { month: 'long' });
  
  const days = [];
  const firstDay = firstDayOfMonth(year, month);
  const totalDays = daysInMonth(year, month);
  
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= totalDays; i++) days.push(i);

  const handleSelect = (day: number) => {
    const selected = new Date(year, month, day);
    const dateStr = selected.toISOString().split('T')[0];
    onChange(dateStr);
    setShow(false);
  };

  const changeMonth = (offset: number) => {
    setViewDate(new Date(year, month + offset, 1));
  };

  return (
    <div className="relative">
      <button 
        type="button"
        onClick={() => setShow(true)}
        className={`w-full bg-white border border-slate-200 flex items-center justify-between group hover:border-[#4b5cc4] transition-all shadow-sm font-semibold text-slate-700 ${
          compact ? 'px-3 py-2 rounded-md text-sm' : 'px-4 py-2.5 rounded-md text-sm'
        }`}
      >
        <span>
          {value ? new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : (label || "Select Date")}
        </span>
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </button>

      {show && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-900/20 backdrop-blur-[2px]">
          <div className="bg-white w-full max-w-xs rounded-lg shadow-2xl p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <button type="button" onClick={() => changeMonth(-1)} className="p-1 hover:bg-slate-100 rounded text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7"/></svg>
              </button>
              <h4 className="text-sm font-bold text-slate-800">{monthName} {year}</h4>
              <button type="button" onClick={() => changeMonth(1)} className="p-1 hover:bg-slate-100 rounded text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7"/></svg>
              </button>
            </div>
            
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                <div key={d} className="text-[10px] font-bold text-slate-400 py-1">{d}</div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-1">
              {days.map((d, i) => (
                <div key={i}>
                  {d ? (
                    <button
                      type="button"
                      onClick={() => handleSelect(d)}
                      className={`w-full aspect-square text-xs font-semibold rounded-md flex items-center justify-center transition-all ${
                        value === `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
                          ? 'bg-[#4b5cc4] text-white'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {d}
                    </button>
                  ) : <div className="aspect-square"></div>}
                </div>
              ))}
            </div>
            
            <button 
              type="button"
              onClick={() => setShow(false)}
              className="mt-6 w-full py-2 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const TIME_OPTIONS = Array.from({ length: 48 }, (_, i) => {
  const hour = Math.floor(i / 2);
  const minute = i % 2 === 0 ? '00' : '30';
  return `${String(hour).padStart(2, '0')}:${minute}`;
});

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task?: Task;
  initialVertical: VerticalType;
  users: User[];
  onSubmit: (task: Partial<Task>) => void;
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, task, initialVertical, users, onSubmit }) => {
  const [form, setForm] = useState<Partial<Task>>({
    title: task?.title || '',
    description: task?.description || '',
    assignedTo: task?.assignedTo || (users.length > 0 ? users[0].id : ''),
    deadline: task?.deadline || new Date().toISOString().split('T')[0],
    startTime: task?.startTime || '09:00',
    endTime: task?.endTime || '10:00',
    status: task?.status || 'Pending',
    vertical: task?.vertical || initialVertical,
    type: task?.type || 'Meeting',
    repetition: task?.repetition || 'None',
    location: task?.location || '',
    checklist: (task?.checklist || []) as ChecklistItem[]
  });

  useEffect(() => {
    if (task) {
      setForm({
        ...task
      });
    }
  }, [task]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const addChecklistItem = () => {
    setForm({
      ...form,
      checklist: [...(form.checklist || []), { id: `item-${Date.now()}`, text: '', completed: false, deadline: form.deadline!, assignedTo: form.assignedTo }]
    });
  };

  const updateChecklistItem = (id: string, updates: Partial<ChecklistItem>) => {
    setForm({
      ...form,
      checklist: form.checklist?.map(item => item.id === id ? { ...item, ...updates } : item)
    });
  };

  const removeChecklistItem = (id: string) => {
    setForm({
      ...form,
      checklist: form.checklist?.filter(item => item.id !== id)
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-[1px] z-[100] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl animate-in zoom-in-95 duration-200 border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h3 className="text-lg font-bold text-slate-800">
            {task ? 'Edit Task' : 'New Task'}
          </h3>
          <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-200 rounded-md transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        
        <form className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar" onSubmit={handleSubmit}>
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Task Title</label>
            <input 
              required 
              type="text" 
              value={form.title}
              onChange={e => setForm({...form, title: e.target.value})}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-md text-lg font-semibold focus:border-[#4b5cc4] focus:ring-1 focus:ring-[#4b5cc4] outline-none transition-all placeholder:text-slate-300" 
              placeholder="e.g. Weekly Research Sync" 
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Task Type */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Task Type</label>
              <select 
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-md text-sm font-semibold outline-none focus:border-[#4b5cc4]"
                value={form.type}
                onChange={e => setForm({...form, type: e.target.value as TaskType})}
              >
                <option value="Lecture">Lecture</option>
                <option value="Laboratory">Laboratory</option>
                <option value="Meeting">Meeting</option>
                <option value="Seminar">Seminar</option>
                <option value="Personal">Personal</option>
                <option value="Administrative">Administrative</option>
                <option value="Research">Research</option>
              </select>
            </div>

            {/* Repetition */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Repetition</label>
              <select 
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-md text-sm font-semibold outline-none focus:border-[#4b5cc4]"
                value={form.repetition}
                onChange={e => setForm({...form, repetition: e.target.value as RepetitionType})}
              >
                <option value="None">Does not repeat</option>
                <option value="Every Day">Every Day</option>
                <option value="Every Weekday">Every Weekday (Mon-Fri)</option>
                <option value="Weekly">Weekly</option>
              </select>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Location</label>
            <input 
              type="text" 
              value={form.location}
              onChange={e => setForm({...form, location: e.target.value})}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-md text-sm font-semibold outline-none focus:border-[#4b5cc4]"
              placeholder="Room No, Office, etc."
            />
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-1">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Date</label>
              <CalendarPicker 
                value={form.deadline!} 
                onChange={date => setForm({...form, deadline: date})} 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Start Time</label>
              <select 
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-md text-sm font-semibold outline-none focus:border-[#4b5cc4]"
                value={form.startTime}
                onChange={e => setForm({...form, startTime: e.target.value})}
              >
                {TIME_OPTIONS.map(time => <option key={time} value={time}>{time}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">End Time</label>
              <select 
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-md text-sm font-semibold outline-none focus:border-[#4b5cc4]"
                value={form.endTime}
                onChange={e => setForm({...form, endTime: e.target.value})}
              >
                {TIME_OPTIONS.map(time => <option key={time} value={time}>{time}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Assigned To */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Assigned To</label>
              <select 
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-md text-sm font-semibold outline-none"
                value={form.assignedTo}
                onChange={e => setForm({...form, assignedTo: e.target.value})}
              >
                {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </div>
            {/* Status */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Status</label>
              <select 
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-md text-sm font-semibold outline-none"
                value={form.status}
                onChange={e => setForm({...form, status: e.target.value as any})}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Review">Review</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Description</label>
            <textarea 
              rows={3}
              value={form.description}
              onChange={e => setForm({...form, description: e.target.value})}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-md text-sm font-semibold outline-none focus:border-[#4b5cc4] transition-all"
              placeholder="Add notes, context, or requirements..."
            ></textarea>
          </div>

          {/* Checklist */}
          <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-500 uppercase">Sub-Tasks / Checklist</h4>
              <button 
                type="button"
                onClick={addChecklistItem}
                className="text-xs font-bold text-[#4b5cc4] hover:underline"
              >
                + Add Item
              </button>
            </div>
            {form.checklist?.map((item, idx) => (
              <div key={item.id} className="flex items-center gap-3 bg-white p-3 rounded border border-slate-200 group">
                <input 
                  type="checkbox" 
                  checked={item.completed}
                  onChange={() => updateChecklistItem(item.id, { completed: !item.completed })}
                  className="w-4 h-4 text-[#4b5cc4] rounded border-slate-300"
                />
                <input 
                  type="text"
                  value={item.text}
                  onChange={e => updateChecklistItem(item.id, { text: e.target.value })}
                  className="flex-1 bg-transparent border-none p-0 text-sm font-medium focus:ring-0"
                  placeholder="Task detail..."
                />
                <button onClick={() => removeChecklistItem(item.id)} className="opacity-0 group-hover:opacity-100 text-red-400 p-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
              </div>
            ))}
          </div>
        </form>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
          <button 
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 rounded-md"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            className="px-6 py-2 bg-[#4b5cc4] text-white rounded-md text-sm font-bold hover:bg-[#3f4dab] shadow-sm transition-all"
          >
            {task ? 'Save task' : 'Create task'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
