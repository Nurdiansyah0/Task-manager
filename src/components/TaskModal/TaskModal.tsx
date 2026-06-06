'use client';

import React, { useState, useEffect } from 'react';
import { Task, TaskStatus, Priority } from '@/types/task';
import styles from './TaskModal.module.css';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  editingTask: Task | null;
}

const TaskModal: React.FC<TaskModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave, 
  onUpdate,
  editingTask 
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [priority, setPriority] = useState<Priority>('medium');

  useEffect(() => {
    if (editingTask) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTitle(editingTask.title);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDescription(editingTask.description);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus(editingTask.status);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPriority(editingTask.priority);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTitle('');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDescription('');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus('todo');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPriority('medium');
    }
  }, [editingTask, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingTask) {
      onUpdate(editingTask.id, { title, description, status, priority });
    } else {
      onSave({ title, description, status, priority });
    }
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>{editingTask ? 'Edit Task' : 'New Task'}</h2>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="title">Title</label>
            <input 
              id="title"
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              placeholder="What needs to be done?"
              required
            />
          </div>
          
          <div className={styles.field}>
            <label htmlFor="description">Description</label>
            <textarea 
              id="description"
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              placeholder="Add some details..."
              rows={4}
            />
          </div>
          
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="status">Status</label>
              <select 
                id="status"
                value={status} 
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
              >
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            
            <div className={styles.field}>
              <label htmlFor="priority">Priority</label>
              <select 
                id="priority"
                value={priority} 
                onChange={(e) => setPriority(e.target.value as Priority)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          
          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className={styles.saveBtn}>
              {editingTask ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
