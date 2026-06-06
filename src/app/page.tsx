'use client';

import React, { useState } from 'react';
import Header from '@/components/Header/Header';
import KanbanBoard from '@/components/KanbanBoard/KanbanBoard';
import ListView from '@/components/ListView/ListView';
import TaskModal from '@/components/TaskModal/TaskModal';
import { useTasks } from '@/context/TaskContext';
import { Task } from '@/types/task';
import styles from './page.module.css';

export default function Home() {
  const { view, addTask, updateTask, deleteTask, tasks } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleAddTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleDeleteTask = (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
    }
  };

  // Add some sample tasks if the list is empty and it's the first time
  React.useEffect(() => {
    if (tasks.length === 0) {
      const sampleTasks = [
        { title: 'Project Research', description: 'Gather requirements for the new task manager prototype.', status: 'done' as const, priority: 'high' as const },
        { title: 'UI Design', description: 'Create mockups using Vanilla CSS variables.', status: 'in-progress' as const, priority: 'medium' as const },
        { title: 'Implement CRUD', description: 'Set up context and local storage persistence.', status: 'todo' as const, priority: 'medium' as const },
        { title: 'Testing', description: 'Verify all features work across different screen sizes.', status: 'todo' as const, priority: 'low' as const },
      ];
      sampleTasks.forEach(task => addTask(task));
    }
  }, [addTask, tasks.length]); // Dependencies added to satisfy lint

  return (
    <div className={styles.wrapper}>
      <Header onAddTask={handleAddTask} />
      
      <main className={styles.main}>
        <div className={styles.container}>
          {view === 'kanban' ? (
            <KanbanBoard onEditTask={handleEditTask} onDeleteTask={handleDeleteTask} />
          ) : (
            <ListView onEditTask={handleEditTask} onDeleteTask={handleDeleteTask} />
          )}
        </div>
      </main>

      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={addTask}
        onUpdate={updateTask}
        editingTask={editingTask}
      />
    </div>
  );
}
