import { useState } from "react";
import type { MatchedJob } from "../../../shared/jobTypes";
import "../App.css";
import JobSearchForm from "../assets/JobSearchForm";
import Listings from "../assets/listings";

const SearchPage = () => {
  const [jobs, setJobs] = useState<MatchedJob[]>([]);

  return (
    <>
      <JobSearchForm setJobs={setJobs} />
      <Listings jobs={jobs} />
    </>
  );
};

export default SearchPage;
