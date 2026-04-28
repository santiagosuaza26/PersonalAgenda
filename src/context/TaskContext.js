import React, { createContext, useState, useCallback, useMemo, useEffect } from 'react';

// 1. Create the Context
export const TaskContext = createContext();

// 2. Create the Provider
export const TaskProvider = ({ children }) => {
  // HOOK 1: useState - Manage the list of tasks
  const [tasks, setTasks] = useState([]);

  // HOOK 2: useEffect - Simulate fetching data or logging changes
  useEffect(() => {
    console.log('Tasks list updated:', tasks.length);
    // You could fetch from an API here
  }, [tasks]);

  // HOOK 3: useCallback - Memoize the addTask function
  const addTask = useCallback((newTask) => {
    setTasks((prevTasks) => [
      ...prevTasks,
      { ...newTask, id: Date.now().toString() },
    ]);
  }, []);

  // HOOK 4: useCallback - Memoize the deleteTask function
  const deleteTask = useCallback((taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  }, []);

  // NEW: useCallback - Function to clear all tasks
  const clearTasks = useCallback(() => {
    setTasks([]);
  }, []);

  // NEW: useCallback - Function to update an existing task
  const updateTask = useCallback((updatedTask) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  }, []);

  // HOOK 5: useMemo - Memoize a computed value (Total tasks)
  const totalTasks = useMemo(() => {
    return tasks.length;
  }, [tasks]);

  // Context value to be shared
  const value = {
    tasks,
    totalTasks,
    addTask,
    deleteTask,
    clearTasks,
    updateTask,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};
