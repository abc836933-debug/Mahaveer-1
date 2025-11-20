import axios from "axios";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Teachingstaffs() {
  const [staffslist, setStaffslist] = useState([]);

  useEffect(() => {
    displayallstaffs();
  }, []);

  function displayallstaffs() {
    axios
      .get("http://localhost:8080/displayallstaffs")
      .then((res) => {
        setStaffslist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
    <section className="min-h-screen py-16 px-6 bg-gradient-to-b from-[#E8F0FF] to-[#F9FBFF]">
      
      {/* Title */}
      <motion.h1
        className="text-3xl md:text-4xl font-bold text-center text-[#304674] mb-4 drop-shadow-md"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Teaching  <span className="text-orange-400">Staffs</span>
      </motion.h1>

      {/* Subtext */}
      <motion.p
        className="text-center text-gray-700 text-lg max-w-3xl mx-auto mb-12 leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Our management and faculty members are the pillars of our institution — inspiring excellence, fostering creativity, and nurturing future leaders.
      </motion.p>

      {/* Top Images */}
      <div className="flex justify-center items-center my-10 relative overflow-hidden">
        {/* Left Image */}
        <motion.img
          src="https://www.openeducationportal.com/wp-content/uploads/2025/07/Nursery-Teacher-Training-Course-in-India.webp"
          alt="left"
          className="w-80 h-50 rounded-l-lg m-3 border-2 border-[#473472] transition-opacity duration-500 hover:opacity-80 shadow-lg"
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />

        {/* Right Image */}
        <motion.img
          src="https://teachertrainingmumbai.com/blog/wp-content/uploads/2022/06/419.webp"
          alt="right"
          className="w-92 h-80 rounded-r-lg transition-opacity border-2 border-[#473472] duration-500 hover:opacity-80 shadow-lg"
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </div>

      {/* Staff Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14 max-w-5xl mx-auto text-center">
        {staffslist.map((item, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl 
                       border-2 hover:border-[#473472] transform hover:scale-105 
                       transition duration-500"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ y: -8 }}
          >
            {/* Card Top Image Section */}
            <div className="relative bg-gradient-to-b from-indigo-100 to-white py-6">
              <div className="flex justify-center">
                <motion.img
                  src={item.pic}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-full border-2 border-[#87BAC3] 
                             shadow-lg transform transition duration-500 hover:scale-110"
                />
              </div>
            </div>

            {/* Card Bottom Info */}
            <div className="p-4">
              <h3 className="text-xl font-bold text-[#473472] mb-2">{item.name}</h3>

              <p className="text-[#444] font-semibold text-lg mb-1 bg-[#EEF2FF] inline-block px-4 py-1 rounded-full shadow-sm">
                {item.designation}
              </p>

              <p className="text-gray-600 text-base mt-2 italic">{item.qualification}</p>

              <div className="mt-5 w-20 h-1 bg-gradient-to-r from-[#5C6BC0] to-[#9FA8DA] mx-auto rounded-full"></div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quote Section */}
      <motion.div
        className="mt-20 text-center bg-white/90 backdrop-blur-sm rounded-xl p-8 max-w-3xl mx-auto shadow-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        <p className="italic text-[#3E2E8C] text-xl font-semibold">
          “A great teacher is not the one who gives you answers, but the one who inspires you to find them.”
        </p>
      </motion.div>

    </section>
  );
}
