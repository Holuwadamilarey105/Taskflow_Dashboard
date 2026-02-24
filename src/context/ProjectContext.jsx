import { createContext, useContext, useReducer, useEffect } from 'react';
import { initialTasks, initialTeam, columns } from '../utils/mockData';

const ProjectContext = createContext(null);

const initialState = {
  tasks: initialTasks,
  team: initialTeam,
  columns: columns,
  searchQuery: '',
  priorityFilter: 'all',
  assigneeFilter: 'all',
  isModalOpen: false,
  editingTask: null,
  view: 'board'
};

function projectReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK': {
      const newTask = {
        ...action.payload,
        id: `task-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      return {
        ...state,
        tasks: [...state.tasks, newTask],
        isModalOpen: false,
        editingTask: null
      };
    }
    
    case 'UPDATE_TASK': {
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, ...action.payload, updatedAt: new Date().toISOString() }
            : task
        ),
        isModalOpen: false,
        editingTask: null
      };
    }
    
    case 'DELETE_TASK': {
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };
    }
    
    case 'MOVE_TASK': {
      const { taskId, sourceColumn, destinationColumn, sourceIndex, destinationIndex } = action.payload;
      
      const updatedTasks = state.tasks.map(task => {
        if (task.id === taskId) {
          return { ...task, status: destinationColumn, updatedAt: new Date().toISOString() };
        }
        return task;
      });
      
      return {
        ...state,
        tasks: updatedTasks
      };
    }
    
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    
    case 'SET_PRIORITY_FILTER':
      return { ...state, priorityFilter: action.payload };
    
    case 'SET_ASSIGNEE_FILTER':
      return { ...state, assigneeFilter: action.payload };
    
    case 'OPEN_MODAL':
      return { ...state, isModalOpen: true, editingTask: action.payload || null };
    
    case 'CLOSE_MODAL':
      return { ...state, isModalOpen: false, editingTask: null };
    
    case 'SET_VIEW':
      return { ...state, view: action.payload };
    
    default:
      return state;
  }
}

export function ProjectProvider({ children }) {
  const [state, dispatch] = useReducer(projectReducer, initialState);
  
  // Load from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('taskflow_tasks');
    const savedTeam = localStorage.getItem('taskflow_team');
    
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        dispatch({ type: 'LOAD_TASKS', payload: parsedTasks });
      } catch (e) {
        console.error('Failed to parse saved tasks:', e);
      }
    }
  }, []);
  
  // Save to localStorage on changes
  useEffect(() => {
    localStorage.setItem('taskflow_tasks', JSON.stringify(state.tasks));
  }, [state.tasks]);
  
  const filteredTasks = state.tasks.filter(task => {
    const matchesSearch = state.searchQuery === '' ||
      task.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(state.searchQuery.toLowerCase());
    
    const matchesPriority = state.priorityFilter === 'all' ||
      task.priority === state.priorityFilter;
    
    const matchesAssignee = state.assigneeFilter === 'all' ||
      task.assigneeIds.includes(state.assigneeFilter);
    
    return matchesSearch && matchesPriority && matchesAssignee;
  });
  
  const getTasksByColumn = (columnId) => {
    return filteredTasks.filter(task => task.status === columnId);
  };
  
  const getProgressStats = () => {
    const total = state.tasks.length;
    const done = state.tasks.filter(t => t.status === 'done').length;
    const inProgress = state.tasks.filter(t => t.status === 'inprogress').length;
    const review = state.tasks.filter(t => t.status === 'review').length;
    const todo = state.tasks.filter(t => t.status === 'todo').length;
    
    return {
      total,
      done,
      inProgress,
      review,
      todo,
      completionRate: total > 0 ? Math.round((done / total) * 100) : 0
    };
  };
  
  const getTasksForMember = (memberId) => {
    return state.tasks.filter(task => task.assigneeIds.includes(memberId));
  };
  
  const value = {
    state,
    dispatch,
    filteredTasks,
    getTasksByColumn,
    getProgressStats,
    getTasksForMember
  };
  
  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
}

