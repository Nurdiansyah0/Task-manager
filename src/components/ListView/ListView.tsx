'use client';

import React from 'react';
import { useTasks } from '@/context/TaskContext';
import { Task } from '@/types/task';
import styles from './ListView.module.css';

interface ListViewProps {
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

const ListView: React.FC<ListViewProps> = ({ onEditTask, onDeleteTask }) => {
  const { tasks, moveTask } = useTasks();

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return 'var(--secondary)';
    }
  };

  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Last Updated</th>
            <th className={styles.actionsHeader}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} className={styles.row}>
              <td className={styles.titleCell}>
                <div className={styles.taskTitle}>{task.title}</div>
                <div className={styles.taskDesc}>{task.description}</div>
              </td>
              <td>
                <select 
                  className={`${styles.statusBadge} ${styles[task.status]}`}
                  value={task.status}
                  onChange={(e) => moveTask(task.id, e.target.value as Task['status'])}
                >
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </td>
              <td>
                <span 
                  className={styles.priorityDot} 
                  style={{ backgroundColor: getPriorityColor(task.priority) }}
                ></span>
                {task.priority}
              </td>
              <td className={styles.dateCell}>
                {new Date(task.updatedAt).toLocaleDateString()}
              </td>
              <td className={styles.actionsCell}>
                <button onClick={() => onEditTask(task)} className={styles.iconBtn}>✎</button>
                <button onClick={() => onDeleteTask(task.id)} className={styles.iconBtn}>×</button>
              </td>
            </tr>
          ))}
          
          {tasks.length === 0 && (
            <tr>
              <td colSpan={5} className={styles.emptyCell}>
                No tasks available. Create one to get started!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ListView;
