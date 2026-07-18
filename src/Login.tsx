import { useAuth0 } from "@auth0/auth0-react";
import type { AppUser } from "./types";

export default function Login() {
  const { isAuthenticated, user, loginWithRedirect, logout } = useAuth0();

  const signup = () =>
    loginWithRedirect({ authorizationParams: { screen_hint: "signup" } });

  const handleLogout = () =>
    logout({ logoutParams: { returnTo: window.location.origin } });

  // Narrow Auth0's loose user object down to our own AppUser shape
  const appUser: AppUser | undefined = user
    ? { name: user.name, email: user.email, picture: user.picture }
    : undefined;

  if (isAuthenticated && appUser) {
    return (
      <div className="page login-box">
        <h1>Welcome, {appUser.name}</h1>
        {appUser.picture && (
          <img src={appUser.picture} alt="Profile" width={60} />
        )}
        <p>{appUser.email}</p>
        <button className="secondary" onClick={handleLogout}>
          Log Out
        </button>
      </div>
    );
  }

  return (
    <div className="page login-box">
      <h1>Task Manager</h1>
      <p>Please log in to manage your tasks.</p>
      <button onClick={signup}>Sign Up</button>
      <button className="secondary" onClick={() => loginWithRedirect()}>
        Log In
      </button>
    </div>
  );
}