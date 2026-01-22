// Project Management Tool - Dummy Data

export const initialColumns = {
  'todo': {
    id: 'todo',
    title: 'To Do',
    color: '#6366f1',
    taskIds: ['task-1', 'task-2', 'task-3']
  },
  'inprogress': {
    id: 'inprogress',
    title: 'In Progress',
    color: '#f59e0b',
    taskIds: ['task-4', 'task-5']
  },
  'review': {
    id: 'review',
    title: 'Review',
    color: '#8b5cf6',
    taskIds: ['task-6']
  },
  'done': {
    id: 'done',
    title: 'Done',
    color: '#10b981',
    taskIds: ['task-7', 'task-8']
  }
};

export const initialTasks = {
  'task-1': {
    id: 'task-1',
    title: 'Design landing page mockup',
    description: 'Create high-fidelity mockups for the new landing page',
    priority: 'high',
    dueDate: '2026-01-25',
    assignee: 'Sarah Johnson',
    tags: ['Design', 'UI/UX'],
    avatar: '🎨'
  },
  'task-2': {
    id: 'task-2',
    title: 'Setup database schema',
    description: 'Define tables and relationships for user data',
    priority: 'high',
    dueDate: '2026-01-22',
    assignee: 'Mike Chen',
    tags: ['Backend', 'Database'],
    avatar: '💾'
  },
  'task-3': {
    id: 'task-3',
    title: 'Write API documentation',
    description: 'Document all REST API endpoints',
    priority: 'medium',
    dueDate: '2026-01-28',
    assignee: 'Alex Kumar',
    tags: ['Documentation'],
    avatar: '📝'
  },
  'task-4': {
    id: 'task-4',
    title: 'Implement authentication',
    description: 'Add JWT-based user authentication',
    priority: 'high',
    dueDate: '2026-01-23',
    assignee: 'Priya Sharma',
    tags: ['Backend', 'Security'],
    avatar: '🔐'
  },
  'task-5': {
    id: 'task-5',
    title: 'Build dashboard UI',
    description: 'Create responsive dashboard layout',
    priority: 'medium',
    dueDate: '2026-01-26',
    assignee: 'David Lee',
    tags: ['Frontend', 'React'],
    avatar: '📊'
  },
  'task-6': {
    id: 'task-6',
    title: 'Code review: Payment module',
    description: 'Review and test payment integration code',
    priority: 'high',
    dueDate: '2026-01-21',
    assignee: 'Emily White',
    tags: ['Review', 'Testing'],
    avatar: '💳'
  },
  'task-7': {
    id: 'task-7',
    title: 'Deploy to staging',
    description: 'Deploy latest build to staging environment',
    priority: 'low',
    dueDate: '2026-01-20',
    assignee: 'Tom Wilson',
    tags: ['DevOps'],
    avatar: '🚀'
  },
  'task-8': {
    id: 'task-8',
    title: 'User feedback analysis',
    description: 'Analyze and document user feedback from beta testing',
    priority: 'medium',
    dueDate: '2026-01-19',
    assignee: 'Lisa Brown',
    tags: ['Research', 'UX'],
    avatar: '📈'
  }
};

export const projects = [
  { id: 1, name: 'Website Redesign', icon: '🎨', color: '#6366f1', tasks: 15, progress: 65 },
  { id: 2, name: 'Mobile App', icon: '📱', color: '#10b981', tasks: 23, progress: 45 },
  { id: 3, name: 'API Integration', icon: '🔌', color: '#f59e0b', tasks: 8, progress: 80 },
  { id: 4, name: 'Marketing Campaign', icon: '📢', color: '#ec4899', tasks: 12, progress: 30 }
];

export const teamMembers = [
  { id: 1, name: 'Sarah Johnson', avatar: '🎨', role: 'Designer', tasksCount: 5 },
  { id: 2, name: 'Mike Chen', avatar: '💾', role: 'Backend Dev', tasksCount: 8 },
  { id: 3, name: 'Alex Kumar', avatar: '📝', role: 'Tech Writer', tasksCount: 3 },
  { id: 4, name: 'Priya Sharma', avatar: '🔐', role: 'Full Stack', tasksCount: 6 },
  { id: 5, name: 'David Lee', avatar: '📊', role: 'Frontend Dev', tasksCount: 7 }
];

export const activityLog = [
  { id: 1, user: 'Sarah Johnson', action: 'completed', task: 'User feedback analysis', time: '2 mins ago' },
  { id: 2, user: 'Mike Chen', action: 'moved', task: 'Setup database schema', time: '15 mins ago' },
  { id: 3, user: 'Priya Sharma', action: 'commented on', task: 'Implement authentication', time: '1 hour ago' },
  { id: 4, user: 'David Lee', action: 'created', task: 'Build dashboard UI', time: '2 hours ago' }
];