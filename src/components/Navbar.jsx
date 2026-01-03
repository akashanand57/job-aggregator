import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBriefcase, FaBookmark } from "react-icons/fa";
import { motion } from "framer-motion";

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent cursor-pointer" onClick={()=> navigate("/")}>
          JobHunt
        </h1>

        <div className="flex gap-6 text-sm font-medium">
          <Link
            to="/"
            className={`flex items-center gap-2 ${
              pathname === "/" ? "text-indigo-600" : ""
            }`}
          >
            <FaBriefcase /> Jobs
          </Link>

          <Link
            to="/saved"
            className={`flex items-center gap-2 ${
              pathname === "/saved" ? "text-indigo-600" : ""
            }`}
          >
            <FaBookmark /> Saved
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
