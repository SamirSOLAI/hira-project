import { useState } from "react";
import type { MatchedJob } from "../../shared/jobTypes";
import "./App.css";
import Header from "./assets/header/header";
import JobSearchForm from "./assets/JobSearchForm";
import Listings from "./assets/listings";

function App() {
  const [jobs, setJobs] = useState<MatchedJob[]>([]);

  return (
    <>
      <Header />
      <JobSearchForm setJobs={setJobs} />
      <Listings jobs={jobs} />
      <button
        onClick={async () => {
          const response = await fetch("/api/v1/test");
          const data = await response.json();
          console.log(data);
        }}
      >
        test the backend
      </button>
    </>
  );
}

export default App;
