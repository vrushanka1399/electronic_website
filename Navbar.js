import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  const logout = () => {
    localStorage.removeItem("user");
    alert("Logged out");
    navigate("/login");
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/category/earbuds">Categories</Link>
      </div>

      <h2>ElectroShop</h2>

      <div className="nav-right">
        <Link to="/cart">Cart</Link>

        {!user ? (
          <Link to="/login">
            <button>Login</button>
          </Link>
        ) : (
          <>
            <span style={{ marginRight: 10 }}>{user}</span>
            <button onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </div>
  );
}
