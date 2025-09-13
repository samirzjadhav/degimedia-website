import React from "react";
import { useEffect, useState } from "react";

const Preloader = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2000);
    return () => clearTimeout(timer);
  });

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center bg-white z-[9999] transition-opacity duration-700 ${
        loaded ? "opacity-0 invisible" : "opacity-100 visible"
      }`}
    >
      <div className="flex space-x-3">
        <span className="w-4 h-4 rounded-full bg-pink-500 animate-bounce"></span>
        <span className="w-4 h-4 rounded-full bg-pink-500 animate-bounce delay-150"></span>
        <span className="w-4 h-4 rounded-full bg-pink-500 animate-bounce delay-300"></span>
      </div>
    </div>
  );
};

export default Preloader;
