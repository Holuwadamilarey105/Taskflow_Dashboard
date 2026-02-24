import { LayoutDashboard, Kanban, Users, Settings, Plus } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';
import styles from './Sidebar.module.css';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'board', label: 'Board', icon: Kanban },
  { id: 'team', label: 'Team', icon: Users },
];

export default function Sidebar() {
  const { state, dispatch } = useProject();
  
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <Kanban size={24} />
        </div>
        <span className={styles.logoText}>TaskFlow</span>
      </div>
      
      <button 
        className={styles.newTaskButton}
        onClick={() => dispatch({ type: 'OPEN_MODAL', payload: null })}
      >
        <Plus size={18} />
        <span>New Task</span>
      </button>
      
      <nav className={styles.nav}>
        {navItems.map(item => (
          <button
            key={item.id}
            className={`${styles.navItem} ${state.view === item.id ? styles.active : ''}`}
            onClick={() => dispatch({ type: 'SET_VIEW', payload: item.id })}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className={styles.teamSection}>
        <h3 className={styles.sectionTitle}>Team Members</h3>
        <div className={styles.teamList}>
          {state.team.map(member => (
            <div 
              key={member.id} 
              className={`${styles.teamMember} ${state.assigneeFilter === member.id ? styles.selected : ''}`}
              onClick={() => dispatch({ 
                type: 'SET_ASSIGNEE_FILTER', 
                payload: state.assigneeFilter === member.id ? 'all' : member.id 
              })}
            >
              <div className={styles.avatarWrapper}>
                <img 
                  src={member.avatar} 
                  alt={member.name}
                  className={styles.avatar}
                />
                <span className={`${styles.status} ${member.online ? styles.online : styles.offline}`} />
              </div>
              <span className={styles.memberName}>{member.name}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className={styles.footer}>
        <button className={styles.settingsButton}>
          <Settings size={18} />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}

