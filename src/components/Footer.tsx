import React from "react";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-gray-700 pt-16 pb-6 border-t border-gray-200">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Brand Info */}
        <div className="md:col-span-1">
          <h2 className="text-2xl font-extrabold text-[#0E0E52] mb-4">VISTA</h2>
          <p className="text-sm leading-relaxed">
            27 Omoregie Crescent, Off Ihama Road,
            <br />
            GRA, Benin City, Edo State.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-4 text-gray-900">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-[#0E0E52]">About us</a></li>
            <li><a href="#" className="hover:text-[#0E0E52]">Features</a></li>
            <li><a href="#" className="hover:text-[#0E0E52]">News</a></li>
            <li><a href="#" className="hover:text-[#0E0E52]">Plans</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold mb-4 text-gray-900">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-[#0E0E52]">Why Vista</a></li>
            <li><a href="#" className="hover:text-[#0E0E52]">Partner with us</a></li>
            <li><a href="#" className="hover:text-[#0E0E52]">FAQ</a></li>
            <li><a href="#" className="hover:text-[#0E0E52]">Blog</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold mb-4 text-gray-900">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-[#0E0E52]">Account</a></li>
            <li><a href="#" className="hover:text-[#0E0E52]">Support center</a></li>
            <li><a href="#" className="hover:text-[#0E0E52]">Feedback</a></li>
            <li><a href="#" className="hover:text-[#0E0E52]">Contact us</a></li>
          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="font-semibold mb-4 text-gray-900">Subscribe</h3>
          <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
            <input
              type="email"
              placeholder="Get news updates"
              className="w-full px-3 py-2 text-sm outline-none"
            />
            <button className="bg-[#0E0E52] text-white px-4 py-2 hover:bg-[#1B1B7A] transition">
              →
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 mt-10"></div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 mt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <div className="flex space-x-4 mb-4 md:mb-0">
          <a href="#" className="p-2 rounded-full border border-gray-300 hover:bg-gray-100">
            <FaLinkedinIn />
          </a>
          <a href="#" className="p-2 rounded-full border border-gray-300 hover:bg-gray-100">
            <FaFacebookF />
          </a>
          <a href="#" className="p-2 rounded-full border border-gray-300 hover:bg-gray-100">
            <FaTwitter />
          </a>
        </div>

        <p className="text-gray-600">
          A product of <span className="font-semibold text-[#0E0E52]">VISTA</span>
        </p>

        <p className="text-gray-600">© 2025 Vista. All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
