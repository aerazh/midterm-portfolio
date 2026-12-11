import React from 'react';

function SkillGroupCard({ category, skills }) {
  return (
    <div className="rounded-2xl border border-[#E7DDD3] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-[#302A25] dark:bg-[#211C19]">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#C88A7A]">
        Core Category
      </p>
      <h3 className="mt-1 font-serif text-xl font-semibold text-[#2B2420] dark:text-[#F5EFE8]">
        {category}
      </h3>

      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skillName, index) => {
          return (
            <span
              key={index}
              className="rounded-full bg-[#F7EBE7] px-3.5 py-1.5 text-xs font-medium text-[#8C4F41] dark:bg-[#312521] dark:text-[#E5A998]"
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
      category: 'App & Hardware Prototyping',
      skills: ['Flutter', 'C++ (Arduino)'],
    },
    {
      id: 3,
      category: 'Cloud & Data',
      skills: [
        'Microsoft Azure',
        'AWS Cloud Foundations',
        'Oracle Database (SQL)',
      ],
    },
    {
      id: 4,
      category: 'Version Control & Platforms',
      skills: ['Git', 'GitHub', 'WordPress'],
    },
  ];

  return (
    <section
      id="about"
      className="border-t border-[#E7DDD3] bg-[#F4EFE9] py-20 dark:border-[#302A25] dark:bg-[#1D1916]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C88A7A]">
            About Me
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2B2420] dark:text-[#F5EFE8] sm:text-4xl">
            Creating thoughtful digital spaces from scratch.
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#5C5149] dark:text-[#CFC5BC]">
            Hi, I'm Liara—an IT student, developer, and lifelong learner
            passionate about creating thoughtful digital spaces. My journey in
            tech is fueled by a love for reading, continuous experimentation,
            and understanding how things work under the hood. From building
            interactive web apps and mobile interfaces to tinkering with cloud
            infrastructure and hardware sensors, I thrive on learning new tools
            and bringing ideas to life from scratch.
          </p>

          <p className="mt-4 text-base leading-relaxed text-[#5C5149] dark:text-[#CFC5BC]">
            When I step away from my screen, you can usually find me immersed in
            a good book, organizing my next creative project, or exploring new
            ways to blend clean design with practical technology.
          </p>
        </div>

        <h3 className="mt-12 font-serif text-2xl font-semibold text-[#2B2420] dark:text-[#F5EFE8]">
          Core Skills & Technologies
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {mySkillsList.map((group) => {
            return (
              <SkillGroupCard
                key={group.id}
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