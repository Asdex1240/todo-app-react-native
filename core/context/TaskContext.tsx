import { Task } from "@/presentation/tasks/interfaces/task.interface";
import { createContext, useContext, useState } from "react";
interface Props {
  tasks: Task[];
  addTask: (task: Task) => void;
  removeTask: (id: string) => void;
}

const TaskContext = createContext<Props>({
  tasks: [],
  addTask: () => {},
  removeTask: () => {},
})

export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (task: Task) => {
    setTasks((prev) => [...prev, task])
  }

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter(task => task.id !== id));
  }

  return (
    <TaskContext.Provider value={{ tasks, addTask, removeTask }} >
      {children}
    </TaskContext.Provider>
  )
}

export const useTasks = () => useContext(TaskContext);
