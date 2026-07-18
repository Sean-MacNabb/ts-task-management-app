import { useState } from "react";
import { Link } from "react-router-dom";
import { useTasks } from "./TaskContext";
import { validateTask } from "./validation";
import type { NewTask, TaskStatus, TaskFormErrors } from "./types";

export default function Dashboard() {
  const { tasks, addTask, deleteTask } = useTasks();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("To Do");
  const [dueDate, setDueDate] = useState("");

  const [errors, setErrors] = useState<TaskFormErrors>({});

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newTask: NewTask = { title, description, status, dueDate };
    const validationErrors = validateTask(newTask);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    addTask(newTask);
    setTitle("");
    setDescription("");
    setStatus("To Do");
    setDueDate("");
    setErrors({});
  }

  return (
    <div className="page">
      <h1>Task Dashboard</h1>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div>
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            {errors.title && <p className="error-text">{errors.title}</p>}
          </div>

          <div>
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            {errors.description && (
              <p className="error-text">{errors.description}</p>
            )}
          </div>

          <div>
            <label>Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>

          <div>
            <label>Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
            {errors.dueDate && <p className="error-text">{errors.dueDate}</p>}
          </div>

          <button type="submit">Add Task</button>
        </form>
      </div>

      <ul className="task-list">
        {tasks.length === 0 && <p>No tasks yet — add one above.</p>}
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <span>
              <Link to={`/task/${task.id}`}>{task.title}</Link>
              <span className="status-badge">{task.status}</span>
            </span>
            <button className="danger" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}