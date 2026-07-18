import { createContext, useContext, useState, type ReactNode } from "react";
import type { Task, NewTask } from "./types";

// Shape of everything the context will expose to
interface TaskContextType {
    tasks: Task[];
    addTask: (task: NewTask) => void;
    updateTask: (id: string, updates: Partial<Task>) => void;
    deleteTask: (id: string) => void;
}

// The actual context object — starts undefined until a Provider sets it
const TaskContext = createContext<TaskContextType | undefined>(undefined);

// Provider component — wraps the app and holds the real state
export function TaskProvider({ children }: { children: ReactNode }) {
    // Typed useState — tasks is always Task[], never anything else
    const [tasks, setTasks] = useState<Task[]>([]);

    // Adds a new task, generating id + createdAt automatically
    function addTask(task: NewTask) {
        const newTask: Task = {
        ...task,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        };
    setTasks((prev) => [...prev, newTask]);
    }

    // Updates an existing task by id, merging in only the changed fields
    function updateTask(id: string, updates: Partial<Task>) {
        setTasks((prev) =>
            prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
        );
    }

    // Removes a task by id
    function deleteTask(id: string) {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    }

    return (
        <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask }}>
        {children}
        </TaskContext.Provider>
    );
}

// Custom hook — lets components use useTasks() instead of useContext(TaskContext) everywhere
export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
}