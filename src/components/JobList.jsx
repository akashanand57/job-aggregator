import JobCard from "./JobCard";


const JobList = ({ jobs, onSave }) => (
<div className="grid md:grid-cols-2 gap-4">
{jobs.map(job => (
<JobCard key={job.id} job={job} onSave={onSave} />
))}
</div>
);


export default JobList;