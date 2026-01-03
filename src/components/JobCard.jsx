import { motion } from "framer-motion";
import {
  FaBuilding,
  FaMapMarkerAlt,
  FaBookmark,
  FaExternalLinkAlt,
} from "react-icons/fa";

const JobCard = ({ job, onSave }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-xl shadow-lg p-6 border hover:shadow-xl"
    >
      <h2 className="text-lg font-semibold mb-2">{job.title}</h2>

      <div className="text-sm text-gray-600 space-y-1">
        <p className="flex items-center gap-2">
          <FaBuilding /> {job.company}
        </p>
        <p className="flex items-center gap-2">
          <FaMapMarkerAlt /> {job.location}
        </p>
        <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-indigo-100 text-indigo-700">
          {job.source}
        </span>
      </div>

      <div className="flex justify-between items-center mt-5">
        <a
          href={job.url}
          target="_blank"
          rel="noreferrer"
          className="text-indigo-600 flex items-center gap-1 text-sm"
        >
          Apply <FaExternalLinkAlt size={12} />
        </a>

        <button
          onClick={() => onSave(job)}
          className="text-purple-600 hover:scale-110 transition"
          title="Save job"
        >
          <FaBookmark />
        </button>
      </div>
    </motion.div>
  );
};

export default JobCard;
