import { useState, useEffect } from 'react';
import { X, Calendar, Tag, Users } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';
import { priorityConfig } from '../../utils/mockData';
import Button from '../Common/Button';
import styles from './TaskModal.module.css';

export default function TaskModal() {
  const { state, dispatch } = useProject();
  const isEditing = !!state.editingTask;
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'todo',
    assigneeIds: [],
    dueDate: '',
    tags: []
  });
  
  const [tagInput, setTagInput] = useState('');
  
  useEffect(() => {
    if (state.editingTask) {
      setFormData({
        title: state.editingTask.title || '',
        description: state.editingTask.description || '',
        priority: state.editingTask.priority || 'medium',
        status: state.editingTask.status || 'todo',
        assigneeIds: state.editingTask.assigneeIds || [],
        dueDate: state.editingTask.dueDate || '',
        tags: state.editingTask.tags || []
      });
    }
  }, [state.editingTask]);
  
  const handleClose = () => {
    dispatch({ type: 'CLOSE_MODAL' });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) return;
    
    if (isEditing) {
      dispatch({
        type: 'UPDATE_TASK',
        payload: {
          ...formData,
          id: state.editingTask.id
        }
      });
    } else {
      dispatch({
        type: 'ADD_TASK',
        payload: formData
      });
    }
  };
  
  const toggleAssignee = (memberId) => {
    setFormData(prev => ({
      ...prev,
      assigneeIds: prev.assigneeIds.includes(memberId)
        ? prev.assigneeIds.filter(id => id !== memberId)
        : [...prev.assigneeIds, memberId]
    }));
  };
  
  const addTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!formData.tags.includes(tagInput.trim().toLowerCase())) {
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, tagInput.trim().toLowerCase()]
        }));
      }
      setTagInput('');
    }
  };
  
  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };
  
  if (!state.isModalOpen) return null;
  
  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>{isEditing ? 'Edit Task' : 'Create New Task'}</h2>
          <button className={styles.closeButton} onClick={handleClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              type="text"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter task title"
              required
            />
          </div>
          
          <div className={styles.field}>
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter task description"
              rows={3}
            />
          </div>
          
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                value={formData.priority}
                onChange={e => setFormData({ ...formData, priority: e.target.value })}
              >
                {Object.entries(priorityConfig).map(([key, config]) => (
                  <option key={key} value={key}>{config.label}</option>
                ))}
              </select>
            </div>
            
            <div className={styles.field}>
              <label htmlFor="status">Status</label>
              <select
                id="status"
                value={formData.status}
                onChange={e => setFormData({ ...formData, status: e.target.value })}
              >
                {state.columns.map(col => (
                  <option key={col.id} value={col.id}>{col.title}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className={styles.field}>
            <label htmlFor="dueDate">
              <Calendar size={14} />
              Due Date
            </label>
            <input
              id="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
            />
          </div>
          
          <div className={styles.field}>
            <label>
              <Users size={14} />
              Assignees
            </label>
            <div className={styles.assignees}>
              {state.team.map(member => (
                <button
                  key={member.id}
                  type="button"
                  className={`${styles.assignee} ${formData.assigneeIds.includes(member.id) ? styles.selected : ''}`}
                  onClick={() => toggleAssignee(member.id)}
                >
                  <img src={member.avatar} alt={member.name} />
                  <span>{member.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div className={styles.field}>
            <label>
              <Tag size={14} />
              Tags
            </label>
            <div className={styles.tagsInput}>
              {formData.tags.map(tag => (
                <span key={tag} className={styles.tag}>
                  {tag}
                  <button type="button" onClick={() => removeTag(tag)}>×</button>
                </span>
              ))}
              <input
                type="text"
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={addTag}
                placeholder="Add tag (press Enter)"
              />
            </div>
          </div>
          
          <div className={styles.actions}>
            <Button variant="secondary" onClick={handleClose} type="button">
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {isEditing ? 'Save Changes' : 'Create Task'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

