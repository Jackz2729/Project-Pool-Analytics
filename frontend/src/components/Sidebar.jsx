import { NavLink } from "react-router-dom";
import "./Sidebar.css";

import { useNavigate } from "react-router-dom";

const Sidebar = () => {

  const navigate = useNavigate();

  const menu = [
    { path: "/", label: "🏠 Home" },
    { path: "/verify", label: "✉ Verify Email" },
    { path: "/submit", label: "📤 Submit Project" },
    { path: "/projects", label: "📂 Browse Projects" },
    { path: "/dashboard", label: "📊 Dashboard" }
  ];

  const handleLogout = () => {

  localStorage.removeItem(
    "verified_name"
  );

  localStorage.removeItem(
    "verified_email"
  );

  navigate("/");
};

  return (
    <div className="sidebar">
      <h2>Project Pool</h2>

      {menu.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className="sidebar-link"
        >
          {item.label}
        </NavLink>
      ))}

     {localStorage.getItem("verified_email") && (
  <button
    className="logout-btn"
    onClick={handleLogout}
  >
    Logout
  </button>
)}
    </div>

    
  );
};

export default Sidebar;