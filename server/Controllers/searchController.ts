import type { Request, Response } from "express";
import {
  jobMatching,
  structurePrompt,
  type JobSearchSpecs,
} from "../services/geminiAPI.js";
import { jobRetrieval } from "../services/jSearchAPI.js";
import type { JobMatchingResults } from "../../shared/jobTypes.js";

export const searchController = async (req: Request, res: Response) => {
  const userPrompt: string = req.body.prompt;

  // structurer le prompt du user avec API gemini
  const structuredPrompt: JobSearchSpecs | undefined =
    await structurePrompt(userPrompt);

  //  requette à JSearch APi pour récuperer des offres
  const jobsObject = await jobRetrieval(structuredPrompt!);
  const jobs = jobsObject.data.jobs;

  // filtrage et matching finale en comparant le prompt aux offres d'emploi reçus
  const matchedJobs: JobMatchingResults = await jobMatching(jobs, userPrompt);
  res.status(200).json({
    matchedJobs,
    // JSearch: jobs,
    // structuredPrompt,
  });
  console.log(req.body);
};
