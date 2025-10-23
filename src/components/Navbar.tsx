import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>📝 Blog Manager</h2>
      <div className="menu">
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
          Trang chủ
        </NavLink>
        <NavLink to="/create" className={({ isActive }) => (isActive ? "active" : "")}>
          Viết bài
        </NavLink>
      </div>
    </nav>
  );
}
