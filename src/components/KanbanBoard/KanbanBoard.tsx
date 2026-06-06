'use client';

import React from 'react';
import { useTasks } from '@/context/TaskContext';
import { Task, TaskStatus } from '@/types/task';
import TaskCard from '@/components/TaskCard/TaskCard';
import styles from './KanbanBoard.module.css';

interface KanbanBoardProps {
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ onEditTask, onDeleteTask }) => {
  const { tasks, moveTask } = useTasks();

  const columns: { id: TaskStatus; title: string }[] = [
    { id: 'todo', title: 'To Do' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'done', title: 'Done' },
  ];

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter((task) => task.status === status);
  };

  return (
    <div className={styles.board}>
      {columns.map((column) => (
        <div key={column.id} className={styles.column}>
          <div className={styles.columnHeader}>
            <h2 className={styles.columnTitle}>{column.title}</h2>
            <span className={styles.count}>{getTasksByStatus(column.id).length}</span>
          </div>
          
          <div className={styles.taskList}>
            {getTasksByStatus(column.id).map((task) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onEdit={onEditTask} 
                onDelete={onDeleteTask}
                onMove={moveTask}
              />
            ))}
            
            {getTasksByStatus(column.id).length === 0 && (
              <div className={styles.emptyState}>No tasks here</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;
