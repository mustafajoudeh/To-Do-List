
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">
      <h1>Welcome to My Todo App</h1>

      <p>
        Organize your daily tasks and stay productive.
      </p>

      <Link to="/todos" className="main-btn">
        Get Started
      </Link>
    </section>
  );
}

export default Home;
