
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>My Todo App</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/todos">My Todos</Link>
      </div>
    </nav>
  );
}

export default Navbar;
