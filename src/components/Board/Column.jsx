import { Plus } from 'lucide-react';
import { Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';
import { useProject } from '../../context/ProjectContext';
import styles from './Column.module.css';

const columnColors = {
  todo: 'var(--accent-info)',
  inprogress: 'var(--accent-warning)',
  review: 'var(--accent-primary)',
  done: 'var(--accent-success)'
};

export default function Column({ column, tasks }) {
  const { dispatch } = useProject();
  
  const handleAddTask = () => {
    dispatch({ type: 'OPEN_MODAL', payload: null });
  };
  
  return (
    <div className={styles.column}>
      <div className={styles.header}>
        <div className={styles.titleWrapper}>
          <span 
            className={styles.indicator} 
            style={{ backgroundColor: columnColors[column.id] }}
          />
          <h3 className={styles.title}>{column.title}</h3>
          <span className={styles.count}>{tasks.length}</span>
        </div>
        <button className={styles.addButton} onClick={handleAddTask}>
          <Plus size={18} />
        </button>
      </div>
      
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`${styles.taskList} ${snapshot.isDraggingOver ? styles.draggingOver : ''}`}
          >
            {tasks.length === 0 ? (
              <div className={styles.emptyState}>
                <p>No tasks yet</p>
                <button onClick={handleAddTask}>
                  <Plus size={14} />
                  <span>Add a task</span>
                </button>
              </div>
            ) : (
              tasks.map((task, index) => (
                <TaskCard key={task.id} task={task} index={index} />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}

