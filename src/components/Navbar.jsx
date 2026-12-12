import React, { useState } from 'react';

function Navbar({ isDarkMode, handleToggleDarkMode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [activeLink, setActiveLink] = useState('home');

  function handleMobileMenuClick() {
    if (isMobileMenuOpen === true) {
      setIsMobileMenuOpen(false);
    } else {
      setIsMobileMenuOpen(true);
    }
  }

  function handleNavClick(sectionName) {
    setActiveLink(sectionName);
    setIsMobileMenuOpen(false);
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-[#EBD7DD] bg-[#FDF9FA]/90 backdrop-blur-md dark:border-[#452E37] dark:bg-[#1A1115]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="font-serif text-3xl font-semibold italic tracking-tight text-[#3B232B] transition hover:text-[#B85C75] dark:text-[#F9EEF2] dark:hover:text-[#E69FB3]"
        >
          Liara<span className="text-[#B85C75] dark:text-[#E69FB3]">.</span>
        </a>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            className={
              activeLink === 'home'
                ? 'rounded-full bg-[#F9E6EC] px-4 py-2 text-sm font-semibold text-[#943B54] transition dark:bg-[#3D2630] dark:text-[#F2B8C8]'
                : 'rounded-full px-4 py-2 text-sm font-medium text-[#70525C] transition hover:bg-[#F9E6EC] hover:text-[#943B54] active:bg-[#F2D0DC] active:text-[#3B232B] dark:text-[#D4BAC3] dark:hover:bg-[#3D2630] dark:hover:text-[#F2B8C8]'
            }
          >
            Home
          </a>

          <a
            href="#about"
            onClick={() => handleNavClick('about')}
            className={
              activeLink === 'about'
                ? 'rounded-full bg-[#F9E6EC] px-4 py-2 text-sm font-semibold text-[#943B54] transition dark:bg-[#3D2630] dark:text-[#F2B8C8]'
                : 'rounded-full px-4 py-2 text-sm font-medium text-[#70525C] transition hover:bg-[#F9E6EC] hover:text-[#943B54] active:bg-[#F2D0DC] active:text-[#3B232B] dark:text-[#D4BAC3] dark:hover:bg-[#3D2630] dark:hover:text-[#F2B8C8]'
            }
          >
            About & Skills
          </a>

          <a
            href="#projects"
            onClick={() => handleNavClick('projects')}
            className={
              activeLink === 'projects'
                ? 'rounded-full bg-[#F9E6EC] px-4 py-2 text-sm font-semibold text-[#943B54] transition dark:bg-[#3D2630] dark:text-[#F2B8C8]'
                : 'rounded-full px-4 py-2 text-sm font-medium text-[#70525C] transition hover:bg-[#F9E6EC] hover:text-[#943B54] active:bg-[#F2D0DC] active:text-[#3B232B] dark:text-[#D4BAC3] dark:hover:bg-[#3D2630] dark:hover:text-[#F2B8C8]'
            }
          >
            Projects
          </a>

          <a
            href="#contact"
            onClick={() => handleNavClick('contact')}
            className={
              activeLink === 'contact'
                ? 'rounded-full bg-[#F9E6EC] px-4 py-2 text-sm font-semibold text-[#943B54] transition dark:bg-[#3D2630] dark:text-[#F2B8C8]'
                : 'rounded-full px-4 py-2 text-sm font-medium text-[#70525C] transition hover:bg-[#F9E6EC] hover:text-[#943B54] active:bg-[#F2D0DC] active:text-[#3B232B] dark:text-[#D4BAC3] dark:hover:bg-[#3D2630] dark:hover:text-[#F2B8C8]'
            }
          >
            Contact
          </a>

          <button
            type="button"
            onClick={handleToggleDarkMode}
            className="ml-2 rounded-full border border-[#EBD7DD] bg-white px-4 py-2 text-xs font-semibold text-[#3B232B] shadow-sm transition hover:border-[#B85C75] hover:bg-[#F9E6EC] hover:text-[#943B54] active:scale-95 dark:border-[#452E37] dark:bg-[#2B1D23] dark:text-[#F9EEF2] dark:hover:border-[#E69FB3] dark:hover:bg-[#3D2630]"
          >
            {isDarkMode === true ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={handleToggleDarkMode}
            className="rounded-full border border-[#EBD7DD] bg-white px-3 py-1.5 text-xs font-semibold text-[#3B232B] transition hover:bg-[#F9E6EC] active:scale-95 dark:border-[#452E37] dark:bg-[#2B1D23] dark:text-[#F9EEF2]"
          >
            {isDarkMode === true ? 'Light' : 'Dark'}
          </button>

          <button
            type="button"
            onClick={handleMobileMenuClick}
            className="rounded-xl border border-[#EBD7DD] bg-white px-3 py-1.5 text-sm font-semibold text-[#3B232B] transition hover:bg-[#F9E6EC] hover:text-[#943B54] active:scale-95 dark:border-[#452E37] dark:bg-[#2B1D23] dark:text-[#F9EEF2]"
          >
            {isMobileMenuOpen === true ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {isMobileMenuOpen === true && (
        <div className="border-t border-[#EBD7DD] bg-[#FDF9FA] px-6 py-4 dark:border-[#452E37] dark:bg-[#1A1115] md:hidden">
          <div className="flex flex-col gap-2">
            <a
              href="#home"
              onClick={() => handleNavClick('home')}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#3B232B] transition hover:bg-[#F9E6EC] hover:text-[#943B54] active:bg-[#F2D0DC] dark:text-[#F9EEF2] dark:hover:bg-[#3D2630]"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={() => handleNavClick('about')}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#3B232B] transition hover:bg-[#F9E6EC] hover:text-[#943B54] active:bg-[#F2D0DC] dark:text-[#F9EEF2] dark:hover:bg-[#3D2630]"
            >
              About & Skills
            </a>
            <a
              href="#projects"
              onClick={() => handleNavClick('projects')}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#3B232B] transition hover:bg-[#F9E6EC] hover:text-[#943B54] active:bg-[#F2D0DC] dark:text-[#F9EEF2] dark:hover:bg-[#3D2630]"
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={() => handleNavClick('contact')}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#3B232B] transition hover:bg-[#F9E6EC] hover:text-[#943B54] active:bg-[#F2D0DC] dark:text-[#F9EEF2] dark:hover:bg-[#3D2630]"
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