import axios from "axios";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Alumni() {
  const [aluminilist, setAluminilist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    displayAlumni();
  }, []);

  function displayAlumni() {
    axios
      .get("http://localhost:8080/displayalumini")
      .then((res) => setAluminilist(res.data))
      .catch((err) =>
        toast.error(err.response?.data || "Failed to load alumni")
      )
      .finally(() => setLoading(false));
  }

  return (
    <section className="min-h-screen py-16 px-6 bg-gradient-to-b from-blue-50 to-white">
      {/* ====== Header ====== */}
      <motion.div
        className="flex flex-col items-center justify-center mb-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center gap-3 text-[#53629E]">
          <h1 className="text-3xl md:text-4xl font-bold drop-shadow-md">
            Alumni
          </h1>
        </div>
        <p className="text-center text-gray-700 text-lg max-w-2xl mt-4">
          Explore the journeys of our proud alumni — their success stories and
          contributions reflect the values and vision of our institution.
        </p>
      </motion.div>

      {/* ====== Alumni Grid ====== */}
      {loading ? (
        <div className="text-center text-gray-600 text-lg mt-20">
          Loading alumni...
        </div>
      ) : aluminilist.length === 0 ? (
        <div className="text-center text-gray-600 text-lg mt-20">
          No alumni records found.
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {aluminilist.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="overflow-hidden rounded-2xl shadow-md bg-white border-2 hover:shadow-2xl hover:border-[#473472] transition duration-300 flex flex-col items-center text-center p-6"
            >
              {/* ====== Rounded Image ====== */}
              <div className="w-40 h-40 rounded-full overflow-hidden shadow-md mb-4 border-2 border-[#473472]">
                <img
                  src={item.pic || "/default-avatar.jpg"}
                  alt={item.alumininame}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  onError={(e) => (e.target.src = "/default-avatar.jpg")}
                />
              </div>

              {/* ====== Alumni Details ====== */}
              <h2 className="text-xl font-bold text-[#473472] mb-1">
                {item.alumininame}
              </h2>
              <p className="text-lg font-semibold text-gray-600 mb-2">
                {item.position}
              </p>
              <p className="text-sm text-gray-500 text-justify leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}
