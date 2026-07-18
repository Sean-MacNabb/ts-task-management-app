// Validates task form fields and returns any error messages found
import type { NewTask, TaskFormErrors } from "./types";

export function validateTask(task: NewTask): TaskFormErrors {
  const errors: TaskFormErrors = {};

  if (!task.title.trim()) {
    errors.title = "Title is required";
  } else if (task.title.length > 50) {
    errors.title = "Title must be under 50 characters";
  }

  if (!task.description.trim()) {
    errors.description = "Description is required";
  }

  if (!task.dueDate) {
    errors.dueDate = "Due date is required";
  } else if (new Date(task.dueDate) < new Date(new Date().toDateString())) {
    errors.dueDate = "Due date cannot be in the past";
  }

  return errors;
}