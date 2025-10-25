import React from "react";
import "./index.css";
import Welcome from "./pages/Welcome";
import RoleSelect from "./pages/RoleSelect";
import Register from "./pages/Register";
import Login from "./pages/Login";
import TouristDashboard from "./pages/TouristDashboard";
import AuthorityDashboard from "./pages/AuthorityDashboard";

export default function App() {
  const [page, setPage] = React.useState("welcome");
  const [role, setRole] = React.useState(null);
  const [mode, setMode] = React.useState(null); // "register" or "login"
  const [token, setToken] = React.useState(null);

  const handleWelcome = (choice) => {
    setMode(choice);
    setPage("role");
  };

  const handleRole = (r) => {
    setRole(r);
    if (mode === "register") setPage("register");
    else setPage("login");
  };

  const handleRegister = () => setPage("login");

  const handleLoginSuccess = (tok, userRole) => {
    setToken(tok);
    if (userRole === "tourist") setPage("tDashboard");
    else setPage("aDashboard");
  };

  return (
    <div className="app">
      {page === "welcome" && <Welcome onChoose={handleWelcome} />}

      {page === "role" && (
        <RoleSelect onChoose={handleRole} onBack={() => setPage("welcome")} />
      )}

      {page === "register" && (
        <Register
          role={role}
          onRegister={handleRegister}
          onBack={() => setPage("role")}
        />
      )}

      {page === "login" && (
        <Login
          role={role}
          onLogin={handleLoginSuccess}
          onBack={() => setPage("role")}
        />
      )}

      {page === "tDashboard" && (
        <TouristDashboard token={token} onBack={() => setPage("login")} />
      )}

      {page === "aDashboard" && (
        <AuthorityDashboard token={token} onBack={() => setPage("login")} />
      )}
    </div>
  );
}
