import React, { useEffect } from "react";
import gsap from "gsap";
import logo from "../assets/images/logo-v1.png";

const Header = () => {
  useEffect(() => {
    gsap.from(".nav-link", {
      y: -30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
    });
  });
  return (
    <header className="fixed top-10 left-0 w-full z-50 bg-white/80 backdrop-blur shadow-md">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <a href="#top" className="flex items-center">
          <img src={logo} alt="logo" className="h-10 w-auto" />
        </a>

        {/* menu */}
        <ul className="hidden md:flex gap-6 font-medium text-gray-700">
          {["Home", "About", "Services", "Projects", "Blog", "Contact"].map(
            (item, i) => (
              <li key={i}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="nav-link hover:text-pink-500 font-semibold text-md transition"
                >
                  {item}
                </a>
              </li>
            )
          )}
        </ul>
        {/* Cta Button */}
        <a
          href=""
          className="ml-6 hidden md:block bg-pink-500 text-white px-5 py-2 rounded-full font-semibold shadow-lg hover:bg-pink-600 transiton"
        >
          Free Quote
        </a>
      </div>
    </header>
  );
};

export default Header;
