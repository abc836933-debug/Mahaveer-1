import axios from "axios";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Facilities()
 {
  const [facilitylist, setFacilitylist] = useState([]);

  useEffect(() => {
    displayallfacilities();
  }, []);

  function displayallfacilities() {
    axios
      .get("http://localhost:8080/displayallfacilities")
      .then((res) => {
        setFacilitylist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
    <section className="min-h-screen py-16 px-6">
      {/* Title Section */}
      <motion.h1
        className="text-3xl md:text-4xl font-bold text-center text-indigo-700 mb-4 drop-shadow-md"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-[#53629E]">Facilities</span>
      </motion.h1>

      {/* Subtext */}
      <motion.p
        className="text-center text-gray-700 text-lg max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        We take pride in our students and staff who have consistently demonstrated
        excellence in academics, innovation, and co-curricular activities.
      </motion.p>

      {/* Facility Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {facilitylist.map((item, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl 
                       transform hover:scale-105 transition duration-500 hover:border-2 hover:border-[#53629E]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ y: -5 }}
          >
            <div className="relative group">
              <img
                src={item.pic}
                alt={item.facilityname}
                className="w-full h-56 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 
                              transition duration-500 flex items-center justify-center text-white 
                              text-lg font-semibold">
                {item.facilityname}
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#473472] mb-2 text-center">{item.facilityname}</h3>
              <p className="text-gray-600 text-justify">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
