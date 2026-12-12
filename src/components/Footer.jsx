import React from 'react';

function Footer() {
  return (
    <footer className="border-t border-[#EBD7DD] bg-[#FDF9FA] py-8 text-center dark:border-[#452E37] dark:bg-[#1A1115]">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-serif text-xl italic text-[#3B232B] dark:text-[#F9EEF2]">
          Liara Z. Hidalgo<span className="text-[#B85C75] dark:text-[#E69FB3]">.</span>
        </p>
        <p className="mt-2 text-xs text-[#70525C] dark:text-[#D4BAC3]">
          Designed & Built with React, Vite & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}

export default Footer;