import SavedJobs from "../components/SavedJobs";
import { useLocalStorage } from "../hooks/useLocalStorage";
import toast from "react-hot-toast";

const Saved = () => {
  const [savedJobs, setSavedJobs] = useLocalStorage("savedJobs", []);

  const handleRemove = id => {
    setSavedJobs(savedJobs.filter(job => job.id !== id));
    toast.success("Job removed from saved");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-100">
      <main className="max-w-7xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6 text-indigo-700">
          Saved Jobs
        </h1>

        {savedJobs.length === 0 ? (
          <p className="text-center text-gray-500 mt-20">
            You haven’t saved any jobs yet ⭐
          </p>
        ) : (
          <SavedJobs jobs={savedJobs} onRemove={handleRemove} />
        )}
      </main>
    </div>
  );
};

export default Saved;
