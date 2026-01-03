import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import Filters from "../components/Filters";
import JobList from "../components/JobList";
import JobSkeleton from "../components/JobSkeleton";
import { fetchArbeitnowJobs } from "../api/arbeitnow";
import { useLocalStorage } from "../hooks/useLocalStorage";

const MIN_LOADING_TIME = 600; // prevents skeleton flicker
const JOBS_PER_PAGE = 10;

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({
    role: "",
    location: "",
    level: "",
  });
  const [saved, setSaved] = useLocalStorage("savedJobs", []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  /* ---------------- FETCH JOBS ---------------- */

  useEffect(() => {
    const loadJobs = async () => {
      setLoading(true);
      setError("");
      setPage(1);

      const startTime = Date.now();

      const results = await Promise.allSettled([
        axios.get("/api/adzuna", {
          params: {
            role: filters.role,
            location: filters.location,
          },
        }),
        axios.get("/api/remotive"),
        fetchArbeitnowJobs(),
      ]);

      const normalizedJobs = [];

      // 🔹 Adzuna
      if (
        results[0].status === "fulfilled" &&
        Array.isArray(results[0].value?.data?.results)
      ) {
        normalizedJobs.push(
          ...results[0].value.data.results.map(j => ({
            id: `adzuna-${j.id}`,
            title: j.title,
            company: j.company.display_name,
            location: j.location.display_name,
            url: j.redirect_url,
            source: "Adzuna",
          }))
        );
      }

      // 🔹 Remotive
      if (
        results[1].status === "fulfilled" &&
        Array.isArray(results[1].value?.data?.jobs)
      ) {
        normalizedJobs.push(
          ...results[1].value.data.jobs.map(j => ({
            id: `remotive-${j.id}`,
            title: j.title,
            company: j.company_name,
            location: j.candidate_required_location,
            url: j.url,
            source: "Remotive",
          }))
        );
      }

      // 🔹 Arbeitnow
      if (
        results[2].status === "fulfilled" &&
        Array.isArray(results[2].value)
      ) {
        normalizedJobs.push(
          ...results[2].value.map(j => ({
            id: `arbeitnow-${j.slug}`,
            title: j.title,
            company: j.company_name,
            location: j.location,
            url: j.url,
            source: "Arbeitnow",
          }))
        );
      }

      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_LOADING_TIME - elapsed);

      setTimeout(() => {
        setJobs(normalizedJobs);
        setLoading(false);

        if (normalizedJobs.length === 0) {
          setError("No jobs found. Try changing filters.");
        }
      }, remaining);
    };

    loadJobs();
  }, [filters.role, filters.location]);

  /* ---------------- CLIENT-SIDE FILTERING ---------------- */

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const roleMatch = filters.role
        ? job.title.toLowerCase().includes(filters.role.toLowerCase())
        : true;

      const locationMatch = filters.location
        ? job.location.toLowerCase().includes(filters.location.toLowerCase())
        : true;

      const levelMatch = filters.level
        ? job.title.toLowerCase().includes(filters.level.toLowerCase())
        : true;

      return roleMatch && locationMatch && levelMatch;
    });
  }, [jobs, filters]);

  /* ---------------- PAGINATION ---------------- */

  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE);

  const paginatedJobs = useMemo(() => {
    const start = (page - 1) * JOBS_PER_PAGE;
    return filteredJobs.slice(start, start + JOBS_PER_PAGE);
  }, [filteredJobs, page]);

  /* ---------------- UI ---------------- */

  return (
    <div className="max-w-7xl mx-auto px-4 pb-10">
      <Filters filters={filters} setFilters={setFilters} />

      {/* 1️⃣ Skeleton */}
      {loading && (
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <JobSkeleton key={i} />
          ))}
        </div>
      )}

      {/* 2️⃣ Error */}
      {!loading && error && (
        <p className="text-center text-red-500 mt-10 text-lg">
          {error}
        </p>
      )}

      {/* 3️⃣ Jobs */}
      {!loading && !error && (
        <>
          <JobList
            jobs={paginatedJobs}
            onSave={job => setSaved([...saved, job])}
          />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-10">
              <button
                disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
              >
                Prev
              </button>

              <span className="font-medium">
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page === totalPages}
                onClick={() => setPage(p => p + 1)}
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
