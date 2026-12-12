import React, { useState, useEffect } from 'react';

function ProjectCard({
  title,
  category,
  shortDescription,
  techTags,
  imageUrl,
  onOpenDetails,
}) {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-[#E7DDD3] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-[#302A25] dark:bg-[#211C19]">
      <div className="h-52 w-full overflow-hidden bg-[#EFE6DD] dark:bg-[#2B2420]">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C88A7A]">
          {category}
        </span>

        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#2B2420] dark:text-[#F5EFE8]">
          {title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5C5149] dark:text-[#CFC5BC]">
          {shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {techTags.map((tag, index) => {
            return (
              <span
                key={index}
                className="rounded-full bg-[#F7EBE7] px-3 py-1 text-xs font-medium text-[#8C4F41] dark:bg-[#312521] dark:text-[#E5A998]"
              >
                {tag}
              </span>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenDetails}
          className="mt-6 w-full rounded-full border border-[#2B2420] py-2.5 text-sm font-semibold text-[#2B2420] transition hover:bg-[#2B2420] hover:text-[#FAF7F2] dark:border-[#E5A998] dark:text-[#E5A998] dark:hover:bg-[#E5A998] dark:hover:text-[#171412]"
        >
          View Project Details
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
    ]
}
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchText, setSearchText] = useState('');

  const [selectedProjectModal, setSelectedProjectModal] = useState(null);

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