export const initialTasks = [
  {
    id: 'task-1',
    title: 'Design new landing page',
    description: 'Create a modern, conversion-optimized landing page design for the marketing campaign.',
    priority: 'high',
    status: 'todo',
    assigneeIds: ['member-1', 'member-2'],
    dueDate: '2026-03-15',
    tags: ['design', 'marketing'],
    createdAt: '2026-02-01T10:00:00Z',
    updatedAt: '2026-02-01T10:00:00Z'
  },
  {
    id: 'task-2',
    title: 'Fix authentication bug',
    description: 'Users are experiencing logout issues on mobile devices. Need to investigate and fix.',
    priority: 'critical',
    status: 'inprogress',
    assigneeIds: ['member-3'],
    dueDate: '2026-02-25',
    tags: ['bug', 'auth'],
    createdAt: '2026-02-10T09:00:00Z',
    updatedAt: '2026-02-20T14:30:00Z'
  },
  {
    id: 'task-3',
    title: 'Implement dark mode',
    description: 'Add dark mode support to the application with system preference detection.',
    priority: 'medium',
    status: 'review',
    assigneeIds: ['member-2'],
    dueDate: '2026-03-01',
    tags: ['feature', 'ui'],
    createdAt: '2026-02-05T11:00:00Z',
    updatedAt: '2026-02-18T16:00:00Z'
  },
  {
    id: 'task-4',
    title: 'Write API documentation',
    description: 'Document all REST API endpoints with examples and response schemas.',
    priority: 'low',
    status: 'done',
    assigneeIds: ['member-4'],
    dueDate: '2026-02-20',
    tags: ['docs'],
    createdAt: '2026-01-28T08:00:00Z',
    updatedAt: '2026-02-19T12:00:00Z'
  },
  {
    id: 'task-5',
    title: 'Optimize database queries',
    description: 'Improve performance of slow-running queries identified in the monitoring dashboard.',
    priority: 'high',
    status: 'inprogress',
    assigneeIds: ['member-3', 'member-5'],
    dueDate: '2026-03-05',
    tags: ['performance', 'backend'],
    createdAt: '2026-02-12T10:00:00Z',
    updatedAt: '2026-02-21T09:00:00Z'
  },
  {
    id: 'task-6',
    title: 'User onboarding flow redesign',
    description: 'Redesign the onboarding experience to improve user activation rate.',
    priority: 'medium',
    status: 'todo',
    assigneeIds: ['member-1'],
    dueDate: '2026-03-20',
    tags: ['ux', 'design'],
    createdAt: '2026-02-15T14:00:00Z',
    updatedAt: '2026-02-15T14:00:00Z'
  },
  {
    id: 'task-7',
    title: 'Set up CI/CD pipeline',
    description: 'Configure automated testing and deployment pipeline using GitHub Actions.',
    priority: 'high',
    status: 'done',
    assigneeIds: ['member-5'],
    dueDate: '2026-02-18',
    tags: ['devops'],
    createdAt: '2026-02-01T09:00:00Z',
    updatedAt: '2026-02-17T17:00:00Z'
  },
  {
    id: 'task-8',
    title: 'Security audit preparation',
    description: 'Prepare documentation and access logs for upcoming security audit.',
    priority: 'critical',
    status: 'review',
    assigneeIds: ['member-4', 'member-5'],
    dueDate: '2026-02-28',
    tags: ['security'],
    createdAt: '2026-02-08T11:00:00Z',
    updatedAt: '2026-02-22T10:00:00Z'
  },
  {
    id: 'task-9',
    title: 'Mobile app push notifications',
    description: 'Implement push notification feature for the mobile application.',
    priority: 'medium',
    status: 'todo',
    assigneeIds: ['member-2'],
    dueDate: '2026-04-01',
    tags: ['mobile', 'feature'],
    createdAt: '2026-02-20T09:00:00Z',
    updatedAt: '2026-02-20T09:00:00Z'
  },
  {
    id: 'task-10',
    title: 'Update privacy policy',
    description: 'Review and update privacy policy to comply with new regulations.',
    priority: 'low',
    status: 'todo',
    assigneeIds: ['member-4'],
    dueDate: '2026-04-15',
    tags: ['legal'],
    createdAt: '2026-02-22T08:00:00Z',
    updatedAt: '2026-02-22T08:00:00Z'
  }
];

export const initialTeam = [
  {
    id: 'member-1',
    name: 'Ayuba Ibrahim',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    role: 'Lead Designer',
    online: true
  },
  {
    id: 'member-2',
    name: 'Udoka John',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
    role: 'UI/UX Designer',
    online: true
  },
  {
    id: 'member-3',
    name: 'Samson Olorunnisola',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    role: 'Senior Developer',
    online: false
  },
  {
    id: 'member-4',
    name: 'Waziri David',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    role: 'Product Manager',
    online: true
  },
  {
    id: 'member-5',
    name: 'Ahmad Kudu',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    role: 'DevOps Engineer',
    online: false
  }
];

export const columns = [
  { id: 'todo', title: 'To Do' },
  { id: 'inprogress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'done', title: 'Done' }
];

export const priorityConfig = {
  critical: { label: 'Critical', color: '#ef4444' },
  high: { label: 'High', color: '#f97316' },
  medium: { label: 'Medium', color: '#06b6d4' },
  low: { label: 'Low', color: '#10b981' }
};

export const tagColors = {
  design: '#ec4899',
  marketing: '#8b5cf6',
  bug: '#ef4444',
  auth: '#f59e0b',
  feature: '#6366f1',
  ui: '#06b6d4',
  docs: '#64748b',
  performance: '#f97316',
  ux: '#10b981',
  backend: '#3b82f6',
  devops: '#14b8a6',
  security: '#ef4444',
  mobile: '#a855f7',
  legal: '#64748b'
};

