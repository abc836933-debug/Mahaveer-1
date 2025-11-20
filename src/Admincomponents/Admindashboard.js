import { Link, Outlet } from "react-router-dom";

export default function Admindashboard() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="h-screen w-64 bg-[#D6F4ED] shadow-xl p-4">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Admin Dashboard</h1>

        <nav className="flex flex-col space-y-6 text-gray-700 font-semibold">
             <Link to="/Admindashboard/Addhomepage" className="hover:text-blue-700">
         🏠  Add Home
          </Link>

          <Link to="/Admindashboard/Addaboutschool" className="hover:text-blue-700">
         🏠  Add About School
          </Link>

          <Link to="/Admindashboard/Addteachingstaffs" className="hover:text-blue-700">
            👩‍🏫 Add Teaching Staffs
          </Link>

          <Link to="/Admindashboard/Addmanagement" className="hover:text-blue-700">
            👩‍🏫 Add Management
          </Link>

          
          <Link to="/Admindashboard/Adddisclosure" className="hover:text-blue-700">
            👩‍🏫 Add Disclosure
          </Link>

          <Link to="/Admindashboard/Addgallery" className="hover:text-blue-700">
            📸 Add Gallery
          </Link>
          <Link to="/Admindashboard/Addnewsevents" className="hover:text-blue-700">
            📰 Add News & Events
          </Link>
          <Link to="/Admindashboard/AddAlumini" className="hover:text-blue-700">
            🎓 Add Alumni
          </Link>
          <Link to="/Admindashboard/Addachievements" className="hover:text-blue-700">
            🏆 Add Achievements
          </Link>
          <Link to="/Admindashboard/Addfacilities" className="hover:text-blue-700">
            🏫 Add Facilities
          </Link>
          <Link to="/Admindashboard/Adddownloads" className="hover:text-blue-700">
            📂 Add Downloads
          </Link>
    
          <Link to="/" className="text-red-600 font-semibold hover:text-red-800">
            🚪 Logout
          </Link>
        </nav>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <Outlet />
      </div>
    </div>
  );
}
