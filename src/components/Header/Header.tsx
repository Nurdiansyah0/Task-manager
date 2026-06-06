'use client';

import React from 'react';
import { useTasks } from '@/context/TaskContext';
import styles from './Header.module.css';

interface HeaderProps {
  onAddTask: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAddTask }) => {
  const { view, setView } = useTasks();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.title}>Task Manager Pro</h1>
        
        <div className={styles.actions}>
          <div className={styles.viewToggle}>
            <button 
              type="button"
              className={`${styles.toggleBtn} ${view === 'kanban' ? styles.active : ''}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setView('kanban');
              }}
            >
              Kanban
            </button>
            <button 
              type="button"
              className={`${styles.toggleBtn} ${view === 'list' ? styles.active : ''}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setView('list');
              }}
            >
              List
            </button>
          </div>
          
          <button 
            type="button"
            className={styles.addBtn} 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onAddTask();
            }}
          >
            + Add Task
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
