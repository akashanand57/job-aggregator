import { motion } from "framer-motion";

const Filters = ({ filters, setFilters }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-xl shadow p-5 mb-6 grid md:grid-cols-3 gap-4"
    >
      <input
        type="text"
        placeholder="Role (Frontend, Backend...)"
        value={filters.role}
        onChange={e =>
          setFilters({ ...filters, role: e.target.value })
        }
        className="border rounded px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
      />

      <input
        type="text"
        placeholder="Location"
        value={filters.location}
        onChange={e =>
          setFilters({ ...filters, location: e.target.value })
        }
        className="border rounded px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
      />

      <select
        value={filters.level}
        onChange={e =>
          setFilters({ ...filters, level: e.target.value })
        }
        className="border rounded px-3 py-2"
      >
        <option value="">Experience</option>
        <option value="junior">Junior</option>
        <option value="mid">Mid</option>
        <option value="senior">Senior</option>
      </select>
    </motion.div>
  );
};

export default Filters;
