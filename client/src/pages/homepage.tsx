import { Link } from "react-router";
import landscape from "../assets/landscape.svg";
import "./Homepage.css";

const examples = [
  ["Engineering", "I want a React internship in Paris where I can learn TypeScript."],
  ["Design", "Find me a junior product design role in Lyon with a hybrid schedule."],
  ["Marketing", "I’m looking for a remote content marketing job in France."],
];

const Homepage = () => {
  return (
    <main className="home">
      <section className="home-hero">
        <div>
          <p className="home-label">AI-powered job search</p>
          <h1>Find work that<br /><em>fits you.</em></h1>
          <p className="home-intro">
            Describe your ideal job in your own words. Hira finds openings and
            ranks them by how closely they match your priorities.
          </p>
          <Link className="home-start" to="/discover">
            Find jobs <span aria-hidden="true">→</span>
          </Link>
        </div>
        <img src={landscape} alt="" width="520" height="420" />
      </section>
      <section className="home-examples">
        <h2>Try a sample search</h2>
        <p>Pick a starting point and edit it before you search.</p>
        <div className="home-grid">
          {examples.map(([field, prompt]) => (
            <Link key={field} to="/discover" state={{ prompt }}>
              <strong>{field} <span aria-hidden="true">↗</span></strong>
              “{prompt}”
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Homepage;
