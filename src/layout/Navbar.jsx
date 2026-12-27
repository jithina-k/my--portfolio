
import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Education", "#education"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="fixed top-0 left-0 w-full max-w-full z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#292929]">

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="text-xl md:text-2xl font-bold text-white tracking-wide"
        >
          WELCOME
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-5 lg:gap-9">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="text-gray-400 hover:text-white transition duration-300 text-sm whitespace-nowrap"
            >
              {name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-2xl w-10 h-10 flex items-center justify-center"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#111111] border-b border-white/10 overflow-hidden transition-all duration-300 ${
          isOpen
            ? "max-h-96 opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-1">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white hover:bg-white/[0.05] px-4 py-3 rounded-md transition duration-200"
            >
              {name}
            </a>
          ))}
        </div>
      </div>

    </nav>
  );
}

export default Navbar;
