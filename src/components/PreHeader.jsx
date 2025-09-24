import React from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaFacebook,
  FaBehance,
  FaTwitter,
  FaDribbble,
} from "react-icons/fa";

const PreHeader = () => {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-gray-800 text-white text-sm py-2"
    >
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        {/* Left info */}
        <ul className="flex gap-6 mb-3 md:mb-0">
          <li className="flex items-center gap-1 hover:text-blue-400 transition">
            <FaEnvelope />{" "}
            <a href="mailto:digimedia@company.com">Digimedia@company.com</a>
          </li>
          <li className="flex items-center gap-1 hover:text-blue-400 transition">
            <FaPhone /> <a href="tel:0100200340">010-020-0340</a>
          </li>
        </ul>
        {/* Right Social icons */}
        <ul className="flex gap-4">
          <li className="hover:text-blue-600 transition cursor-pointer">
            <FaFacebook />
          </li>
          <li className="hover:text-blue-500 transition cursor-pointer">
            <FaBehance />
          </li>
          <li className="hover:text-blue-400 transition cursor-pointer">
            <FaTwitter />
          </li>
          <li className="hover:text-blue-500 transition cursor-pointer">
            <FaDribbble />
          </li>
        </ul>
      </div>
    </motion.div>
  );
};

export default PreHeader;
