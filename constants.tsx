
import { User, Task, ResearchProject } from './types';

export const COLORS = {
  primary: '#FFFFFF',
  secondary: '#0057e1',
  accent: '#e40917',
};

export const MOCK_ADMIN: User = {
  id: 'admin-1',
  name: 'Dr. DKR',
  role: 'Professor',
  email: 'dkr@nitsri.ac.in',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DKR'
};

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Aarif Khan', role: 'Student', email: 'aarif@nitsri.ac.in', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aarif' },
  { id: 'u2', name: 'Zahoor Ahmed', role: 'Student', email: 'zahoor@nitsri.ac.in', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zahoor' },
  { id: 'u3', name: 'Mehak Jan', role: 'Associate', email: 'mehak@nitsri.ac.in', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mehak' },
];

export const MOCK_PROJECTS: ResearchProject[] = [
  {
    id: 'rp1',
    title: 'Advanced Nano-Materials for Energy Storage',
    description: 'Investigation into graphene-based composites for next-gen capacitors.',
    studentIds: ['u1', 'u2'],
    createdAt: '2023-10-01',
    approvedStages: ['Literature Survey']
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Review 50 key papers on CNT',
    description: 'Literature review for the initial phase of the nano-materials project.',
    vertical: 'Research',
    // Added missing required properties
    type: 'Research',
    repetition: 'None',
    startTime: '09:00',
    endTime: '11:00',
    status: 'Completed',
    assignedTo: 'u1',
    deadline: '2023-10-15',
    createdAt: '2023-10-01',
    researchProjectId: 'rp1',
    researchStage: 'Literature Survey',
    checklist: [
      { id: 'c1', text: 'Identify top 5 journals', completed: true, deadline: '2023-10-05' },
      { id: 'c2', text: 'Summarize 20 papers', completed: true, deadline: '2023-10-10' }
    ],
    updates: [
      {
        id: 'up1',
        note: 'Completed initial reading of 20 papers.',
        timestamp: '2023-10-05T10:00:00Z',
        location: { latitude: 34.1278, longitude: 74.8407, timestamp: Date.now(), address: 'Central Library, NIT Srinagar' }
      }
    ]
  },
  {
    id: 't2',
    title: 'Design Simulation Model',
    description: 'Create the initial mathematical model for capacitor discharge.',
    vertical: 'Research',
    // Added missing required properties
    type: 'Research',
    repetition: 'None',
    startTime: '14:00',
    endTime: '16:00',
    status: 'In Progress',
    assignedTo: 'u2',
    deadline: '2023-11-30',
    createdAt: '2023-10-20',
    researchProjectId: 'rp1',
    researchStage: 'Design Stage',
    checklist: [
      { id: 'c3', text: 'Define boundary conditions', completed: false, deadline: '2023-11-05' },
      { id: 'c4', text: 'Validate model with baseline data', completed: false, deadline: '2023-11-20' }
    ],
    updates: []
  },
  {
    id: 't3',
    title: 'ICONS-2024 Event Logistics',
    description: 'Coordinate with transport department for keynote speakers arrival.',
    vertical: 'Event',
    // Added missing required properties
    type: 'Administrative',
    repetition: 'None',
    startTime: '10:00',
    endTime: '11:00',
    status: 'Review',
    assignedTo: 'u3',
    deadline: '2023-12-05',
    createdAt: '2023-11-23',
    checklist: [],
    updates: []
  }
];

export const MOCK_SCHEDULE = [
  { id: 's1', title: 'Signals & Systems (Sec A)', startTime: '09:00', endTime: '10:00', day: 'Monday', location: 'LT-1' },
  { id: 's2', title: 'Research Meeting', startTime: '11:30', endTime: '13:00', day: 'Monday', location: 'HOD Office' },
  { id: 's3', title: 'Digital Logic Lab', startTime: '14:00', endTime: '17:00', day: 'Tuesday', location: 'Lab 4' },
];
