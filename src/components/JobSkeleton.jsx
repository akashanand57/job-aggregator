import { motion } from "framer-motion";

const JobSkeleton = () => {
  return (
    <motion.div
      animate={{ opacity: [0.4, 0.7, 0.4] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
      className="bg-white rounded-xl p-5 shadow space-y-3"
    >
      <div className="h-4 w-3/4 bg-gray-200 rounded" />
      <div className="h-3 w-1/2 bg-gray-200 rounded" />
      <div className="h-3 w-1/3 bg-gray-200 rounded" />
    </motion.div>
  );
};

export default JobSkeleton;
