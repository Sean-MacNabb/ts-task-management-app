import { useState } from "react";
import { useAuth } from "./AuthContext";

export default function Login() {
  const { isAuthenticated, user, login, logout } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    login(name, email);
  }

  if (isAuthenticated && user) {
    return (
      <div className="page login-box">
        <h1>Welcome, {user.name}</h1>
        {user.picture && <img src={user.picture} alt="Profile" width={60} />}
        <p>{user.email}</p>
        <button className="secondary" onClick={logout}>
          Log Out
        </button>
      </div>
    );
  }

  return (
    <div className="page login-box">
      <h1>Task Manager</h1>
      <p>Please log in to manage your tasks.</p>
      <form onSubmit={handleLogin}>
        <div>
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <button type="submit">Log In</button>
      </form>
    </div>
  );
}