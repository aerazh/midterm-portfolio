import React from 'react';

function Footer() {
  return (
    <footer className="border-t border-[#E7DDD3] bg-[#FAF7F2] py-8 text-center dark:border-[#302A25] dark:bg-[#171412]">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-serif text-lg text-[#2B2420] dark:text-[#F5EFE8]">
          Liara Z. Hidalgo<span className="text-[#C88A7A]">.</span>
        </p>
        <p className="mt-2 text-xs text-[#6E6259] dark:text-[#B8ACA2]">
          Designed & Built with React, Vite & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}

export default Footer;