import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaArrowRight } from "react-icons/fa";

export default function Aboutschool() {
  const [showmore, setShowmore] = useState(false);
  const [aboutschoollist, setAboutschoollist] = useState([]);
  const [activeSection, setActiveSection] = useState(null);

  function displayaboutschool() {
    axios
      .get("http://localhost:8080/displayaboutschool")
      .then((res) => {
        setAboutschoollist(res.data);
        setShowmore(true);
        setActiveSection(null);
      })
      .catch((err) => toast.error(err.response?.data));
  }

  const buttons = [
    { id: "aboutschools", label: "About School" },
    { id: "ourpatron", label: "Our Patron" },
    { id: "visionmission", label: "Vision & Mission" },
    { id: "corevalues", label: "Core Values" },
  ];

  return (
    <section className="py-16 px-8 text-center shadow-2xl w-full mx-auto transition-all duration-500 hover:shadow-purple-400/50">
      
      <h2 className="text-4xl font-bold text-[#473472] mb-6 drop-shadow-md">
        About <span className="text-orange-400">School</span>
      </h2>

      <p className="text-lg text-gray-700 leading-relaxed mb-10 px-4">
        Mahaveer Vidya Mandir, an English Medium Co-educational school, was
        established in 1992 at a serene locality of Srirampura, Mysore.
        The school caters to holistic student development and has earned
        recognition through excellence in both curricular and co-curricular
        domains.
      </p>

      <p className="text-lg text-gray-700 leading-relaxed mb-10 px-4">
        We aim at providing comprehensive training for citizenship to students
        and seek to nurture in them innovation and the ability to think
        differently with rational creativity, and appreciation of sustainable
        socio-cultural values. Our core vision is to produce professionals who
        are:
      </p>

      <ul className="text-center text-gray-700 max-w-3xl mx-auto mb-10 list-disc list-inside">
  <li>Critical thinkers</li>
  <li>Creative planners</li>
  <li>Effective practitioners</li>
</ul>


      {!showmore && (
        <button
          onClick={displayaboutschool}
          className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#473472] to-[#53629E] text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
        >
          View More
          <FaArrowRight className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      )}

      {showmore && (
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8 text-left animate-fadeIn">
          <h3 className="text-2xl font-bold text-[#473472] mb-4 border-b-2 border-[#473472] pb-2">
            Resources & Special Features
          </h3>

          <ul className="list-disc pl-6 text-gray-700 leading-relaxed space-y-2 mb-10">
            <li>Spacious two-storied school building and four-storied college building with a playground.</li>
            <li>Benevolent management with noble and sensible leadership that cares and shares.</li>
            <li>Quality education blended with human values and life skills.</li>
            <li>Well-qualified, experienced, and dedicated teaching faculty.</li>
            <li>Yoga and Karate as part of co-curricular activities.</li>
            <li>Modern facilities like a well-equipped library, laboratories, and multimedia theatre.</li>
            <li>Digital classrooms and regular personality development programs.</li>
          </ul>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Buttons */}
            <div className="flex flex-col gap-4">
              {buttons.map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setActiveSection(btn.id)}
                  className="text-white py-3 rounded-xl shadow-md bg-[#53629E] hover:scale-105 transition-transform"
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="bg-[#D6F4ED] p-6 rounded-2xl shadow-inner min-h-[250px]">
              {aboutschoollist.map((item, index) => (
                <div key={index} className="space-y-4 text-gray-800 text-justify">
                  
                  {activeSection === null && (
                    <img
                      src="https://t4.ftcdn.net/jpg/15/12/04/11/360_F_1512041110_c0NFJDcHLmUJiwfDowzcKUgsPALmbjdD.jpg"
                      alt="Mahaveer Vidya Mandir"
                      className="w-full rounded-lg shadow-lg mb-4"
                    />
                  )}

                  {activeSection === "aboutschools" && (
                    <p><strong>About School:</strong> {item.aboutschools}</p>
                  )}

                  {activeSection === "ourpatron" && (
                    <p><strong>Our Patron:</strong> {item.ourpatron}</p>
                  )}

                  {activeSection === "visionmission" && (
                    <p><strong>Vision & Mission:</strong> {item.vissionmission}</p>
                  )}

                  {activeSection === "corevalues" && (
                    <p><strong>Core Values:</strong> {item.corevalues}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
