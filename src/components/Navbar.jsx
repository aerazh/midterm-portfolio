import React, { useState } from 'react';

function Navbar({ isDarkMode, handleToggleDarkMode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  function handleMobileMenuClick() {
    if (isMobileMenuOpen === true) {
      setIsMobileMenuOpen(false);
    } else {
      setIsMobileMenuOpen(true);
    }
  }

  function handleCloseMobileMenu() {
    setIsMobileMenuOpen(false);
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-[#E7DDD3] bg-[#FAF7F2]/90 backdrop-blur-md dark:border-[#302A25] dark:bg-[#171412]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          className="font-serif text-2xl font-semibold tracking-tight text-[#2B2420] dark:text-[#F5EFE8]"
        >
          aera<span className="text-[#C88A7A]">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#home"
            className="text-sm font-medium text-[#5C5149] transition hover:text-[#C88A7A] dark:text-[#CFC5BC] dark:hover:text-[#E5A998]"
          >
            Home
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-[#5C5149] transition hover:text-[#C88A7A] dark:text-[#CFC5BC] dark:hover:text-[#E5A998]"
          >
            About & Skills
          </a>
          <a
            href="#projects"
            className="text-sm font-medium text-[#5C5149] transition hover:text-[#C88A7A] dark:text-[#CFC5BC] dark:hover:text-[#E5A998]"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-[#5C5149] transition hover:text-[#C88A7A] dark:text-[#CFC5BC] dark:hover:text-[#E5A998]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={handleToggleDarkMode}
            className="rounded-full border border-[#DFD2C5] bg-white px-4 py-2 text-xs font-semibold text-[#2B2420] shadow-sm transition hover:bg-[#F3ECE4] dark:border-[#3D352E] dark:bg-[#241F1C] dark:text-[#F5EFE8] dark:hover:bg-[#312A26]"
          >
            {isDarkMode === true ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={handleToggleDarkMode}
            className="rounded-full border border-[#DFD2C5] bg-white px-3 py-1.5 text-xs font-semibold text-[#2B2420] dark:border-[#3D352E] dark:bg-[#241F1C] dark:text-[#F5EFE8]"
          >
            {isDarkMode === true ? 'Light' : 'Dark'}
          </button>

          <button
            type="button"
            onClick={handleMobileMenuClick}
            className="rounded-xl border border-[#DFD2C5] bg-white px-3 py-1.5 text-sm font-semibold text-[#2B2420] dark:border-[#3D352E] dark:bg-[#241F1C] dark:text-[#F5EFE8]"
          >
            {isMobileMenuOpen === true ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {isMobileMenuOpen === true && (
        <div className="border-t border-[#E7DDD3] bg-[#FAF7F2] px-6 py-4 dark:border-[#302A25] dark:bg-[#171412] md:hidden">
          <div className="flex flex-col gap-4">
            <a
              href="#home"
              onClick={handleCloseMobileMenu}
              className="text-sm font-medium text-[#2B2420] dark:text-[#F5EFE8]"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={handleCloseMobileMenu}
              className="text-sm font-medium text-[#2B2420] dark:text-[#F5EFE8]"
            >
              About & Skills
            </a>
            <a
              href="#projects"
              onClick={handleCloseMobileMenu}
              className="text-sm font-medium text-[#2B2420] dark:text-[#F5EFE8]"
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={handleCloseMobileMenu}
              className="text-sm font-medium text-[#2B2420] dark:text-[#F5EFE8]"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;