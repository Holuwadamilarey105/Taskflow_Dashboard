import { useProject } from '../../context/ProjectContext';
import MemberCard from './MemberCard';
import styles from './TeamView.module.css';

export default function TeamView() {
  const { state, getTasksForMember, dispatch } = useProject();
  
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Team Members</h2>
        <p className={styles.subtitle}>View and manage your team</p>
      </div>
      
      <div className={styles.grid}>
        {state.team.map((member, index) => (
          <MemberCard 
            key={member.id} 
            member={member} 
            tasks={getTasksForMember(member.id)}
            animationDelay={index * 100}
          />
        ))}
      </div>
      
      {state.assigneeFilter !== 'all' && (
        <button 
          className={styles.clearFilter}
          onClick={() => dispatch({ type: 'SET_ASSIGNEE_FILTER', payload: 'all' })}
        >
          Clear filter
        </button>
      )}
    </div>
  );
}

