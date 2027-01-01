/** Public site content, except projects (see projects.ts). Edit text here. */

export const SITE_URL = 'https://portfolio-pranav-alpha.vercel.app'

export const profile = {
  name: 'Pranav Dabade',
  role: 'Full stack developer',
  place: 'Sangli, India',
  // TODO(Pranav): confirm what you are open to, and from when.
  availability: 'Open to internships, junior roles and small business projects',
  headline: 'I design and build web apps for small businesses and product teams.',
  intro:
    'I’m Pranav Dabade, a full stack developer from Sangli, India. I work with React, Node.js and MongoDB, and I’m growing in UI/UX design.',
  email: 'pranavddabade@gmail.com',
  github: 'https://github.com/PranavDDabade',
  linkedin: 'https://www.linkedin.com/in/pranav-dabade-237809401',
  resume: '/portfolio/resume.pdf',
  resumeFile: 'Pranav_Dabade_Resume.pdf',
}

export const about = {
  title: 'A good web app feels simple. Making it work that way is the part I enjoy.',
  // TODO(Pranav): add two or three personal lines.
  text: [
    'I’m studying Computer Science and Business Systems at KIT College of Engineering in Kolhapur. Before that I did a three-year diploma in Computer Science and Engineering.',
    'I like working across the whole app: the first React component, the API and database behind it, and the deployment that puts it in front of people.',
  ],
}

export const process = [
  {
    title: 'Plan',
    text: 'We agree who will use it, what they need to get done, and what the first version leaves out.',
  },
  {
    title: 'Design',
    text: 'I lay out the main screens, phone size first, so you can react before any code is written.',
  },
  {
    title: 'Build',
    text: 'I build the interface, the API and the database in small steps you can open and try.',
  },
  {
    title: 'Deploy',
    text: 'I put it online, check it on real screen sizes, and hand over the code and how to run it.',
  },
] as const

export const services = [
  {
    title: 'Web app development',
    text: 'Apps with sign-in, a database and an admin side, such as ordering, file sharing or quote requests.',
    with: 'React, Node.js, Express, MongoDB',
  },
  {
    title: 'UI/UX design',
    text: 'Clear screens and flows for a new product, or a tidier version of one people find hard to use.',
    with: 'User flows, wireframes, responsive layouts',
  },
  {
    title: 'Design to code',
    text: 'You have the design. I turn it into a fast, responsive and accessible front end.',
    with: 'React, TypeScript, Tailwind CSS',
  },
]

/** The stack named in the intro, shown as amber keys. */
export const mainStack = ['React', 'Node.js', 'MongoDB Atlas']

export const skills = [
  { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Bootstrap', 'HTML', 'CSS'] },
  { title: 'Backend and APIs', items: ['Node.js', 'Express', 'Flask', 'REST APIs', 'JWT', 'Zod', 'Nodemailer'] },
  { title: 'Data and cloud', items: ['MongoDB Atlas', 'MySQL', 'Firebase', 'AWS S3', 'Vercel', 'Render'] },
  {
    title: 'Languages and tools',
    items: ['JavaScript', 'Python', 'Java', 'C++', 'SQL', 'Git', 'Postman', 'scikit-learn', 'Pandas'],
  },
]

export const experience = [
  {
    period: 'Feb to Apr 2026',
    title: 'MERN Stack Development Intern',
    place: 'Soft Nexis Technology, remote',
    text: 'Built responsive full-stack features with React, Node.js, Express and MongoDB, wrote REST APIs, and worked with the team on GitHub.',
    /** From the text above, for the skills keyboard. */
    stack: ['React', 'Node.js', 'Express', 'MongoDB Atlas', 'REST APIs', 'Git'],
  },
]

export const education = [
  {
    period: '2024 to 2027 (expected)',
    title: 'B.Tech in Computer Science and Business Systems',
    place: 'KIT College of Engineering, Kolhapur',
  },
  {
    period: '2021 to 2024',
    title: 'Diploma in Computer Science and Engineering',
    place: 'Sharad Institute of Technology, Ichalkaranji',
  },
]

export const certificates = [
  {
    period: 'Jul to Oct 2025',
    title: 'Cyber Security and Privacy, Elite',
    place: 'NPTEL, IIT Madras',
  },
]
