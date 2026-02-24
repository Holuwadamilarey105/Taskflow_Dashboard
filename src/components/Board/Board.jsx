import { DragDropContext } from '@hello-pangea/dnd';
import Column from './Column';
import { useProject } from '../../context/ProjectContext';
import styles from './Board.module.css';

export default function Board() {
  const { state, getTasksByColumn, dispatch } = useProject();
  
  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    
    if (!destination) return;
    
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }
    
    dispatch({
      type: 'MOVE_TASK',
      payload: {
        taskId: draggableId,
        sourceColumn: source.droppableId,
        destinationColumn: destination.droppableId,
        sourceIndex: source.index,
        destinationIndex: destination.index
      }
    });
  };
  
  return (
    <div className={styles.board}>
      <DragDropContext onDragEnd={handleDragEnd}>
        {state.columns.map(column => (
          <Column 
            key={column.id} 
            column={column} 
            tasks={getTasksByColumn(column.id)}
          />
        ))}
      </DragDropContext>
    </div>
  );
}

