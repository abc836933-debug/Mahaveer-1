import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaHome, FaImages, FaChalkboardTeacher } from "react-icons/fa";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const linkClass = ({ isActive }) =>
    `flex items-center justify-center gap-2 transition duration-200 relative 
     ${
       isActive
         ? "text-yellow-400 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-yellow-400"
         : "hover:text-yellow-300"
     }`;

  const toggleDropdown = (menu) => {
    // toggle dropdown purely on click (desktop or mobile)
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  // ✅ Close dropdown after selecting a submenu item
  const handleLinkClick = () => {
    setOpenDropdown(null);
    if (window.innerWidth <= 768) {
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="bg-gradient-to-r from-[#3C2E7E] via-[#473472] to-[#5C3FA3] text-white shadow-lg sticky top-0 z-[9999]">
      <div className="container mx-auto flex flex-col items-center px-4 py-4">
        {/* Logo and Title */}
        <div className="flex flex-col items-center">
          <img
            src="https://play-lh.googleusercontent.com/4_IHnFmNc5Ki2Tvqp785qlZpireRC-LGFTyOhbqhL_VDMorwJEe0CVxODYPcygrzLfNw"
            alt="School Logo"
            className="w-16 h-16 rounded-full border-4 border-yellow-400 shadow-md mb-2 object-cover hover:scale-105 transition-transform duration-300"
          />
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-wide drop-shadow-lg">
            Mahaveer Vidya Mandir
          </h1>
          <p className="text-sm md:text-base text-gray-200">
            Srirampura, Mysuru
          </p>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden mt-3 p-2 rounded-lg hover:bg-[#5C3FA3] focus:ring-2 focus:ring-yellow-400"
        >
          <svg
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={
                isMenuOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16m-7 6h7"
              }
            />
          </svg>
        </button>

        {/* Navigation Menu */}
        <div
          className={`w-full md:flex md:justify-center transition-all duration-500 ${
            isMenuOpen ? "block" : "hidden"
          }`}
        >
          <ul className="flex flex-col md:flex-row md:space-x-9 mt-4 text-lg font-semibold text-center">
            {/* Home */}
            <li>
              <NavLink to="/" className={linkClass} onClick={handleLinkClick}>
                <FaHome /> <span>Home</span>
              </NavLink>
            </li>

            {/* About Us Dropdown */}
            <li className="relative">
              <button
                className="flex items-center justify-center gap-3 hover:text-yellow-300 w-full"
                onClick={() => toggleDropdown("Aboutus")}
              >
                <span>About Us</span>
                {openDropdown === "Aboutus" ? (
                  <IoIosArrowUp className="text-lg" />
                ) : (
                  <IoIosArrowDown className="text-lg" />
                )}
              </button>

              {openDropdown === "Aboutus" && (
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 mt-3 w-64 bg-[#473472] text-white rounded-xl shadow-xl overflow-hidden z-[9999]">
                  {[
                    { name: "About School", path: "/Aboutschool" },
                    { name: "Teaching Staffs", path: "/Teachingstaffs" },
                    { name: "Management", path: "/Management" },
                    { name: "Mandatory Disclosure", path: "/Disclosure" },
                    {
                      name: "Employment Opportunities",
                      path: "/Opportunities",
                    },
                    { name: "Compassionate Christite", path: "/Christite" },
                  ].map((item, index) => (
                    <Link
                      key={index}
                      to={item.path}
                      onClick={handleLinkClick}
                      className="block px-5 py-3 hover:bg-[#E9E1FF] hover:text-[#3C2E7E] transition duration-300 text-left"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {/* Academics Dropdown */}
            <li className="relative">
              <button
                className="flex items-center justify-center gap-2 hover:text-yellow-300 w-full"
                onClick={() => toggleDropdown("academics")}
              >
                <span>Academics</span>
                {openDropdown === "academics" ? (
                  <IoIosArrowUp className="text-lg" />
                ) : (
                  <IoIosArrowDown className="text-lg" />
                )}
              </button>

              {openDropdown === "academics" && (
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 mt-3 w-60 bg-[#473472] text-white rounded-xl shadow-xl overflow-hidden z-[9999]">
                  {[
                    { name: "Academic Calendar", path: "/Calendar" },
                    {
                      name: "Co-Curricular Activities",
                      path: "/Cocurricular",
                    },
                    { name: "Prescribed Curriculum", path: "/Precurriculum" },
                    { name: "Result", path: "/Result" },
                  ].map((item, index) => (
                    <Link
                      key={index}
                      to={item.path}
                      onClick={handleLinkClick}
                      className="block px-5 py-3 hover:bg-[#E9E1FF] hover:text-[#3C2E7E] transition duration-300 text-left"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {/* Campus Dropdown */}
            <li className="relative">
              <button
                className="flex items-center justify-center gap-2 hover:text-yellow-300 w-full"
                onClick={() => toggleDropdown("campus")}
              >
                <span>Campus</span>
                {openDropdown === "campus" ? (
                  <IoIosArrowUp className="text-lg" />
                ) : (
                  <IoIosArrowDown className="text-lg" />
                )}
              </button>

              {openDropdown === "campus" && (
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 mt-3 w-60 bg-[#473472] text-white rounded-xl shadow-xl overflow-hidden z-[9999]">
                  {[
                    {
                      name: "Extra Curricular Activities",
                      path: "/Extracurricular",
                    },
                    { name: "Facilities", path: "/Facilities" },
                  ].map((item, index) => (
                    <Link
                      key={index}
                      to={item.path}
                      onClick={handleLinkClick}
                      className="block px-5 py-3 hover:bg-[#E9E1FF] hover:text-[#3C2E7E] transition duration-300 text-left"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {/* Student Corner Dropdown */}
            <li className="relative">
              <button
                className="flex items-center justify-center gap-2 hover:text-yellow-300 w-full"
                onClick={() => toggleDropdown("studentcorner")}
              >
                <span>Student Corner</span>
                {openDropdown === "studentcorner" ? (
                  <IoIosArrowUp className="text-lg" />
                ) : (
                  <IoIosArrowDown className="text-lg" />
                )}
              </button>

              {openDropdown === "studentcorner" && (
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 mt-3 w-60 bg-[#473472] text-white rounded-xl shadow-xl overflow-hidden z-[9999]">
                  {[
                    { name: "Award and Accomplishment", path: "/Awards" },
                    { name: "Alumni", path: "/Alumini" },
                  ].map((item, index) => (
                    <Link
                      key={index}
                      to={item.path}
                      onClick={handleLinkClick}
                      className="block px-5 py-3 hover:bg-[#E9E1FF] hover:text-[#3C2E7E] transition duration-300 text-left"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {/* Parents Corner Dropdown */}
            <li className="relative">
              <button
                className="flex items-center justify-center gap-2 hover:text-yellow-300 w-full"
                onClick={() => toggleDropdown("parentscorner")}
              >
                <span>Parents Corner</span>
                {openDropdown === "parentscorner" ? (
                  <IoIosArrowUp className="text-lg" />
                ) : (
                  <IoIosArrowDown className="text-lg" />
                )}
              </button>

              {openDropdown === "parentscorner" && (
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 mt-3 w-60 bg-[#473472] text-white rounded-xl shadow-xl overflow-hidden z-[9999]">
                  {[
                    { name: "Admission Events", path: "/Admissionevents" },
                    { name: "Magazine", path: "/Magazine" },
                    { name: "Brochure Download", path: "/Brochure" },
                  ].map((item, index) => (
                    <Link
                      key={index}
                      to={item.path}
                      onClick={handleLinkClick}
                      className="block px-5 py-3 hover:bg-[#E9E1FF] hover:text-[#3C2E7E] transition duration-300 text-left"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {/* Gallery & Contact */}
            <li>
              <NavLink
                to="/Gallery"
                className={linkClass}
                onClick={handleLinkClick}
              >
                <FaImages /> <span>Gallery</span>
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/Contact"
                className={linkClass}
                onClick={handleLinkClick}
              >
                <FaChalkboardTeacher /> <span>Contact</span>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
