# Task Management App (TypeScript + React)

A task management application built with **React** and **TypeScript**, demonstrating type-safe state management, the Context API, form validation, and an authentication pattern modeled after Auth0.

## Overview

This app lets a user log in, then create, view, edit, and delete tasks from a central dashboard. It was built as a bootcamp project focused on applying TypeScript fundamentals to a real-world React application rather than on visual design.

## Features

- **Task Dashboard** — view all tasks, create new ones, and delete existing ones from a single page.
- **Task Details Page** — click into any task to see its full details, with an inline edit mode to update it.
- **Task Creation & Editing** — both flows share the same validation logic and are fully typed.
- **Authentication Pattern** — a login/logout flow with typed user data, gating access to the dashboard until the user is "logged in." This mimics the shape and behavior of Auth0's SDK (`isAuthenticated`, `user`, `login`, `logout`) using local React state instead of a live Auth0 tenant, so the project can run without any third-party account setup.
- **Form Validation** — required fields, character limits, and due-date checks, with inline error messages.

## Tech Stack

- **React** (Vite + `react-ts` template)
- **TypeScript** — interfaces, union types, and utility types (`Omit`, `Partial`) used throughout
- **React Router** — client-side routing between the dashboard and task detail pages
- **Context API** — two independent global stores: one for tasks, one for auth state

## Project Structure

```
src/
├── types.ts          # Shared TypeScript interfaces and type aliases
├── TaskContext.tsx   # Global task state (Context API) + add/update/delete logic
├── AuthContext.tsx   # Global auth state (Context API) + login/logout logic
├── validation.ts     # Task form validation logic
├── Dashboard.tsx      # Task list, creation form, delete actions
├── TaskDetails.tsx    # Single-task view and edit form
├── Login.tsx           # Login/logout UI, gates access to the dashboard
├── App.tsx              # Routes + provider setup
├── main.tsx              # App entry point
└── index.css              # Global styling
```

## TypeScript Highlights

- `TaskStatus` — a union type (`"To Do" | "In Progress" | "Done"`) that restricts task status to valid values at compile time.
- `Task` / `NewTask` — `NewTask` is derived from `Task` using `Omit<Task, "id" | "createdAt">`, so task-creation and full-task shapes stay in sync without duplicating fields.
- `TaskFormErrors` — an interface with optional keys, used to represent per-field validation error messages.
- `AppUser` — a narrower, app-specific type for user data, standing in for what Auth0's user object would provide.
- `Partial<Task>` — used in `updateTask` so a task can be updated with only the fields that changed.

## Running the Project

```bash
npm install
npm run dev
```

Then open the local dev server URL shown in your terminal (typically `http://localhost:5173`).