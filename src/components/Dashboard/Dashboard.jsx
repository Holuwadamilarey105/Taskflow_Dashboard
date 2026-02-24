import { TrendingUp, CheckCircle, Clock, ListTodo, AlertTriangle } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';
import ProgressRing from '../Common/ProgressRing';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const { state, getProgressStats } = useProject();
  const stats = getProgressStats();
  
  const statCards = [
    {
      label: 'Total Tasks',
      value: stats.total,
      icon: ListTodo,
      color: 'var(--primary)',
      bgColor: 'var(--primary-dim)'
    },
    {
      label: 'Completed',
      value: stats.done,
      icon: CheckCircle,
      color: 'var(--accent-success)',
      bgColor: 'rgba(16, 185, 129, 0.15)'
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      icon: Clock,
      color: 'var(--accent-warning)',
      bgColor: 'rgba(245, 158, 11, 0.15)'
    },
    {
      label: 'To Do',
      value: stats.todo,
      icon: AlertTriangle,
      color: 'var(--accent-info)',
      bgColor: 'rgba(6, 182, 212, 0.15)'
    }
  ];
  
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Dashboard</h2>
        <p className={styles.subtitle}>Track your project's progress</p>
      </div>
      
      <div className={styles.statsGrid}>
        {statCards.map((stat, index) => (
          <div 
            key={stat.label} 
            className={styles.statCard}
            style={{ 
              animationDelay: `${index * 100}ms`,
              '--stat-color': stat.color,
              '--stat-bg': stat.bgColor
            }}
          >
            <div className={styles.statIcon}>
              <stat.icon size={24} />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className={styles.progressSection}>
        <div className={styles.progressCard}>
          <h3 className={styles.progressTitle}>
            <TrendingUp size={20} />
            Project Progress
          </h3>
          <div className={styles.progressContent}>
            <ProgressRing 
              progress={stats.completionRate} 
              size={140} 
              strokeWidth={12}
              color="var(--primary)"
            />
            <div className={styles.progressDetails}>
              <div className={styles.progressItem}>
                <span className={styles.progressDot} style={{ backgroundColor: 'var(--accent-info)' }} />
                <span className={styles.progressLabel}>To Do</span>
                <span className={styles.progressCount}>{stats.todo}</span>
              </div>
              <div className={styles.progressItem}>
                <span className={styles.progressDot} style={{ backgroundColor: 'var(--accent-warning)' }} />
                <span className={styles.progressLabel}>In Progress</span>
                <span className={styles.progressCount}>{stats.inProgress}</span>
              </div>
              <div className={styles.progressItem}>
                <span className={styles.progressDot} style={{ backgroundColor: 'var(--accent-primary)' }} />
                <span className={styles.progressLabel}>Review</span>
                <span className={styles.progressCount}>{stats.review}</span>
              </div>
              <div className={styles.progressItem}>
                <span className={styles.progressDot} style={{ backgroundColor: 'var(--accent-success)' }} />
                <span className={styles.progressLabel}>Done</span>
                <span className={styles.progressCount}>{stats.done}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.activityCard}>
          <h3 className={styles.progressTitle}>Recent Activity</h3>
          <div className={styles.activityList}>
            {state.tasks
              .slice()
              .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
              .slice(0, 5)
              .map((task, index) => (
                <div 
                  key={task.id} 
                  className={styles.activityItem}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className={styles.activityDot} />
                  <div className={styles.activityContent}>
                    <span className={styles.activityTitle}>{task.title}</span>
                    <span className={styles.activityStatus}>
                      Moved to {state.columns.find(c => c.id === task.status)?.title}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

