import { Calendar, MessageSquare, GripVertical, Trash2, Edit } from 'lucide-react';
import { format, isPast, parseISO } from 'date-fns';
import { useProject } from '../../context/ProjectContext';
import { priorityConfig, tagColors } from '../../utils/mockData';
import PriorityBadge from '../Common/PriorityBadge';
import styles from './TaskCard.module.css';

export default function TaskCard({ task, index }) {
  const { state, dispatch } = useProject();
  const assignees = state.team.filter(m => task.assigneeIds.includes(m.id));
  
  const isOverdue = task.dueDate && isPast(parseISO(task.dueDate));
  
  const handleEdit = (e) => {
    e.stopPropagation();
    dispatch({ type: 'OPEN_MODAL', payload: task });
  };
  
  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch({ type: 'DELETE_TASK', payload: task.id });
    }
  };
  
  return (
    <div 
      className={styles.card}
      style={{ 
        '--priority-color': priorityConfig[task.priority]?.color,
        animationDelay: `${index * 50}ms`
      }}
    >
      <div className={styles.header}>
        <div className={styles.dragHandle}>
          <GripVertical size={16} />
        </div>
        <PriorityBadge priority={task.priority} size="small" />
        <div className={styles.actions}>
          <button className={styles.actionBtn} onClick={handleEdit} title="Edit">
            <Edit size={14} />
          </button>
          <button className={styles.actionBtn} onClick={handleDelete} title="Delete">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      
      <h4 className={styles.title}>{task.title}</h4>
      
      {task.description && (
        <p className={styles.description}>{task.description}</p>
      )}
      
      {task.tags && task.tags.length > 0 && (
        <div className={styles.tags}>
          {task.tags.map(tag => (
            <span 
              key={tag} 
              className={styles.tag}
              style={{ 
                backgroundColor: `${tagColors[tag] || '#6366f1'}20`,
                color: tagColors[tag] || '#6366f1'
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      
      <div className={styles.footer}>
        <div className={styles.assignees}>
          {assignees.slice(0, 3).map((assignee, i) => (
            <img 
              key={assignee.id}
              src={assignee.avatar}
              alt={assignee.name}
              className={styles.avatar}
              style={{ zIndex: 3 - i }}
              title={assignee.name}
            />
          ))}
          {assignees.length > 3 && (
            <span className={styles.moreAssignees}>+{assignees.length - 3}</span>
          )}
        </div>
        
        <div className={styles.meta}>
          {task.dueDate && (
            <span className={`${styles.dueDate} ${isOverdue ? styles.overdue : ''}`}>
              <Calendar size={12} />
              {format(parseISO(task.dueDate), 'MMM d')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

