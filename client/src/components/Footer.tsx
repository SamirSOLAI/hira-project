import { Link } from "react-router";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Hira</span>
      <nav aria-label="Footer">
        <Link to="/">Home</Link>
        <Link to="/discover">Find jobs</Link>
      </nav>
    </footer>
  );
}
