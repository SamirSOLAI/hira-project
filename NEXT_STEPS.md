# Hira next steps

Use Hira to practice full-stack skills you can demonstrate in an internship interview. The MVP already turns a natural-language request into ranked job cards. Start with job details, then build a database, authentication and saved jobs. Bring those skills together in an application tracker.

French internship examples from [Daisy](https://www.welcometothejungle.com/fr/companies/daisy/jobs/stage-developpeur-se-full-stack-junior-fin-d-etudes-saas-integration-api-postgresql_paris) and [Visian](https://www.welcometothejungle.com/fr/companies/visian/jobs/1071933f-ed1a-493a-8e94-1308cc46fda1) highlight React, PostgreSQL, API integration, automated testing, Docker and CI/CD. The order below reflects learning value for Hira.

## Top 10 features

| Priority | Feature | Main concepts | Difficulty |
| --- | --- | --- | --- |
| 1 | Job details | Dynamic routes, state, responsive layouts | Easy |
| 2 | Advanced filters | Controlled inputs, URL parameters, pagination | Easy |
| 3 | Database integration | PostgreSQL, Prisma, relational modeling | Medium |
| 4 | Authentication | Sessions, cookies, middleware | Medium |
| 5 | Saved jobs | CRUD, relationships, authorization | Medium |
| 6 | Application tracking | Drag and drop, optimistic updates | Medium |
| 7 | Search optimization | TanStack Query, caching, Redis | Advanced |
| 8 | CV matching | File uploads, PDF processing, privacy | Advanced |
| 9 | Automated testing | Unit, component, API and end-to-end tests | Medium |
| 10 | Deployment and CI/CD | Docker, GitHub Actions, production configuration | Advanced |

## 1. Job details page

- [ ] Make each job title open `/jobs/:jobId` with React Router. Practice dynamic routes, `useParams` and `useNavigate`.
- [ ] Build a responsive detail view with the description, employer, location, employment type, salary when available, posting date and relevance score.
- [ ] Add an Apply link using the original listing URL. Preserve the prompt, filters and result order when going back.
- [ ] Start with jobs in React state. Once storage is available, add `GET /api/jobs/:jobId` so refreshing a detail page works. Handle missing jobs gracefully.

## 2. Advanced search filters

- [ ] Add controlled inputs for salary, contract type, remote work, publication date, minimum relevance and sort order.
- [ ] Use `useSearchParams` to keep filters in the URL, for example `/jobs?location=Paris&contract=INTERN&remote=true`.
- [ ] Decide which filters must reach JSearch and which can run on the displayed results. Filtering seven ranked jobs can hide useful matches that never reached the browser.
- [ ] Add pagination and reset the page when filters change. Check that browser Back restores previous selections.

## 3. Database integration

Use PostgreSQL and Prisma to practice SQL, migrations, primary and foreign keys, indexes and constraints.

- [ ] Model `User`, `Job`, `Application` and `SearchHistory`. Use a `SavedJob` join table for the many-to-many relationship between users and jobs.
- [ ] Give each user many applications and search records. Add a unique constraint on the user and job pair in SavedJob.
- [ ] Decide which external fields to store and for how long, taking the provider's terms into account.
- [ ] Create a migration and seed realistic sample records. Verify that restarting the server preserves them.

## 4. Authentication

- [ ] Implement `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout` and `GET /api/auth/me`.
- [ ] Validate forms on both sides, hash passwords and use server-side sessions with HTTP-only cookies.
- [ ] Use Express middleware to protect endpoints and React Context to share the signed-in user across pages.
- [ ] Test that a session survives refresh and that logout invalidates it. Check ownership separately for each private resource.

## 5. Saved jobs

- [ ] Connect the Save button to `POST /api/favorites` and build a favorites page with `GET /api/favorites`.
- [ ] Support removal with `DELETE /api/favorites/:jobId`. Derive the user ID from the session.
- [ ] Update the UI immediately and roll it back if the request fails. Verify that saving twice produces one record and that users cannot change each other's favorites.

## 6. Application tracking dashboard

Build a Kanban board where users can move applications, add notes and record interview dates.

| Saved | Applied | Interview | Offer | Rejected |
| --- | --- | --- | --- | --- |
| Google | Microsoft | Capgemini | | Amazon |
| Orange | Ubisoft | | | |
| Airbus | | | | |

- [ ] Build reusable columns and cards. Use `useReducer` to manage board changes.
- [ ] Support drag and drop and a keyboard-accessible status selector.
- [ ] Persist changes through `PATCH /api/applications/:id`. Restore the previous position if the update fails.
- [ ] Reload the dashboard and verify that statuses, notes and dates persist.

## 7. Search performance and caching

- [ ] Measure the duration of prompt extraction, JSearch retrieval and Gemini ranking separately.
- [ ] Ask Gemini to return only job IDs and relevance scores. Validate IDs and scores, then merge them with original JSearch records on the server. Compare latency and verify that application URLs stay intact.
- [ ] Add loading, empty and retry states. Prevent duplicate submissions, cancel stale requests and debounce interactive filters.
- [ ] Use TanStack Query for frontend server state. Consider Redis if repeated backend searches account for significant latency. Define cache expiration and keep private results isolated.
- [ ] Repeat the same searches and compare timings, API call counts and match quality.

## 8. CV upload and personalized matching

- [ ] Create a file picker and submit a PDF using `FormData` and `multipart/form-data`.
- [ ] Use upload middleware to enforce size and file-type limits. Handle unreadable PDFs.
- [ ] Extract relevant skills and experience, let users review them and compare the resulting ranking with a prompt-only search.
- [ ] Explain what gets sent to the AI provider. If users choose to save CVs, practice private cloud storage, access controls and deletion.

## 9. Automated testing

Start with the first feature and add coverage as the app grows. Mock Gemini and JSearch for repeatable tests.

| Tool | Practice | Example check |
| --- | --- | --- |
| Vitest | Unit tests | Reject invalid scores and unknown job IDs |
| React Testing Library | Component tests | A failed search displays a retry action |
| Supertest | Express endpoints | Invalid input returns 400 and anonymous saves return 401 |
| Playwright | End-to-end tests | Search, open a job, save it and find it after refresh |

Include a two-account test that proves one user cannot delete another user's favorites.

## 10. Deployment and CI/CD

- [ ] Run the backend and PostgreSQL locally with Docker Compose. Document setup in the README.
- [ ] Configure production secrets, database migrations, logging and monitoring. Keep API keys on the server.
- [ ] Use GitHub Actions to install dependencies, lint, type-check, test and build on pull requests.
- [ ] Deploy passing changes from the main branch. Verify the public URL with a fresh browser session before sharing it with recruiters.

## Recommended development order

| Phase | Focus | Deliverable |
| --- | --- | --- |
| 1 | Frontend fundamentals | Browse details, filter jobs and handle loading, errors and empty results |
| 2 | Backend fundamentals | Sign in and retrieve saved jobs across sessions |
| 3 | Advanced full-stack work | Track applications, measure performance and experiment with CV matching |
| 4 | Engineering practices | Expand test coverage, automate builds and deploy a public demo |

After job details, prioritize the database, authentication and application tracker. Together they give you concrete examples of data modeling, access control and business logic to discuss in interviews.

## Future CV entry

Use this version once the features are implemented. Until then, list only the skills and functionality you can demonstrate.

**Application Web Full-Stack (React, TypeScript, Node.js, Express)**

**Projet** — Plateforme intelligente de recherche et de matching d’offres d’emploi assistée par IA, intégrant un système de suivi des candidatures.

**Réalisation** — Conception d’un workflow combinant Gemini et l’API JSearch pour automatiser la recherche et le classement des offres. Développement d’un espace utilisateur sécurisé, d’un tableau de bord Kanban et d’un système de recommandations personnalisées à partir du CV.

**Compétences clés** — API REST, PostgreSQL, Prisma, authentification, React Router, TanStack Query, Redis, tests automatisés, Docker, CI/CD, Git/GitHub.
