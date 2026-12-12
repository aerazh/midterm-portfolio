import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('myPortfolioTheme');
    if (savedTheme === 'dark') {
      return true;
    } else {
      return false;
    }
  });

  useEffect(() => {
    const htmlElement = document.documentElement;

    if (isDarkMode === true) {
      htmlElement.classList.add('dark');
      localStorage.setItem('myPortfolioTheme', 'dark');
    } else {
      htmlElement.classList.remove('dark');
      localStorage.setItem('myPortfolioTheme', 'light');
    }
  }, [isDarkMode]);

  function handleToggleDarkMode() {
    if (isDarkMode === true) {
      setIsDarkMode(false);
    } else {
      setIsDarkMode(true);
    }
  }

  return (
    <div className="min-h-screen bg-[#FDF9FA] text-[#3B232B] transition-colors duration-300 dark:bg-[#1A1115] dark:text-[#F9EEF2]">
      <Navbar
        isDarkMode={isDarkMode}
        handleToggleDarkMode={handleToggleDarkMode}
      />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;