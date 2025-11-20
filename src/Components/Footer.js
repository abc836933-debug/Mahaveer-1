import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import FrameQR from './frame.png';
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#473472] text-white py-10 mt-1">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* School Info */}
        <div className="flex flex-col items-start">
          <h2 className="text-2xl font-bold mb-3">🏫 Mahaveer Vidya Mandir</h2>
          <p className="text-gray-200">
            Empowering students with knowledge, discipline, and creativity to build a brighter tomorrow.
          </p>
        </div>

        {/* Map & QR Code Side by Side */}
        <div className="flex flex-col md:flex-row items-start gap-4">
          {/* Map */}
          <div className="w-full h-64 md:h-48 rounded-lg overflow-hidden shadow-lg">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.934828695659!2d76.64399087509045!3d12.302431690905695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf708b41f4e5a1%3A0x7fbbb05a8fa16b!2sMahaveer%20Vidya%20Mandir%2C%20Srirampura%2C%20Mysuru%2C%20Karnataka%20570034!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
    width="100%"
    height="100%"
    className="border-0"
    allowFullScreen=""
    loading="lazy"
    title="Mahaveer Vidya Mandir Location Map"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>



          {/* QR Code */}
          <div className="w-32 flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold mb-2 text-center">QR Code</h3>
            <img
              src={FrameQR}
              alt="QR Code for Mahaveer Vidya Mandir Location"
              className="rounded-lg shadow-lg bg-white w-full"
            />
            <p className="text-gray-200 mt-2 text-center text-sm">
              Scan to open location on Google Maps
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-start ml-24">
          <h3 className="text-xl font-semibold mb-3 border-b-2 border-yellow-400 inline-block">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-200">
            <li><Link to="/Aboutschool" className="hover:text-yellow-400 transition">About Us</Link></li>
            <li><Link to="/Admission" className="hover:text-yellow-400 transition">Admissions</Link></li>
            <li><Link to="/Academics" className="hover:text-yellow-400 transition">Academics</Link></li>
            <li><Link to="/Contact" className="hover:text-yellow-400 transition">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="flex flex-col items-start">
          <h3 className="text-xl font-semibold mb-3 border-b-2 border-yellow-400 inline-block">
            Contact Us
          </h3>
          <ul className="space-y-2 text-gray-200">
            <li className="flex items-center gap-2"><MapPin size={18}/> ABC Road, Mysore, Karnataka</li>
            <li className="flex items-center gap-2"><Phone size={18}/> +91 0821-2362426</li>
            <li className="flex items-center gap-2"><Mail size={18}/> info@mvmmysore.org</li>
          </ul>
        </div>

      </div>

      {/* Social Media */}
      <div className="mt-10 flex justify-center space-x-6">
        <Link to="#" className="hover:text-yellow-400 transition-transform transform hover:scale-125"><Facebook size={28}/></Link>
        <Link to="#" className="hover:text-yellow-400 transition-transform transform hover:scale-125"><Instagram size={28}/></Link>
        <Link to="#" className="hover:text-yellow-400 transition-transform transform hover:scale-125"><Twitter size={28}/></Link>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-600 mt-8 pt-4 text-center text-gray-300 text-sm">
        © {new Date().getFullYear()} Mahaveer Vidya Mandir. All rights reserved.
      </div>
    </footer>
  );
}
