import type { MatchedJob } from "../../../shared/jobTypes";

type JobCardProps = {
  job: MatchedJob;
};

const JobCard = ({ job }: JobCardProps) => {
  return (
    <article className="job-card">
      <div className="job-card-heading">
        <span className="job-company-icon" aria-hidden="true">
          {job.employer_name.charAt(0)}
        </span>
        <p className="job-company">{job.employer_name}</p>
        <span className="job-contract">{job.job_employment_type}</span>
      </div>
      <h3 className="job-title">{job.job_title}</h3>
      <div className="job-details">
        <p>{job.job_location}</p>
        <p>Relevance: {job.relevance_score}/10</p>
      </div>
      <div className="job-actions">
        <button type="button" className="job-apply" disabled>
          Apply
        </button>
        <button type="button" className="job-save" disabled>
          Save job
        </button>
      </div>
    </article>
  );
};

export default JobCard;
import "./JobCard.css";
