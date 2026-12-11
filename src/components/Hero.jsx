import React from 'react';

function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full border border-[#E5C9C0] bg-[#F7EBE7] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#9E5B4C] dark:border-[#4A3631] dark:bg-[#2A201D] dark:text-[#E5A998]">
            IT Student • Developer • Designer
          </span>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight text-[#2B2420] dark:text-[#F5EFE8] sm:text-5xl md:text-6xl">
            Hi, I'm <span className="italic text-[#C88A7A]">Liara Hidalgo</span>.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#5C5149] dark:text-[#CFC5BC] sm:text-lg">
            An IT student, developer, and lifelong learner passionate about
            creating thoughtful digital spaces—blending clean design with
            practical technology.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-[#2B2420] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] shadow-md transition hover:bg-[#C88A7A] dark:bg-[#E5A998] dark:text-[#171412] dark:hover:bg-[#F5EFE8]"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="rounded-full border border-[#D9C9BA] bg-white px-7 py-3.5 text-sm font-semibold text-[#2B2420] transition hover:border-[#C88A7A] hover:text-[#C88A7A] dark:border-[#3D352E] dark:bg-[#241F1C] dark:text-[#F5EFE8] dark:hover:border-[#E5A998]"
            >
              Let's Connect
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative w-72 sm:w-80">
            <div className="absolute -bottom-4 -right-4 h-full w-full rounded-t-full rounded-b-3xl bg-[#EEDAD2] dark:bg-[#332723]" />

            <div className="relative overflow-hidden rounded-t-full rounded-b-3xl border-2 border-[#DFD2C5] bg-white shadow-xl dark:border-[#3D352E] dark:bg-[#241F1C]">
              <img
                src="./images/me.jpeg"
                alt="Portrait of Liara Hidalgo"
                className="h-96 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;