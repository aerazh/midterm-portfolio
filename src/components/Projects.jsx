import React, { useState, useEffect } from 'react';

function ProjectCard({
  projectNumber,
  title,
  category,
  shortDescription,
  techTags,
  imageUrl,
  onOpenDetails,
}) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-[#EBD7DD] bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#D99BB0] hover:shadow-xl hover:shadow-[#B85C75]/15 dark:border-[#452E37] dark:bg-[#2B1D23] dark:hover:border-[#E69FB3]">
      <div className="relative h-52 w-full overflow-hidden bg-[#F6ECEF] dark:bg-[#23171C]">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/85 px-3 py-1 font-serif text-xs font-semibold italic text-[#3B232B] shadow-sm backdrop-blur-md dark:border-[#593643] dark:bg-[#1A1115]/85 dark:text-[#F9EEF2]">
          No. 0{projectNumber}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B85C75] dark:text-[#E69FB3]">
          {category}
        </span>

        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#3B232B] dark:text-[#F9EEF2]">
          {title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#70525C] dark:text-[#D4BAC3]">
          {shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {techTags.map((tag, index) => {
            return (
              <span
                key={index}
                className="rounded-full bg-[#F9E6EC] px-3 py-1 text-xs font-medium text-[#943B54] dark:bg-[#3D2630] dark:text-[#F2B8C8]"
              >
                {tag}
              </span>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenDetails}
          className="mt-6 w-full rounded-full border border-[#B85C75] py-2.5 text-sm font-semibold text-[#B85C75] transition hover:bg-gradient-to-r hover:from-[#B85C75] hover:to-[#9E4760] hover:text-white active:scale-95 dark:border-[#E69FB3] dark:text-[#E69FB3] dark:hover:from-[#E69FB3] dark:hover:to-[#D4829A] dark:hover:text-[#1A1115]"
        >
          View Project Details →
        </button>
      </div>
    </div>
  );
}

function Projects() {
  const myGithubUsername = 'aerazh';

  const myProjectsList = [
    {
      id: 1,
      title: 'My Long Weekend Special',
      category: 'WebProg',
      shortDescription:
        'A creative 500+ word HTML5 journal website with inline CSS, an embedded Taylor Swift audio player, and a Halloween-themed photo archive.',
      fullDescription:
        'Built for our Basic HTML activity using semantic HTML5 elements and inline CSS. Designed with a spooky purple-and-amber Halloween aesthetic, it features a custom header banner, an embedded HTML5 audio soundtrack player ("I Knew It, I Knew You" by Taylor Swift), rounded story cards recounting a Timezone Halloween trip with my sisters, a tilted polaroid-style Weekend Archive collage, and a Scream Ghostface quote footer.',
      techTags: ['HTML5', 'Inline CSS', 'HTML5 Audio', 'Creative Layout'],
      imageUrl: './images/1.png',
      galleryImages: [
        './images/1.png',
        './images/2.png',
        './images/3.png',
        './images/4.png',
      ],
      liveLink: '',
      repoLink: 'https://github.com/aerazh',
    },
    {
      id: 2,
      title: 'Personal Profile Website (Box Model & Flexbox)',
      category: 'WebProg',
      shortDescription:
        'A warm, multi-page personal profile site using inline, internal, and external CSS with Flexbox layouts and expandable skill cards.',
      fullDescription:
        'Created for our Basic CSS (Box Model & Flexbox) activity. This multi-page website opens with a sunlit ocean hero quote ("Even the longest journey begins under the same sun") and flows into a butter-yellow and espresso profile page, personal story, hobbies, goals & aspirations, an interactive Skill Set grid with hover/expand details, and a personal contact card.',
      techTags: ['HTML5', 'CSS3', 'Box Model', 'Flexbox'],
      imageUrl: './images/5.png',
      galleryImages: [
        './images/5.png',
        './images/6.png',
        './images/7.png',
        './images/8.png',
        './images/9.png',
        './images/10.png',
        './images/11.png',
        './images/12.png',
      ],
      liveLink: '',
      repoLink: 'https://github.com/aerazh',
    },
    {
      id: 3,
      title: 'Gloss & Gossip — Beauty & Fashion Blog',
      category: 'WebProg',
      shortDescription:
        'A chic editorial beauty blog ("Pretty Lips & Unfiltered Tips") built with CSS Grid, mobile-first layouts, and a custom sidebar.',
      fullDescription:
        'Developed for Activity 3: CSS Grid and Mobile. Gloss & Gossip is a multi-page beauty and lifestyle blog spanning Home, Beauty Journal, and About pages. It uses CSS Grid and Flexbox to organize a 3-column Trending Now showcase, an Editor’s Pick feature, a creative sidebar with "Current Obsessions" and "Mirror Thoughts" quotes, and full editorial article views with a responsive hamburger menu.',
      techTags: ['HTML5', 'CSS Grid', 'Mobile-First', 'Responsive Design'],
      imageUrl: './images/13.png',
      galleryImages: [
        './images/13.png',
        './images/14.png',
        './images/15.png',
        './images/16.png',
        './images/17.png',
      ],
      liveLink: '',
      repoLink: 'https://github.com/aerazh',
    },
    {
      id: 4,
      title: 'HERSPACE — UI/UX Mobile App Design',
      category: 'USERDES',
      shortDescription:
        'A female-centered productivity and wellness mobile app prototype in Canva, backed by user personas and three rounds of usability testing.',
      fullDescription:
        'Created as our USERDES capstone design project ("for every woman you are becoming"). Built around the user persona Hannah Santos to help women reduce mental load and information fragmentation. The prototype integrates five modules—Her Home, Her Tasks, Her Week, Her Stories, and Her Community—and went through three iterative rounds of user testing and visual hierarchy refinements documented in our UI/UX research paper.',
      techTags: ['Canva', 'UI/UX Research', 'User Persona', 'Usability Testing'],
      imageUrl: './images/18.png',
      galleryImages: [
        './images/18.png',
        './images/19.png',
        './images/20.png',
        './images/21.png',
        './images/22.png',
        './images/23.png',
      ],
      liveLink: 'https://canva.link/bdqo1ymvo2l4eki',
      repoLink: '',
    },
    {
      id: 5,
      title: 'HERSPACE — Bootstrap Static Website',
      category: 'WebProg',
      shortDescription:
        'A static HTML/CSS recreation of the HERSPACE UI/UX prototype built using 7+ Bootstrap components and responsive utilities.',
      fullDescription:
        'Built for Activity 4: Bootstrap, translating our USERDES HERSPACE wireframes into a static multi-screen web interface. Preserves the calming rose, sage green, and cream palette using Bootstrap grid layouts, cards, progress indicators, badges, navigation bars, and utility classes across Home, Tasks, Week, Stories, and Community views.',
      techTags: ['HTML5', 'CSS3', 'Bootstrap 5', 'Responsive Utilities'],
      imageUrl: './images/24.png',
      galleryImages: [
        './images/24.png',
        './images/25.png',
        './images/26.png',
        './images/27.png',
        './images/28.png',
      ],
      liveLink: '',
      repoLink: 'https://github.com/aerazh',
    },
    {
      id: 6,
      title: 'HERSPACE — ReactJS Interactive Web App',
      category: 'WebProg',
      shortDescription:
        'A full component-based rebuild of HERSPACE using React, Vite, and Tailwind CSS with props, .map(), and interactive useState.',
      fullDescription:
        'Rebuilt the HERSPACE prototype into a modern ReactJS + Vite + Tailwind CSS application. Organized into reusable components inside src/components/ with props destructuring, dynamic array rendering via .map(), and interactive state management using useState across the Home dashboard, categorized To-Do tasks, Weekly schedule grid, Stories feed, and Community discussions.',
      techTags: ['ReactJS', 'Vite', 'Tailwind CSS', 'useState & Props'],
      imageUrl: './images/29.png',
      galleryImages: [
        './images/29.png',
        './images/30.png',
        './images/31.png',
        './images/32.png',
        './images/33.png',
      ],
      liveLink: '',
      repoLink: 'https://github.com/aerazh/herspace.git',
    },
    {
      id: 7,
      title: 'My Ledger — Dreamy Expense Tracker',
      category: 'WebProg',
      shortDescription:
        'A periwinkle-themed Vanilla JavaScript expense portfolio and daily allowance tracker using ES6 array methods and DOM updates.',
      fullDescription:
        'Built for our Mini Expense Tracker JavaScript activity using a clean 2-file setup (index.html and script.js). Users can log purchases with custom categories (Food & Cafe, Chauffeur & Rides, Boutique & Other) and Purchase Moods ("Treat Yourself", "Daily Essential", "Aesthetic Investment"), filter statements by category, and watch a live Daily Allowance Meter track spending against a ₱2,000.00 limit using ES6 spread, destructuring, .filter(), .map(), and .reduce().',
      techTags: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'ES6 Array Methods'],
      imageUrl: './images/34.png',
      galleryImages: ['./images/34.png'],
      liveLink: '',
      repoLink: 'https://github.com/aerazh',
    },
    {
      id: 8,
      title: 'WeSpend — Expense & Reimbursement System',
      category: 'OutSystems',
      shortDescription:
        'An enterprise expense reimbursement web app built in OutSystems with role-based dashboards, approval workflows, and payment tracking.',
      fullDescription:
        'Developed in OutSystems by Group 3 (ITchyworms) to replace manual paper expense tracking. Features four role-based portals—Employee, Manager, Finance, and Admin—supporting receipt uploads, manager approval queues with mandatory rejection comments, finance payment processing, and admin management for employees, departments, expense categories, and payment methods (Bank Transfer, Cash, GCash, Payroll, PayMaya).',
      techTags: [
        'OutSystems',
        'Role-Based Access',
        'Approval Workflow',
        'Admin Dashboard',
      ],
      imageUrl: './images/35.png',
      galleryImages: [
        './images/35.png',
        './images/36.png',
        './images/37.png',
        './images/38.png',
        './images/39.png',
        './images/40.png',
        './images/41.png',
        './images/42.png',
        './images/43.png',
        './images/44.png',
        './images/45.png',
      ],
      liveLink: '',
      repoLink: '',
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchText, setSearchText] = useState('');

  const [selectedProject, setSelectedProject] = useState(null);

  const [githubRepos, setGithubRepos] = useState([]);
  const [isLoadingRepos, setIsLoadingRepos] = useState(true);
  const [repoErrorMessage, setRepoErrorMessage] = useState('');

  useEffect(() => {
    async function fetchMyGithubRepos() {
      try {
        setIsLoadingRepos(true);
        setRepoErrorMessage('');

        const response = await fetch(
          `https://api.github.com/users/${myGithubUsername}/repos?sort=updated&per_page=4`
        );

        if (!response.ok) {
          throw new Error('Could not load GitHub repositories right now.');
        }

        const data = await response.json();
        setGithubRepos(data);
      } catch (error) {
        setRepoErrorMessage(error.message);
      } finally {
        setIsLoadingRepos(false);
      }
    }

    fetchMyGithubRepos();
  }, []);

  function handleOpenProjectTab(project) {
    setSelectedProject(project);
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  if (selectedProject !== null) {
    return (
      <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
        <button
          type="button"
          onClick={() => setSelectedProject(null)}
          className="rounded-full border border-[#EBD7DD] bg-white px-5 py-2.5 text-xs font-semibold text-[#3B232B] shadow-sm transition hover:border-[#B85C75] hover:bg-[#F9E6EC] hover:text-[#943B54] active:scale-95 dark:border-[#452E37] dark:bg-[#2B1D23] dark:text-[#F9EEF2] dark:hover:bg-[#3D2630]"
        >
          ← Back to All Projects
        </button>

        <div className="mt-8 rounded-3xl border border-[#EBD7DD] bg-white p-6 shadow-sm dark:border-[#452E37] dark:bg-[#2B1D23] sm:p-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B85C75] dark:text-[#E69FB3]">
            {selectedProject.category}
          </span>

          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#3B232B] dark:text-[#F9EEF2] sm:text-5xl">
            {selectedProject.title}
          </h2>

          <div className="mt-5 flex flex-wrap gap-2">
            {selectedProject.techTags.map((tag, index) => {
              return (
                <span
                  key={index}
                  className="rounded-full bg-[#F9E6EC] px-4 py-1.5 text-xs font-medium text-[#943B54] dark:bg-[#3D2630] dark:text-[#F2B8C8]"
                >
                  {tag}
                </span>
              );
            })}
          </div>

          <p className="mt-6 text-base leading-relaxed text-[#70525C] dark:text-[#D4BAC3]">
            {selectedProject.fullDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            {selectedProject.liveLink !== '' && (
              <a
                href={selectedProject.liveLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#B85C75] px-7 py-3 text-xs font-semibold text-white transition hover:bg-[#943B54] active:scale-95 dark:bg-[#E69FB3] dark:text-[#1A1115]"
              >
                View Prototype / Live
              </a>
            )}

            {selectedProject.repoLink !== '' && (
              <a
                href={selectedProject.repoLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#EBD7DD] bg-[#FDF9FA] px-7 py-3 text-xs font-semibold text-[#3B232B] transition hover:border-[#B85C75] hover:bg-[#F9E6EC] hover:text-[#943B54] active:scale-95 dark:border-[#452E37] dark:bg-[#23171C] dark:text-[#F9EEF2]"
              >
                GitHub Repository
              </a>
            )}
          </div>

          <div className="mt-10">
            <h3 className="font-serif text-2xl font-semibold text-[#3B232B] dark:text-[#F9EEF2]">
              Project Screenshots ({selectedProject.galleryImages.length})
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
              {selectedProject.galleryImages.map((picPath, index) => {
                return (
                  <div
                    key={index}
                    className="overflow-hidden rounded-2xl border border-[#EBD7DD] bg-[#FDF9FA] dark:border-[#452E37] dark:bg-[#1A1115]"
                  >
                    <img
                      src={picPath}
                      alt={`${selectedProject.title} screenshot ${index + 1}`}
                      className="w-full object-cover"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const filteredProjects = myProjectsList.filter((project) => {
    let matchesCategory = false;
    if (selectedCategory === 'All') {
      matchesCategory = true;
    } else if (project.category === selectedCategory) {
      matchesCategory = true;
    }

    const lowerSearch = searchText.toLowerCase();
    const lowerTitle = project.title.toLowerCase();
    const lowerDesc = project.shortDescription.toLowerCase();

    let matchesSearch = false;
    if (lowerTitle.includes(lowerSearch) || lowerDesc.includes(lowerSearch)) {
      matchesSearch = true;
    }

    if (matchesCategory === true && matchesSearch === true) {
      return true;
    } else {
      return false;
    }
  });

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B85C75] dark:text-[#E69FB3]">
            Selected Works
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#3B232B] dark:text-[#F9EEF2] sm:text-5xl">
            Projects Showcase
          </h2>
        </div>

        <div className="w-full md:w-72">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            className="w-full rounded-full border border-[#EBD7DD] bg-white px-5 py-2.5 text-sm text-[#3B232B] outline-none focus:border-[#B85C75] dark:border-[#452E37] dark:bg-[#2B1D23] dark:text-[#F9EEF2]"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {['All', 'WebProg', 'USERDES', 'OutSystems'].map((categoryName) => {
          const isActive = selectedCategory === categoryName;
          return (
            <button
              key={categoryName}
              type="button"
              onClick={() => setSelectedCategory(categoryName)}
              className={
                isActive === true
                  ? 'rounded-full bg-[#B85C75] px-5 py-2 text-xs font-semibold text-white transition active:scale-95 dark:bg-[#E69FB3] dark:text-[#1A1115]'
                  : 'rounded-full border border-[#EBD7DD] bg-white px-5 py-2 text-xs font-semibold text-[#70525C] transition hover:border-[#B85C75] hover:bg-[#F9E6EC] hover:text-[#943B54] active:scale-95 dark:border-[#452E37] dark:bg-[#2B1D23] dark:text-[#D4BAC3]'
              }
            >
              {categoryName}
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <p className="mt-12 text-center text-sm text-[#70525C] dark:text-[#D4BAC3]">
          No projects matched your search. Try clearing the search box!
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            return (
              <ProjectCard
                key={project.id}
                projectNumber={project.id}
                title={project.title}
                category={project.category}
                shortDescription={project.shortDescription}
                techTags={project.techTags}
                imageUrl={project.imageUrl}
                onOpenDetails={() => handleOpenProjectTab(project)}
              />
            );
          })}
        </div>
      )}

      <div className="mt-20 rounded-3xl border border-[#EBD7DD] bg-[#F6ECEF] p-8 dark:border-[#452E37] dark:bg-[#23171C]">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B85C75] dark:text-[#E69FB3]">
          Live from GitHub API (@{myGithubUsername})
        </p>
        <h3 className="mt-1 font-serif text-3xl font-semibold text-[#3B232B] dark:text-[#F9EEF2]">
          Recent Repositories
        </h3>

        {isLoadingRepos === true && (
          <p className="mt-4 text-sm text-[#70525C] dark:text-[#D4BAC3]">
            Loading repositories from GitHub...
          </p>
        )}

        {repoErrorMessage !== '' && (
          <p className="mt-4 text-sm text-red-600 dark:text-red-400">
            Error: {repoErrorMessage}
          </p>
        )}

        {isLoadingRepos === false && repoErrorMessage === '' && (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {githubRepos.map((repo) => {
              return (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-[#EBD7DD] bg-white p-5 transition hover:border-[#B85C75] hover:shadow-md dark:border-[#452E37] dark:bg-[#2B1D23] dark:hover:border-[#E69FB3]"
                >
                  <h4 className="font-semibold text-[#3B232B] dark:text-[#F9EEF2]">
                    {repo.name}
                  </h4>
                  <p className="mt-1 text-xs text-[#70525C] dark:text-[#D4BAC3]">
                    {repo.description
                      ? repo.description
                      : 'No description provided on GitHub.'}
                  </p>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;