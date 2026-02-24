import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';
import { priorityConfig } from '../../utils/mockData';
import styles from './MemberCard.module.css';

export default function MemberCard({ member, tasks, animationDelay }) {
  const { state, dispatch } = useProject();
  
  const isSelected = state.assigneeFilter === member.id;
  
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const inProgressTasks = tasks.filter(t => t.status === 'inprogress').length;
  const todoTasks = tasks.filter(t => t.status === 'todo').length;
  
  const handleClick = () => {
    dispatch({ 
      type: 'SET_ASSIGNEE_FILTER', 
      payload: isSelected ? 'all' : member.id 
    });
  };
  
  return (
    <div 
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      style={{ animationDelay: `${animationDelay}ms` }}
      onClick={handleClick}
    >
      <div className={styles.header}>
        <div className={styles.avatarWrapper}>
          <img 
            src={member.avatar} 
            alt={member.name}
            className={styles.avatar}
          />
          <span className={`${styles.status} ${member.online ? styles.online : styles.offline}`} />
        </div>
        <div className={styles.info}>
          <h3 className={styles.name}>{member.name}</h3>
          <span className={styles.role}>{member.role}</span>
        </div>
      </div>
      
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statValue}>{tasks.length}</span>
          <span className={styles.statLabel}>Total</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue} style={{ color: 'var(--accent-success)' }}>
            {completedTasks}
          </span>
          <span className={styles.statLabel}>Done</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue} style={{ color: 'var(--accent-warning)' }}>
            {inProgressTasks}
          </span>
          <span className={styles.statLabel}>In Progress</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue} style={{ color: 'var(--accent-info)' }}>
            {todoTasks}
          </span>
          <span className={styles.statLabel}>To Do</span>
        </div>
      </div>
      
      {tasks.length > 0 && (
        <div className={styles.taskList}>
          {tasks.slice(0, 3).map(task => (
            <div key={task.id} className={styles.taskItem}>
              <span 
                className={styles.priorityDot}
                style={{ backgroundColor: priorityConfig[task.priority]?.color }}
              />
              <span className={styles.taskTitle}>{task.title}</span>
              {task.status === 'done' && <CheckCircle size={14} className={styles.doneIcon} />}
              {task.status === 'inprogress' && <Clock size={14} className={styles.progressIcon} />}
            </div>
          ))}
          {tasks.length > 3 && (
            <span className={styles.moreTasks}>+{tasks.length - 3} more tasks</span>
          )}
        </div>
      )}
    </div>
  );
}

