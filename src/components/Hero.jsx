import React from 'react';

function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full border border-[#EBC7D3] bg-[#F9E6EC] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#943B54] dark:border-[#593643] dark:bg-[#3D2630] dark:text-[#F2B8C8]">
            IT Student . Developer . Designer
          </span>

          <h1 className="mt-6 font-serif text-5xl font-semibold leading-tight text-[#3B232B] dark:text-[#F9EEF2] sm:text-6xl">
            Hi, I'm{' '}
            <span className="italic text-[#B85C75] dark:text-[#E69FB3]">
              Liara Hidalgo
            </span>
            .
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#70525C] dark:text-[#D4BAC3] sm:text-lg">
            An IT student, developer, and lifelong learner passionate about
            creating thoughtful digital spaces—blending clean design with
            practical technology.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-[#B85C75] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#943B54] active:scale-95 dark:bg-[#E69FB3] dark:text-[#1A1115] dark:hover:bg-[#F9EEF2]"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="rounded-full border border-[#EBD7DD] bg-white px-7 py-3.5 text-sm font-semibold text-[#3B232B] transition hover:border-[#B85C75] hover:bg-[#F9E6EC] hover:text-[#943B54] active:scale-95 dark:border-[#452E37] dark:bg-[#2B1D23] dark:text-[#F9EEF2] dark:hover:border-[#E69FB3] dark:hover:bg-[#3D2630]"
            >
              Let's Connect
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative w-72 sm:w-80">
            <div className="absolute -bottom-4 -right-4 h-full w-full rounded-t-full rounded-b-3xl bg-[#F2D5DF] dark:bg-[#3D2630]" />

            <div className="relative overflow-hidden rounded-t-full rounded-b-3xl border-2 border-[#EBD7DD] bg-white shadow-xl dark:border-[#452E37] dark:bg-[#2B1D23]">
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