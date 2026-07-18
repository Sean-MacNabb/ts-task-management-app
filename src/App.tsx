// Wires together routing, task state, and Auth0-gated access
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { TaskProvider } from "./TaskContext";
import Dashboard from "./Dashboard";
import TaskDetails from "./TaskDetails";
import Login from "./Login";

export default function App() {
  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) return <p>Loading...</p>;

  return (
    <TaskProvider>
      <BrowserRouter>
        <Login />
        {isAuthenticated && (
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/task/:id" element={<TaskDetails />} />
          </Routes>
        )}
      </BrowserRouter>
    </TaskProvider>
  );
}