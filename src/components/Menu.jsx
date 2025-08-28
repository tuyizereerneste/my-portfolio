import React from "react";
import { Link } from "react-router-dom";

const Menu = () => {
  return (
    <nav className="w-full bg-[#010101] p-6 fixed top-0 z-50">
      <div className="max-w-7xl mx-auto">
        <ul className="flex space-x-8 justify-end">
          {/* Main Site Links */}
          <li>
            <Link
              to="/"
              className="text-white hover:text-[#28da43] transition-colors"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/#about-me"
              className="text-white hover:text-[#28da43] transition-colors"
            >
              About me
            </Link>
          </li>
          <li>
            <Link
              to="/#skills"
              className="text-white hover:text-[#28da43] transition-colors"
            >
              Skills
            </Link>
          </li>
          <li>
            <Link
              to="/#projects"
              className="text-white hover:text-[#28da43] transition-colors"
            >
              Projects
            </Link>
          </li>

          {/* Blog Section Links */}
          <li>
            <Link
              to="/blog"
              className="text-white hover:text-[#28da43] transition-colors"
            >
              Blog
            </Link>
          </li>

          {/* Contact Button */}
          <li>
            <Link
              to="/#contact-me"
              className="bg-white text-gray-900 px-4 py-2 rounded-full hover:bg-gray-200 transition-colors"
            >
              Contact me
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Menu;