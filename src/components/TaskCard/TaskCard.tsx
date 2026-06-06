'use client';

import React from 'react';
import { Task } from '@/types/task';
import styles from './TaskCard.module.css';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onMove?: (id: string, status: Task['status']) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onMove }) => {
  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return 'var(--secondary)';
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span 
          className={styles.priority} 
          style={{ backgroundColor: `${getPriorityColor(task.priority)}15`, color: getPriorityColor(task.priority) }}
        >
          {task.priority}
        </span>
        <div className={styles.actions}>
          <button onClick={() => onEdit(task)} className={styles.actionBtn} title="Edit">✎</button>
          <button onClick={() => onDelete(task.id)} className={styles.actionBtn} title="Delete">×</button>
        </div>
      </div>
      
      <h3 className={styles.title}>{task.title}</h3>
      <p className={styles.description}>{task.description}</p>
      
      <div className={styles.footer}>
        <span className={styles.date}>
          {new Date(task.updatedAt).toLocaleDateString()}
        </span>
        
        {onMove && (
          <select 
            className={styles.moveSelect}
            value={task.status}
            onChange={(e) => onMove(task.id, e.target.value as Task['status'])}
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
