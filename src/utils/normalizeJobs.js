export const normalizeJobs = (jobs, source) => {
return jobs.map(job => ({
id: `${source}-${job.id || job.slug}`,
title: job.title || job.job_title,
company: job.company?.display_name || job.company_name,
location: job.location?.display_name || job.candidate_required_location,
url: job.redirect_url || job.url,
source,
}));
};