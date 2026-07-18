import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TaskProvider } from "./TaskContext";
import { AuthProvider, useAuth } from "./AuthContext";
import Dashboard from "./Dashboard";
import TaskDetails from "./TaskDetails";
import Login from "./Login";

// Small inner component so it can access useAuth() —
// useAuth only works INSIDE AuthProvider, not in App itself
function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <Login />
      {/* Only show the task routes once the user is logged in */}
      {isAuthenticated && (
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/task/:id" element={<TaskDetails />} />
        </Routes>
      )}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TaskProvider>
    </AuthProvider>
  );
}