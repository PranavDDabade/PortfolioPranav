import type { PortfolioData } from '../types/portfolio'

export const fallbackPortfolio: PortfolioData = {
  source: 'fallback',
  profile: {
    fullName: 'Pranav Dabade',
    shortName: 'Pranav',
    role: 'Full Stack (MERN) Developer',
    tagline: 'Full Stack Developer · MERN & Cloud',
    location: 'Based in India',
    remoteNote: 'Open to remote opportunities',
    availabilityStatus: 'Available for work',
    availabilityLocation: 'India · Remote friendly',
    heroLeadBeforeName: "Hi, I'm ",
    heroLeadName: 'Pranav',
    heroLeadMiddle: '. I build ',
    heroLeadHighlight: 'secure web apps',
    heroLeadAfter: ' from the interface to the cloud.',
    heroHighlights: [
      'Responsive React interfaces',
      'Node.js & Express APIs',
      'Cloud storage & authentication',
    ],
    email: 'pranavddabade@gmail.com',
    github: 'https://github.com/PranavDDabade',
    linkedin: 'https://www.linkedin.com/in/pranav-dabade',
    resumeUrl: '/portfolio/resume.pdf',
    introEyebrow: '01 / Introduction',
    introHeadline: 'A good web app feels simple.',
    introMutedHeadline: 'Making it work that way is the part I enjoy.',
    introBadges: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'AWS S3'],
    introPillars: [
      {
        title: 'What I do',
        text: 'Build full-stack web applications with React, Node.js, Express, and MongoDB.',
      },
      {
        title: 'What I focus on',
        text: 'Responsive interfaces, clear APIs, and secure authentication and file handling.',
      },
      {
        title: 'What I’m looking for',
        text: 'Full-stack roles and projects where I can take features from idea to deployment.',
      },
    ],
    workSummary: 'Two full-stack projects: secure file sharing and machine learning for health data.',
    aboutEyebrow: '03 / About',
    aboutHeadline: "I'm Pranav Dabade.",
    aboutBio:
      "I'm a MERN developer and a Computer Science and Business Systems student at KIT College of Engineering. I like working across the stack: from the first React component to the API, database, and deployment behind it.",
    certifications: [
      'Cyber Security and Privacy · NPTEL–IIT Madras · Elite',
      'Java (Basic) · HackerRank',
      'CSS (Basic) · HackerRank',
    ],
    contactEyebrow: '04 / Get in touch',
    contactHeadline: 'Let’s build something together.',
    contactSubtext: "Have a project or a full-stack role in mind? I'd love to hear from you.",
  },
  projects: [
    {
      name: 'CloudVault',
      type: 'FULL STACK / CLOUD',
      description:
        'A secure cloud file-sharing platform with role-based access, shareable links, and a dashboard for tracking storage.',
      tags: ['React', 'Node.js', 'MongoDB Atlas', 'AWS S3'],
      url: 'https://cloudvault-1-9w0z.onrender.com/',
      source: '',
      image: '/portfolio/cloudvault.webp',
      imageAlt: 'CloudVault file manager and storage analytics',
      visualType: 'image',
      order: 1,
    },
    {
      name: 'HeartInsights',
      type: 'FULL STACK / MACHINE LEARNING',
      description:
        'A machine-learning app for estimating cardiovascular risk from clinical inputs, with CSV batch predictions and downloadable reports.',
      tags: ['React', 'Express', 'Flask', 'scikit-learn'],
      url: 'https://heartinsights.vercel.app',
      source: 'https://github.com/PranavDDabade/heartinsights',
      image: '',
      imageAlt: 'HeartInsights illustration with a heart and an ECG waveform',
      visualType: 'heartArt',
      order: 2,
    },
  ],
  skills: [
    {
      number: '01',
      title: 'Frontend',
      description: 'React.js, HTML, CSS, Tailwind CSS, Bootstrap',
      order: 1,
    },
    {
      number: '02',
      title: 'Backend & APIs',
      description: 'Node.js, Express.js, REST APIs, JWT',
      order: 2,
    },
    {
      number: '03',
      title: 'Data & cloud',
      description: 'MongoDB Atlas, MySQL, Firebase, AWS S3',
      order: 3,
    },
    {
      number: '04',
      title: 'Languages & tools',
      description: 'JavaScript, Java, Python, C++, SQL, Git, Postman',
      order: 4,
    },
  ],
  experience: [
    {
      period: 'Feb 2026 — Apr 2026',
      role: 'MERN Stack Intern',
      company: 'Soft Nexis Technology · Remote',
      description:
        'Built full-stack MERN applications, styled interfaces with Tailwind CSS, and collaborated using Git and GitHub.',
      order: 1,
    },
    {
      period: 'Jun 2023 — Jul 2023',
      role: 'Android Developer Intern',
      company: 'Onestar Software Solution · On-site',
      description:
        'Developed native Android applications in Android Studio, focusing on responsive layouts and intuitive interfaces.',
      order: 2,
    },
  ],
  education: [
    {
      period: '2024 — 2027',
      degree: 'B.Tech in Computer Science and Business Systems',
      institution: 'KIT College of Engineering, Kolhapur',
      score: 'CGPA 7.9',
      order: 1,
    },
    {
      period: '2021 — 2024',
      degree: 'Diploma in Computer Science and Engineering',
      institution: 'Sharad Institute of Technology, Polytechnic, Ichalkaranji',
      score: '85.94%',
      order: 2,
    },
    {
      period: '2020 — 2021',
      degree: 'Secondary School Certificate',
      institution: 'Swa. Savarkar Pratishthan, Sangli',
      score: '82.60%',
      order: 3,
    },
  ],
}
