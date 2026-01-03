import { motion, AnimatePresence } from "framer-motion";
import { FaTrash, FaExternalLinkAlt } from "react-icons/fa";

const SavedJobs = ({ jobs, onRemove }) => {
  return (
    <AnimatePresence>
      <div className="grid md:grid-cols-2 gap-6">
        {jobs.map(job => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.02 }}
            className="relative bg-white rounded-xl shadow-lg p-6 border"
          >
            <h3 className="font-semibold text-lg">{job.title}</h3>
            <p className="text-sm text-gray-600">{job.company}</p>

            <div className="flex justify-between items-center mt-4">
              <a
                href={job.url}
                target="_blank"
                rel="noreferrer"
                className="text-indigo-600 flex items-center gap-1 text-sm"
              >
                Apply <FaExternalLinkAlt size={12} />
              </a>

              <button
                onClick={() => onRemove(job.id)}
                className="text-red-500 hover:scale-110 transition"
                title="Remove job"
              >
                <FaTrash />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </AnimatePresence>
  );
};

export default SavedJobs;
