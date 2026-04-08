'use client';

import React, { useState, useEffect } from 'react';
import styles from './MagicalTasks.module.css';

interface Task {
  id: number;
  text: string;
  completed: boolean;
  house: 'gryffindor' | 'slytherin' | 'ravenclaw' | 'hufflepuff';
}

const DEFAULT_TASKS: Task[] = [
  { id: 1, text: '📖 Study for Ancient Runes', completed: false, house: 'ravenclaw' },
  { id: 2, text: '🧪 Gather Herbology Samples', completed: false, house: 'hufflepuff' },
  { id: 3, text: '⚡ Defense Against Dark Arts', completed: false, house: 'gryffindor' },
  { id: 4, text: '🐍 Potions Transfiguration Essay', completed: false, house: 'slytherin' },
  { id: 5, text: '🏰 Attend Quidditch Practice', completed: false, house: 'gryffindor' },
];

export default function MagicalTasks() {
  const [tasks, setTasks] = useState<Task[]>(DEFAULT_TASKS);
  const [newTask, setNewTask] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  // Load tasks from localStorage on mount
  useEffect(() => {
    setIsMounted(true);
    try {
      const savedTasks = localStorage.getItem('magicalTasks');
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      }
    } catch (error) {
      console.error('Failed to load tasks from localStorage:', error);
    }
  }, []);

  // Save tasks to localStorage whenever they change (only after mount)
  useEffect(() => {
    if (isMounted) {
      try {
        localStorage.setItem('magicalTasks', JSON.stringify(tasks));
      } catch (error) {
        console.error('Failed to save tasks to localStorage:', error);
      }
    }
  }, [tasks, isMounted]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([
        ...tasks,
        {
          id: Math.max(...tasks.map(t => t.id), 0) + 1,
          text: newTask,
          completed: false,
          house: ['gryffindor', 'slytherin', 'ravenclaw', 'hufflepuff'][Math.floor(Math.random() * 4)] as any
        }
      ]);
      setNewTask('');
    }
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className={styles.tasksContainer}>
      <div className={styles.header}>
        <h3>📜 MY TASKS</h3>
        <div className={styles.progress}>
          <span className={styles.progressCount}>{completedCount}/{tasks.length}</span>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill} 
              style={{ width: `${(completedCount / tasks.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className={styles.tasksList}>
        {tasks.map(task => (
          <div
            key={task.id}
            className={`${styles.task} ${styles[task.house]} ${task.completed ? styles.completed : ''}`}
            onClick={() => toggleTask(task.id)}
          >
            <div className={styles.taskCheck}>
              {task.completed ? '✓' : '○'}
            </div>
            <span className={styles.taskText}>{task.text}</span>
            <button
              className={styles.deleteBtn}
              onClick={(e) => {
                e.stopPropagation();
                deleteTask(task.id);
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className={styles.addTaskForm}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add new task..."
          className={styles.taskInput}
        />
        <button onClick={addTask} className={styles.addBtn}>
          + Add
        </button>
      </div>
    </div>
  );
}
