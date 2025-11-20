import axios from "axios";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Gallery() {
  const[gallerylist,setGallerylist]=useState([]);

  useEffect(()=>{
    displayallgallery();
  },[])

  function displayallgallery()
  {
      axios
      .get("http://localhost:8080/displayallgallery")
      .then((res)=>{
        setGallerylist(res.data);
      })
      .catch((err)=>{
        toast.error(err.response.data);
      });
  }

  return (
    <section className="min-h-screen py-16 px-6">
      {/* Title Section */}
      <motion.h1
        className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-10 drop-shadow-md"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-[#53629E]">Gallery</span>
      </motion.h1>

      {/* Subtext */}
      <motion.p
        className="text-center text-gray-700 text-lg max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Explore memorable moments from our classrooms, cultural programs, and school events.  
        Every picture tells a story of learning, laughter, and growth.
      </motion.p>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {gallerylist.map((item, index) => (
          <motion.div
            key={index}
            className="overflow-hidden rounded-2xl shadow-lg bg-white hover:shadow-2xl transition duration-300 border-2 hover:border-[#473472]"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={item.galleryphoto}
              alt="pic"
              className="w-full h-64 object-cover transform hover:scale-110 transition duration-500"
            />
            <div className="p-4 text-center">
              <h2 className="text-xl font-semibold text-[#473472]">{item.galleryname}</h2>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
