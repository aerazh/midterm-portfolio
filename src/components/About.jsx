import React from 'react';

function SkillGroupCard({ numberLabel, category, skills }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#EBD7DD] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#B85C75]/10 dark:border-[#452E37] dark:bg-[#2B1D23]">
      <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#E69FB3] via-[#F2C6B4] to-[#B85C75]" />

      <div className="flex items-center justify-between pt-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B85C75] dark:text-[#E69FB3]">
          Core Category
        </p>
        <span className="font-serif text-2xl font-semibold italic text-[#DFB8C5] dark:text-[#6E4453]">
          {numberLabel}
        </span>
      </div>

      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#3B232B] dark:text-[#F9EEF2]">
        {category}
      </h3>

      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skillName, index) => {
          return (
            <span
              key={index}
              className="rounded-full border border-[#F2D8E1] bg-[#FDF5F7] px-3.5 py-1.5 text-xs font-medium text-[#943B54] dark:border-[#593643] dark:bg-[#3D2630] dark:text-[#F2B8C8]"
            >
              {skillName}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function About() {
  const mySkillsList = [
    {
      id: 1,
      numberLabel: '01',
      category: 'Web Development',
      skills: [
        'React JS',
        'Tailwind CSS',
        'Vanilla JavaScript',
        'HTML5',
        'CSS3',
      ],
    },
    {
      id: 2,
      numberLabel: '02',
      category: 'App & Hardware Prototyping',
      skills: ['Flutter', 'C++ (Arduino)'],
    },
    {
      id: 3,
      numberLabel: '03',
      category: 'Cloud & Data',
      skills: [
        'Microsoft Azure',
        'AWS Cloud Foundations',
        'Oracle Database (SQL)',
      ],
    },
    {
      id: 4,
      numberLabel: '04',
      category: 'Version Control & Platforms',
      skills: ['Git', 'GitHub', 'WordPress'],
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F6ECEF] py-20 dark:bg-[#23171C]"
    >
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#F7D6E0]/60 blur-3xl dark:bg-[#4D2636]/40" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B85C75] dark:text-[#E69FB3]">
            ✦ About Me
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#3B232B] dark:text-[#F9EEF2] sm:text-5xl">
            Creating thoughtful digital spaces from scratch.
          </h2>

          <div className="mt-6 rounded-3xl border border-[#EBD7DD] bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-[#452E37] dark:bg-[#2B1D23]/80 sm:p-8">
            <p className="text-base leading-relaxed text-[#70525C] dark:text-[#D4BAC3]">
              Hi, I'm Liara—an IT student, developer, and lifelong learner
              passionate about creating thoughtful digital spaces. My journey in
              tech is fueled by a love for reading, continuous experimentation,
              and understanding how things work under the hood. From building
              interactive web apps and mobile interfaces to tinkering with cloud
              infrastructure and hardware sensors, I thrive on learning new tools
              and bringing ideas to life from scratch.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#70525C] dark:text-[#D4BAC3]">
              When I step away from my screen, you can usually find me immersed
              in a good book, organizing my next creative project, or exploring
              new ways to blend clean design with practical technology.
            </p>
          </div>
        </div>

        <h3 className="mt-12 font-serif text-3xl font-semibold text-[#3B232B] dark:text-[#F9EEF2]">
          Core Skills & Technologies
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {mySkillsList.map((group) => {
            return (
              <SkillGroupCard
                key={group.id}
                numberLabel={group.numberLabel}
                category={group.category}
                skills={group.skills}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;