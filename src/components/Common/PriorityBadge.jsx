import { priorityConfig } from '../../utils/mockData';
import styles from './PriorityBadge.module.css';

export default function PriorityBadge({ priority, size = 'medium', showLabel = true }) {
  const config = priorityConfig[priority] || priorityConfig.medium;
  
  return (
    <span 
      className={`${styles.badge} ${styles[size]}`}
      style={{ 
        '--priority-color': config.color,
        backgroundColor: `${config.color}20`,
        color: config.color
      }}
    >
      <span className={styles.dot} style={{ backgroundColor: config.color }} />
      {showLabel && <span>{config.label}</span>}
    </span>
  );
}

