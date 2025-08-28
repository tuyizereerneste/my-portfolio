import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Section */}
      <div className="w-full md:w-1/2 bg-gray-100 flex items-center justify-center p-10">
        <div className="max-w-md animate-fade-in">
          <p className="text-gray-600 mb-2">Hi, I'm</p>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Erneste TUYIZERE</h1>
          <p className="text-xl text-gray-600">Full-Stack Developer / Product Designer</p>
          <div className="flex space-x-4 mt-6">
            <a href="https://www.linkedin.com/in/tuyizere-erneste-423b831bb/" className="text-[#010101] hover:text-gray-800">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="#" className="text-[#010101] hover:text-gray-800">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://github.com/tuyizereerneste" className="text-[#010101] hover:text-gray-800">
              <i className="fab fa-github"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 bg-[#010101] text-white flex items-center justify-center p-10">
        <div className="max-w-md animate-fade-in">
          <div className="w-64 h-64 rounded-full overflow-hidden mb-6 mx-auto">
            <img
              src="new.PNG"
              alt="Erneste TUYIZERE"
              className="w-full h-full object-cover"
            />
          </div>
          
        </div>
      </div>

      {/* Navigation */}
      <nav className="absolute top-0 right-0 p-6">
        <ul className="flex space-x-6">
          <li><a href="#about-me" className="text-white hover:text-[#28da43]">About me</a></li>
          <li><a href="#skills" className="text-white hover:text-[#28da43]">Skills</a></li>
          <li><a href="#projects" className="text-white hover:text-[#28da43]">Projects</a></li>
          <li><Link to="/blog" className="text-white hover:text-[#28da43]">Blog</Link></li>
          <li><a href="#contact-me" className="bg-white text-gray-900 px-4 py-2 rounded-full hover:bg-gray-200">Contact me</a></li>
        </ul>
      </nav>
    </div>
  );
};

export default HeroSection;