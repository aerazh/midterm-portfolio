import React from 'react';

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-24 -top-20 h-96 w-96 rounded-full bg-[#F7D6E0]/70 blur-3xl dark:bg-[#5E2B3E]/40" />
      <div className="pointer-events-none absolute -right-24 top-20 h-96 w-96 rounded-full bg-[#FDE4CF]/60 blur-3xl dark:bg-[#4A2E35]/40" />

      <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#EBC7D3] bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#943B54] shadow-sm backdrop-blur-sm dark:border-[#593643] dark:bg-[#2B1D23]/80 dark:text-[#F2B8C8]">
              <span>-</span> IT Student . Beginner Developer 
            </span>

            <h1 className="mt-6 font-serif text-5xl font-semibold leading-tight text-[#3B232B] dark:text-[#F9EEF2] sm:text-6xl">
              Hi, I'm{' '}
              <span className="italic text-[#B85C75] underline decoration-[#EBD7DD] decoration-2 underline-offset-8 dark:text-[#E69FB3] dark:decoration-[#593643]">
                Liara Hidalgo
              </span>
              .
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#70525C] dark:text-[#D4BAC3] sm:text-lg">
              An IT student, developer, and lifelong learner passionate about
              creating thoughtful digital spaces—blending clean design with
              practical technology.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-full bg-gradient-to-r from-[#B85C75] to-[#9E4760] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#B85C75]/25 transition hover:-translate-y-0.5 hover:shadow-xl active:scale-95 dark:from-[#E69FB3] dark:to-[#D4829A] dark:text-[#1A1115]"
              >
                View My Work →
              </a>

              <a
                href="#contact"
                className="rounded-full border border-[#EBD7DD] bg-white/90 px-7 py-3.5 text-sm font-semibold text-[#3B232B] shadow-sm backdrop-blur-sm transition hover:border-[#B85C75] hover:bg-[#F9E6EC] hover:text-[#943B54] active:scale-95 dark:border-[#452E37] dark:bg-[#2B1D23] dark:text-[#F9EEF2] dark:hover:border-[#E69FB3] dark:hover:bg-[#3D2630]"
              >
                Let's Connect
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative w-72 sm:w-80">
              <div className="absolute -bottom-5 -right-5 h-full w-full rounded-t-full rounded-b-3xl border-2 border-[#D99BB0] bg-gradient-to-br from-[#F7DCE4] to-[#FDEBE2] dark:border-[#6E4453] dark:from-[#3D2630] dark:to-[#2B1D23]" />

              <div className="relative overflow-hidden rounded-t-full rounded-b-3xl border-2 border-white bg-white shadow-2xl dark:border-[#452E37] dark:bg-[#2B1D23]">
                <img
                  src="./images/me.jpeg"
                  alt="Portrait of Liara Hidalgo"
                  className="h-96 w-full object-cover"
                />
              </div>

              <div className="absolute -bottom-3 -left-6 rounded-2xl border border-white/80 bg-white/85 px-4 py-3 shadow-lg backdrop-blur-md dark:border-[#593643] dark:bg-[#2B1D23]/90">
                <p className="font-serif text-lg font-semibold italic text-[#B85C75] dark:text-[#E69FB3]">
                  08+ Projects
                </p>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#70525C] dark:text-[#D4BAC3]">
                  Web . UI/UX . Apps
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden border-y border-[#EBD7DD] bg-gradient-to-r from-[#F9E6EC] via-[#FDF5F0] to-[#F9E6EC] py-3 dark:border-[#452E37] dark:from-[#26181E] dark:via-[#2E1D24] dark:to-[#26181E]">
        <div className="animate-marquee flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.22em] text-[#943B54] dark:text-[#E69FB3]">
          <span>React & Vite</span>
          <span>✦</span>
          <span>Tailwind CSS</span>
          <span>✦</span>
          <span>UI/UX Design</span>
          <span>✦</span>
          <span>OutSystems</span>
          <span>✦</span>
          <span>Creative Coding</span>
          <span>✦</span>
          <span>React & Vite</span>
          <span>✦</span>
          <span>Tailwind CSS</span>
          <span>✦</span>
          <span>UI/UX Design</span>
          <span>✦</span>
          <span>OutSystems</span>
          <span>✦</span>
          <span>Creative Coding</span>
          <span>✦</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;