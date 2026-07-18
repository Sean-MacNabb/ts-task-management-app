// Central location for all TS interfaces and type aliases

// TASK TYPES

// Restricts status to 3 values so typos get caught at compile tme
export type TaskStatus = "To Do" | "In Progress" | "Done";

// The shape every Task object in the app must match
export interface Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    dueDate: string;
    createdAt: string;
}

// New tasks don't have id/createdAt yet -> created by the app
export type NewTask = Omit<Task, "id" | "createdAt">;

// FORM VALIDATION TYPES

// Optional keys that are only present if that field has a validation error
export interface TaskFormErrors {
    title?: string;
    description?: string;
    dueDate?: string;
}

// AUTH0 USER TYPE

// Different than Auth0's default
export interface AppUser {
    name?: string;
    email?: string;
    picture?: string;
}