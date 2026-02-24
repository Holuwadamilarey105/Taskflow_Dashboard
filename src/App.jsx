import { Filter, Bell, User } from 'lucide-react';
import { ProjectProvider, useProject } from './context/ProjectContext';
import Sidebar from './components/Sidebar/Sidebar';
import Board from './components/Board/Board';
import TeamView from './components/Team/TeamView';
import Dashboard from './components/Dashboard/Dashboard';
import TaskModal from './components/Modal/TaskModal';
import SearchBar from './components/Common/SearchBar';
import Button from './components/Common/Button';
import { priorityConfig } from './utils/mockData';
import './App.css';

function AppContent() {
  const { state, dispatch } = useProject();
  
  const renderView = () => {
    switch (state.view) {
      case 'dashboard':
        return <Dashboard />;
      case 'board':
        return <Board />;
      case 'team':
        return <TeamView />;
      default:
        return <Dashboard />;
    }
  };
  
  return (
    <div className="app">
      <Sidebar />
      
      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <SearchBar />
          </div>
          
          <div className="header-right">
            <div className="filter-group">
              <Filter size={16} />
              <select
                value={state.priorityFilter}
                onChange={(e) => dispatch({ type: 'SET_PRIORITY_FILTER', payload: e.target.value })}
                className="filter-select"
              >
                <option value="all">All Priorities</option>
                {Object.entries(priorityConfig).map(([key, config]) => (
                  <option key={key} value={key}>{config.label}</option>
                ))}
              </select>
            </div>
            
            <button className="icon-button">
              <Bell size={20} />
              <span className="notification-badge">3</span>
            </button>
            
            <button className="icon-button user-button">
              <User size={20} />
            </button>
          </div>
        </header>
        
        <div className="content">
          {renderView()}
        </div>
      </main>
      
      <TaskModal />
    </div>
  );
}

export default function App() {
  return (
    <ProjectProvider>
      <AppContent />
    </ProjectProvider>
  );
}

