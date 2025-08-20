import { Outlet } from "react-router-dom";
import Nav from "./Nav";

function AppLayout({ onLoginSuccess }) {
  return (
    <div className="dashboard-container">
      <Nav onLoginSuccess={onLoginSuccess} />
      <main className="dashboard-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
