import { motion } from "framer-motion";
import { Carousel } from "flowbite-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Home() {
  const [homelist, setHomelist] = useState([]);

  useEffect(() => {
    displayall();
  }, []);

  function displayall() {
    axios
      .get("http://localhost:8080/displayall")
      .then((res) => {
        setHomelist(res.data);
      })
      .catch((err) => toast.error(err.response?.data));
  }

  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center text-black px-6 relative overflow-hidden"
     
      >
        {/* Animated Title */}
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Welcome to{" "}
          <span className="text-[#53629E]">Mahaveer Vidya Mandir</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl mb-6 max-w-2xl text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Where knowledge meets discipline and dreams take flight.  
          Join us in building a brighter future for every student!
        </motion.p>

        {/* Call to Action Button */}
        <motion.a
          href="/Aboutschool"
          className="bg-[#D6F4ED] hover:bg-[#87BAC3] text-[#473472] font-semibold px-6 py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          Learn More About Us
        </motion.a>

        <div className="mt-8 text-center">

      {/* Contact Button */}
      <a
        href="tel:08212362426"
        className="flex items-center justify-center gap-3 bg-[#473472] hover:bg-[#87BAC3] text-white hover:text-[#473472] font-medium py-3 px-6 rounded-full shadow-md transition-transform transform hover:scale-105 mb-4 w-fit mx-auto"
      >
        <FaPhoneAlt className="text-xl" />
        <span>0821-2362426</span>
      </a>

      {/* Email Button */}
      <a
        href="mailto:info@mvmmysore.org"
        className="flex items-center justify-center gap-3 bg-[#53629E] hover:bg-[#D6F4ED] text-white hover:text-[#53629E] font-medium py-3 px-6 rounded-full shadow-md transition-transform transform hover:scale-105 w-fit mx-auto"
      >
        <FaEnvelope className="text-xl" />
        <span>info@mvmmysore.org</span>
      </a>
    </div>
      </section>
{/* Marquee Section */}
<div className="w-full bg-black overflow-hidden relative py-1">
  <div className="animate-marquee whitespace-nowrap text-white font-medium">
    Admission open for 2026-2027...!
  </div>
</div>

{/* Add this CSS in your index.css or global CSS */}
<style>
{`
  @keyframes marquee {
    0% { transform: translateX(100%); }
    100% { transform: translateX(-100%); }
  }

  .animate-marquee {
    display: inline-block;
    padding-left: 100%; /* start off screen */
    animation: marquee 30s linear infinite;
  }
`}
</style>


      {/* Carousel Section */}
      <div className="max-w-full h-96 mx-auto bg-gray-100 p-1 rounded-lg shadow-lg">
        <Carousel slideInterval={3000}>
          {homelist.map((item, index) => (
            <img
              key={index}
              src={item.pic}
              alt="School campus"
              className="rounded-lg w-full h-96 object-cover"
            />
          ))}
        </Carousel>
      </div>
    </>
  );
}
