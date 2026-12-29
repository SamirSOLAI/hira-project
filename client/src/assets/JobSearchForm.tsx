import { useState } from "react";
import type { JobMatchingResults, MatchedJob } from "../../../shared/jobTypes";
import { useLocation } from "react-router";

type JobSearchFormProps = {
  setJobs: React.Dispatch<React.SetStateAction<MatchedJob[]>>;
};

type SearchResponse = {
  matchedJobs: JobMatchingResults;
};

const JobSearchForm = ({ setJobs }: JobSearchFormProps) => {
  const { state } = useLocation();
  const [prompt, setPrompt] = useState<string>(
    typeof state?.prompt === "string" ? state.prompt : "",
  );

  async function handlePrompt() {
    if (prompt.length < 4) {
      return;
    }

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error("Search failed");
      }
      const data = (await response.json()) as SearchResponse;
      console.log(data);
      setJobs(data.matchedJobs.jobs);
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <main className="search-page">
      <p className="search-eyebrow">A smarter way to find your next role</p>
      <h1>Describe the job you are looking for</h1>
      <form
        className="search-bar"
        onSubmit={(event) => {
          event.preventDefault();
          handlePrompt();
        }}
      >
        <label htmlFor="job-description">
          What does your next chapter look like?
        </label>
        <textarea
          id="job-description"
          name="description"
          rows={2}
          value={prompt}
          onChange={(event) => {
            setPrompt(event.currentTarget.value);
          }}
          placeholder="A developer internship in Paris, using Java or JavaScript..."
        />
        <div className="search-toolbar">
          <span className="ai-caption">
            <span className="ai-badge">AI</span> You describe. We find the fit.
          </span>
          <button
            type="submit"
            aria-label="Find matching jobs"
            title="Find matching jobs"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 19V5m-6 6 6-6 6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </form>
      <p id="search-hint" className="search-hint">
        Your skills, preferred location, salary, dealbreakers. Make it yours.
      </p>
    </main>
  );
};

export default JobSearchForm;
