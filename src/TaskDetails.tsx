import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTasks } from "./TaskContext";
import { validateTask } from "./validation";
import type { TaskStatus, TaskFormErrors, NewTask } from "./types";

export default function TaskDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tasks, updateTask, deleteTask } = useTasks();

  const task = tasks.find((t) => t.id === id);

  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? "To Do");
  const [dueDate, setDueDate] = useState(task?.dueDate ?? "");

  const [errors, setErrors] = useState<TaskFormErrors>({});

  if (!task) {
    return (
      <div className="page">
        <p>Task not found.</p>
        <button className="secondary" onClick={() => navigate("/")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();

    const updated: NewTask = { title, description, status, dueDate };
    const validationErrors = validateTask(updated);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    updateTask(task!.id, updated);
    setErrors({});
    setIsEditing(false);
  }

  function handleDelete() {
    deleteTask(task!.id);
    navigate("/");
  }

  if (isEditing) {
    return (
      <div className="page">
        <div className="card">
          <h1>Edit Task</h1>
          <form onSubmit={handleSave}>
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
              {errors.dueDate && (
                <p className="error-text">{errors.dueDate}</p>
              )}
            </div>

            <button type="submit">Save Changes</button>
            <button
              type="button"
              className="secondary"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card">
        <h1>{task.title}</h1>
        <p>
          Status: <span className="status-badge">{task.status}</span>
        </p>
        <p>Description: {task.description}</p>
        <p>Due: {task.dueDate}</p>
        <p>Created: {new Date(task.createdAt).toLocaleString()}</p>

        <button onClick={() => setIsEditing(true)}>Edit</button>
        <button className="danger" onClick={handleDelete}>
          Delete
        </button>
        <button className="secondary" onClick={() => navigate("/")}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}