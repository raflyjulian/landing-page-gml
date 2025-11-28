import { useState } from "react";
import logo from "../assets/cdhx.png";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    "Course",
    "Articles",
    "Curriculum",
    "Nation Building",
    "Forum",
    "Contact Us",
  ];

  return (
    <nav className="w-full bg-white fixed top-0 left-0 z-50 shadow-sm font-serif">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between px-4 md:px-12 py-4 md:py-6">

        <img src={logo} alt="cdhx image" className="h-10 md:h-14" />

        <ul className="hidden md:flex gap-10 font-medium text-lg md:text-2xl">
          {menuItems.map((item) => (
            <li key={item}>
              <a href="#" className="hover:underline underline-offset-4">
                {item}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#"
          className="hidden md:block px-6 py-2 bg-white border border-gray-300 rounded-md font-semibold hover:bg-gray-100 shadow transition"
        >
          Login
        </a>

        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute right-4 top-full mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-lg flex flex-col z-50">
            {menuItems.map((item) => (
              <a key={item} href="#" className="px-4 py-2 hover:bg-gray-100">
                {item}
              </a>
            ))}

            <a
              href="#"
              className="px-4 py-2 mt-1 border-t border-gray-200 hover:bg-gray-100"
            >
              Login
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
