import type { MatchedJob } from "../../../shared/jobTypes";
import JobCard from "./jobCard";

type ListingsProps = {
  jobs: MatchedJob[];
};

const Listings = ({ jobs }: ListingsProps) => {
  return (
    <section className="job-listings" aria-labelledby="listings-title">
      <div className="listings-heading">
        <h2 id="listings-title">Explore opportunities</h2>
        <span>{jobs.length} sample jobs</span>
      </div>
      <p className="listings-note">
        Fictional listings for preview. Apply and save are coming later.
      </p>
      <div className="job-grid">
        {jobs.map((job) => (
          <JobCard key={job.job_id} job={job} />
        ))}
      </div>
    </section>
  );
};

export default Listings;
