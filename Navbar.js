import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const loggedIn = localStorage.getItem("loggedIn");

  const logout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/login");
  };

  return (
    <div style={{ padding: 10 }}>
      <Link to="/">Home</Link> | <Link to="/cart">Cart</Link>

      {loggedIn ? (
        <>
          <span style={{ marginLeft: 10 }}>{user?.email}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <Link to="/login">
          <button>Login</button>
        </Link>
      )}
    </div>
  );
}
