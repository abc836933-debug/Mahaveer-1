import axios from "axios";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Newsevents() {
  const [eventslist, setEventslist] = useState([]);
  const [selectedYear, setSelectedYear] = useState(null);

  useEffect(() => {
    displayallnewsevents();
  }, []);

  function displayallnewsevents() {
    axios
      .get("http://localhost:8080/displayallnewsevents")
      .then((res) => {
        setEventslist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Failed to load events");
      });
  }

  // Extract unique years and sort descending
  const years = [...new Set(eventslist.map((event) => event.year))].sort(
    (a, b) => b - a
  );

  // Filter events based on selected year
  const filteredEvents = selectedYear
    ? eventslist.filter((event) => event.year === selectedYear)
    : [];

  return (
    <section className="min-h-screen py-16 px-6 bg-gradient-to-b from-blue-50 to-white">
      {/* Title */}
      <motion.h1
        className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-10 drop-shadow-md"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-[#53629E]">News & Events</span>
      </motion.h1>

      {/* Subtext */}
      <motion.p
        className="text-center text-gray-700 text-lg max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Select a year to explore the memorable events, cultural programs, and milestones.
      </motion.p>

      {/* Year Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {years.map((year) => (
          <motion.button
            key={year}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedYear(year)}
            className={`px-6 py-2 rounded-full font-semibold shadow-md transition ${
              selectedYear === year
                ? "bg-blue-700 text-white"
                : "bg-white text-blue-700 border border-blue-700 hover:bg-blue-100"
            }`}
          >
            {year}
          </motion.button>
        ))}
      </div>

      {/* Back Button */}
      {selectedYear && (
        <div className="text-center mb-8">
          <button
            onClick={() => setSelectedYear(null)}
            className="px-5 py-2 bg-gray-200 hover:bg-gray-300 rounded-full text-gray-700 font-medium shadow-sm"
          >
            ← Back to All Years
          </button>
        </div>
      )}

      {/* Events Table */}
      {selectedYear ? (
        filteredEvents.length > 0 ? (
          <div className="overflow-x-auto max-w-5xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-200">
            <table className="min-w-full text-center border-collapse">
              <thead className="bg-[#473472] text-white">
                <tr>
                  <th className="py-3 px-4 border-b">Sl. No</th>
                  <th className="py-3 px-4 border-b">Description</th>
                  <th className="py-3 px-4 border-b">Event Date</th>
                  <th className="py-3 px-4 border-b">Year</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map((item, index) => (
                  <tr
                    key={index}
                    className="hover:bg-blue-50 transition duration-200"
                  >
                    <td className="py-3 px-4 border-b">{index + 1}</td>
                    <td className="py-3 px-4 border-b text-justify">{item.description}</td>
                    <td className="py-3 px-4 border-b">
                    {new Date(item.eventdate).toLocaleDateString("en-GB")}
                    </td>

                    <td className="py-3 px-4 border-b font-semibold text-blue-700">
                      {item.year}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-gray-600 text-lg mt-10">
            No events found for {selectedYear}.
          </p>
        )
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-gray-600 text-lg mt-10"
        >
          Please select a year to view events.
        </motion.div>
      )}
    </section>
  );
}
