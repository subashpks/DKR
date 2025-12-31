
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed' | 'Review';
export type VerticalType = 'Research' | 'Academic' | 'Event' | 'Admin' | 'Users';
export type TaskType = 'Lecture' | 'Laboratory' | 'Meeting' | 'Seminar' | 'Personal' | 'Administrative' | 'Research';
export type RepetitionType = 'None' | 'Every Day' | 'Every Weekday' | 'Weekly';

export type ResearchStage = 
  | 'Literature Survey' 
  | 'Design Stage' 
  | 'Development Stage' 
  | 'Experimentation' 
  | 'Illustration' 
  | 'Table of Contents' 
  | 'Paper Draft 1' 
  | 'Paper Draft 2' 
  | 'Paper Draft 3' 
  | 'Paper Draft 4'
  | 'Plagiarism Check'
  | 'Journal Selection'
  | 'Uploading Deadline'
  | 'Upload'
  | 'Review Comments'
  | 'Revision Submission'
  | 'Result';

export const RESEARCH_STAGES: ResearchStage[] = [
  'Literature Survey',
  'Design Stage',
  'Development Stage',
  'Experimentation',
  'Illustration',
  'Table of Contents',
  'Paper Draft 1',
  'Paper Draft 2',
  'Paper Draft 3',
  'Paper Draft 4',
  'Plagiarism Check',
  'Journal Selection',
  'Uploading Deadline',
  'Upload',
  'Review Comments',
  'Revision Submission',
  'Result'
];

export interface User {
  id: string;
  name: string;
  role: 'Professor' | 'Student' | 'Associate';
  email: string;
  avatar?: string;
  password?: string;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  timestamp: number;
  address?: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  deadline: string;
  assignedTo?: string; // Student ID for sub-task
}

export interface Task {
  id: string;
  title: string;
  description: string;
  vertical: VerticalType;
  type: TaskType;
  repetition: RepetitionType;
  location?: string;
  status: TaskStatus;
  assignedTo: string; // User ID
  deadline: string;
  startTime: string; // "HH:MM"
  endTime: string;   // "HH:MM"
  createdAt: string;
  updates: TaskUpdate[];
  checklist: ChecklistItem[];
  researchProjectId?: string;
  researchStage?: ResearchStage;
  eventProjectId?: string;
  eventStage?: string;
}

export interface ResearchProject {
  id: string;
  title: string;
  studentIds: string[];
  createdAt: string;
  description: string;
  approvedStages: ResearchStage[];
}

export interface EventProject {
  id: string;
  title: string;
  teamIds: string[];
  createdAt: string;
  description: string;
  eventDate: string;
  stages: string[];
}

export interface Semester {
  id: string;
  name: string; // e.g., "Spring 2024"
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface ScheduleItem {
  id: string;
  semesterId: string;
  title: string;
  type: TaskType;
  batch: string; // e.g., "B.Tech 3rd Year", "M.Tech 1st Year"
  startTime: string; // "HH:MM"
  endTime: string; // "HH:MM"
  day: string; // "Monday", "Tuesday", etc.
  location: string; // Classroom/Lab name
}

export interface TaskUpdate {
  id: string;
  note: string;
  timestamp: string;
  location?: LocationData;
  files?: string[];
}

export interface Stats {
  totalTasks: number;
  completedTasks: number;
  pendingResearch: number;
  activeStudents: number;
}
