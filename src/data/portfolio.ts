import type { PortfolioData } from '../types';

/**
 * All site content lives here. Edit this file to update the portfolio —
 * no component changes needed.
 */
export const portfolio: PortfolioData = {
  profile: {
    name: 'Omar Abbass',
    role: 'Software Developer',
    tagline:
      'Computer Science graduate building frontend and full-stack web apps with React, TypeScript and Laravel.',
    location: 'Lodz, Poland',
    email: 'abbass.omar@outlook.com',
    resumeUrl: undefined, // e.g. '/resume.pdf' (put the file in /public)
    about: [
      "I'm a Computer Science graduate currently pursuing a master's in Computer Science and Information Technology at Lodz University of Technology, with hands-on experience across backend and frontend development.",
      'I built the GIS and frontend parts of a real-time digital twin for a three-phase electrical network, designed and developed the UI of a home chef marketplace app, and delivered more than four full-stack projects with React and Laravel.',
    ],
    languages: ['Arabic (native)', 'English (C1)'],
    socials: [
      { label: 'GitHub', url: 'https://github.com/omarabbass-03', icon: 'github' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/omar-abbass-77b813226', icon: 'linkedin' },
      { label: 'Email', url: 'mailto:abbass.omar@outlook.com', icon: 'email' },
    ],
  },

  skills: [
    { category: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'C++', 'PHP', 'SQL'] },
    { category: 'Web development', items: ['React', 'Laravel', 'Tailwind CSS', 'Bootstrap', 'jQuery'] },
    { category: 'Backend & data', items: ['Backend development', 'SQL databases'] },
    { category: 'Design', items: ['UI/UX design', 'Responsive layouts'] },
    { category: 'Tools', items: ['Git', 'Version control'] },
    {
      category: 'Foundations',
      items: ['Probability & statistics', 'Optimization', 'Neural networks', 'Deep learning'],
    },
  ],

  projects: [
    {
      title: 'Digital Twin for a Three-Phase Electrical Network',
      subtitle: 'Graduation project · King Salman International University',
      description:
        'A digital twin that monitors and controls a three-phase electrical network in real time. I developed the GIS component and built the frontend for viewing and interacting with the system.',
      tech: ['TypeScript', 'Next.js', 'GIS'],
      // Repo (e-twin) is private, so no repoUrl. Add liveUrl if it gets deployed.
      featured: true,
    },
    {
      title: 'Cookia',
      subtitle: 'Co-founded project · Home chef marketplace',
      description:
        'A cooking app that connects home chefs with people looking for home-cooked and local cuisine. I designed the complete UI/UX and built responsive frontend components.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX'],
      featured: true,
    },
    {
      title: 'Full Stack Web Development Diploma',
      subtitle: 'WE · 07/2024 – 10/2024',
      description: 'Delivered more than four complete frontend and backend projects using React and Laravel.',
      tech: ['React', 'Laravel', 'PHP'],
      repoUrl: 'https://github.com/omarabbass-03/WeFullStack-internship',
      featured: true,
    },
    {
      title: 'Employees MS',
      description: 'A simple employees management system built with PHP.',
      tech: ['PHP', 'HTML'],
      repoUrl: 'https://github.com/omarabbass-03/Employees-MS',
    },
    {
      title: 'Movies',
      description: 'A simple movies website for browsing films.',
      tech: ['JavaScript', 'HTML', 'CSS'],
      repoUrl: 'https://github.com/omarabbass-03/Movies',
    },
    {
      title: 'Steganography',
      description: 'Simple applications of steganography for hiding and ciphering data.',
      tech: ['Python'],
      repoUrl: 'https://github.com/omarabbass-03/Steganography',
    },
    {
      title: 'Gym Database System',
      description: 'A simple application for a gym database system.',
      tech: ['Database'],
      repoUrl: 'https://github.com/omarabbass-03/Gym-Database-System',
    },
    {
      title: 'Echo',
      description: 'Echo — a website template.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      repoUrl: 'https://github.com/omarabbass-03/Echo',
    },
  ],

  experience: [
    {
      role: 'Co-founder, UI/UX Designer & Frontend Developer',
      company: 'Cookia',
      period: undefined, // TODO: add dates, e.g. '2025 — Present'
      location: 'Home chef marketplace app',
      highlights: [
        'Co-founded a cooking app that connects home chefs with people looking for home-cooked and local cuisine.',
        'Designed the complete UI/UX of the app.',
        'Built frontend components in React, TypeScript and Tailwind CSS, with responsive layouts across breakpoints.',
      ],
    },
    {
      role: 'Sales Advisor',
      company: 'Concentrix',
      period: '03/2026 — 10/2026',
      location: 'Giza, Egypt',
      highlights: [
        'Investigated customer-reported issues and resolved them under tight targets.',
        'Communicated clearly with customers and colleagues, and met sales and satisfaction goals.',
      ],
    },
  ],

  education: [
    {
      degree: 'Master of Computer Science and Information Technology',
      school: 'Lodz University of Technology',
      period: '10/2026 — Present',
      location: 'Lodz, Poland',
    },
    {
      degree: 'B.S. Computer Science',
      school: 'King Salman International University',
      period: '2021 — 2025',
      location: 'El Tor, South Sinai, Egypt',
    },
  ],

  courses: [
    {
      title: 'Internship, Intro to AI',
      provider: 'Zewail City',
      period: '08/2023 — 11/2023',
      details:
        'Python, data preparation and exploration, probability and statistics for ML, optimization, neural networks and deep learning.',
    },
    { title: 'Full Stack Web Development Diploma', provider: 'WE', period: '07/2024 — 10/2024' },
    { title: 'Nanodegree in Web Development', provider: 'Udacity' },
    {
      title: 'Intro to the Internet of Things; Advanced Topics and Future Trends in Database Technologies',
      provider: 'Coursera',
    },
    { title: 'Fundamentals of Python, Variance; Full Python Course', provider: 'Hsoub Academy' },
  ],
};
