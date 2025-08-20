import { useNavigate, NavLink } from "react-router-dom";

function Nav({ onLoginSuccess }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("authToken");
    localStorage.removeItem("userPhone");
    if (onLoginSuccess) {
      onLoginSuccess(false);
    }
    navigate("/");
  };

  return (
    <nav className="dashboard-nav">
      <div className="nav-brand">
        <h2>Stock Basket</h2>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div style={{ display: "flex", gap: "20px" }}>
          <NavLink to="/dashboard" style={{ color: "white" }}>
            Dashboard
          </NavLink>
          <NavLink to="/profile" style={{ color: "white" }}>
            Profile
          </NavLink>
        </div>
        {/* Right side (logout button) */}
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Nav;
