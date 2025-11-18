import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import logo from "../assets/logo.png"; // logo path

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-3 mt-5">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        
        {/* Left */}
        <div className="mb-2 mb-md-0">
          &copy; {new Date().getFullYear()} Harsh Jain. All Rights Reserved.
        </div>

        {/* Center */}
        <div className="mb-2 mb-md-0">
          <img src={logo} alt="Logo" height="50" />
        </div>

        {/* Right - Social */}
        <div className="d-flex gap-3">
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white fs-5">
            <FaTwitter />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white fs-5">
            <FaFacebookF />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white fs-5">
            <FaLinkedinIn />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white fs-5">
            <FaInstagram />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
