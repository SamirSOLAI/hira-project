import { Link } from "react-router";
import "./Header.css";

const Header = () => {
  return (
    <header className="site-header">
      <nav className="header-nav" aria-label="Main navigation">
        <Link className="header-logo" to="/" aria-label="Hira homepage">
          Hira
          <span className="header-logo-dot" aria-hidden="true">
            .
          </span>
        </Link>
        <div className="header-links">
          <Link className="header-link" to="/">
            Homepage
          </Link>
          <Link className="header-link" to="/discover">
            Find jobs
          </Link>
          <Link className="header-link" to="/signin">
            Sign in
          </Link>
          <Link className="header-link" to="/signup">
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
