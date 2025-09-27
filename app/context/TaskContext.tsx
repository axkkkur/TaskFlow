"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Task, User, Label } from '@/types';

interface TaskContextType {
  // State
  tasks: Task[];
  users: User[];
  labels: Label[];
  loading: boolean;
  searchQuery: string;
  groupBy: 'none' | 'person' | 'label';

  // Actions
  setSearchQuery: (query: string) => void;
  setGroupBy: (groupBy: 'none' | 'person' | 'label') => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => Promise<void>;
  updateTask: (id: number, task: Partial<Task>) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  refreshTasks: () => Promise<void>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskProviderProps {
  children: ReactNode;
}

export function TaskProvider({ children }: TaskProviderProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [labels, setLabels] = useState<Label[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [groupBy, setGroupBy] = useState<'none' | 'person' | 'label'>('none');

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [tasksRes, usersRes, labelsRes] = await Promise.all([
          fetch('/api/tasks'),
          fetch('/api/users'),
          fetch('/api/labels')
        ]);

        const [tasksData, usersData, labelsData] = await Promise.all([
          tasksRes.json(),
          usersRes.json(),
          labelsRes.json()
        ]);

        setTasks(tasksData.tasks || []);
        setUsers(usersData.users || []);
        setLabels(labelsData.labels || []);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const refreshTasks = async () => {
    try {
      const response = await fetch('/api/tasks');
      const data = await response.json();
      setTasks(data.tasks || []);
    } catch (error) {
      console.error('Failed to refresh tasks:', error);
    }
  };

  const addTask = async (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        throw new Error('Failed to create task');
      }

      await refreshTasks();
    } catch (error) {
      console.error('Failed to add task:', error);
      throw error;
    }
  };

  const updateTask = async (id: number, updates: Partial<Task>) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        throw new Error('Failed to update task');
      }

      await refreshTasks();
    } catch (error) {
      console.error('Failed to update task:', error);
      throw error;
    }
  };

  const deleteTask = async (id: number) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete task');
      }

      await refreshTasks();
    } catch (error) {
      console.error('Failed to delete task:', error);
      throw error;
    }
  };

  const contextValue: TaskContextType = {
    tasks,
    users,
    labels,
    loading,
    searchQuery,
    groupBy,
    setSearchQuery,
    setGroupBy,
    addTask,
    updateTask,
    deleteTask,
    refreshTasks,
  };

  return (
    <TaskContext.Provider value={contextValue}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within TaskProvider');
  }
  return context;
};
