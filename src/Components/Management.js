import axios from "axios";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaUsersCog } from "react-icons/fa";
import { toast } from "react-toastify";

export default function Management() {
  const [managementlist, setManagementlist] = useState([]);

  useEffect(() => {
    displaymanagement();
  }, []);

  function displaymanagement() {
    axios
      .get("http://localhost:8080/displaymanagement")
      .then((res) => {
        setManagementlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
    <section className="min-h-screen py-16 px-6 bg-gradient-to-b from-[#E8F0FF] to-[#F9FBFF]">
      
      {/* Title */}
      <motion.h1
        className="text-3xl md:text-4xl font-bold text-center text-[#304674] mb-12 drop-shadow-lg tracking-wide"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Management
      </motion.h1>

      {/* Main Box */}
      <motion.div
        className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-12 border border-gray-200"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        {/* Description */}
        <motion.p
          className="text-lg text-gray-700 leading-relaxed text-center md:text-justify"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Mahaveer Vidya Mandir, Srirampura, operates under the
          <span className="font-semibold text-[#304674]"> Sree Jain Education Society (R)</span>.  
          The society ensures quality education, values and holistic development.
        </motion.p>

        {/* Highlight Box */}
        <motion.div
          className="mt-10 bg-[#F1F5FF] border-l-4 border-[#304674] p-5 rounded-lg shadow-sm flex items-start gap-4"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <FaUsersCog className="text-[#304674] text-4xl mt-1" />
          <div>
            <h3 className="text-xl font-bold text-[#304674] mb-2">
              Dedicated Trust & Leadership
            </h3>
            <p className="text-gray-700">
              Experienced leaders ensure discipline, academic excellence and a nurturing environment.
            </p>
          </div>
        </motion.div>

        {/* Structure Box */}
        <motion.div
          className="mt-10 bg-white shadow-md p-6 rounded-xl border border-gray-100"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-xl font-semibold text-[#304674] mb-3">
            School Management Structure
          </h3>
          <p className="text-gray-700 leading-relaxed">
            The school is run by a governing body, principal, admin staff and committed faculty members.
          </p>
        </motion.div>

        {/* MANAGEMENT LIST – SIDE BY SIDE CARDS */}
        <div className="mt-12 space-y-20">
          {managementlist.map((item, index) => (
            <motion.div
              key={index}
              className={`grid grid-cols-1 md:grid-cols-12 gap-10 items-center`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* IMAGE */}
              <div
                className={`md:col-span-4 flex ${
                  index % 2 === 1 ? "md:order-2 justify-center md:justify-end" : "justify-center md:justify-start"
                }`}
              >
                <img
                  src={item.pic}
                  alt={item.name}
                  className="w-72 h-72 object-cover rounded-xl shadow-lg border border-gray-200"
                />
              </div>

              {/* TEXT */}
              <div
                className={`md:col-span-8 bg-[#F9FBFF] p-6 rounded-xl shadow-md border border-gray-200 ${
                  index % 2 === 1 ? "md:order-1 md:text-right" : "md:text-left"
                }`}
              >
                <h3 className="text-2xl font-bold text-[#304674] mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-700 leading-relaxed text-justify">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </motion.div>
    </section>
  );
}
