// Central source for portfolio content. Replace items marked [REPLACE] before launch.
export const profile = {
  name: 'Rudra Deshpande',
  role: 'Software Developer',
  headline: 'Building useful software with care and curiosity.',
  location: 'Pune, India',
  email: 'rudradespande324@gmail.com',
  phone: '08421287594',
  linkedin: 'https://linkedin.com/in/rudra-deshpande-833a09419',
  github: 'https://github.com/[REPLACE]',
  resume: '/resume.pdf',
  availability: 'Open to internship opportunities',
  intro: 'I’m an Information Technology undergraduate at Pune Institute of Computer Technology. I enjoy turning ideas into reliable, approachable software—from database-backed web applications to tools that help people make better decisions.',
  summary: 'Currently building my foundations in software engineering through coursework and hands-on projects. I’m especially interested in AI/ML, application security, and dependable cloud-based software.',
};

export const education = [
  {
    degree: 'Bachelor of Engineering, Information Technology',
    institution: 'Pune Institute of Computer Technology (PICT)',
    detail: 'Savitribai Phule Pune University · Current CGPA: 8.11',
    period: 'September 2023 — Present',
    location: 'Pune, India',
  },
  {
    degree: 'Higher Secondary Certificate (12th)',
    institution: 'Jeevansanskar Mahavidyalaya',
    detail: 'Maharashtra State Board · 72.17%',
    period: 'May 2022 — June 2023',
    location: 'Parbhani, India',
  },
  {
    degree: 'Secondary School Certificate (10th)',
    institution: "Oasis's English School",
    detail: 'Maharashtra State Board · 98.50%',
    period: 'May 2020 — June 2021',
    location: 'Parbhani, India',
  },
];

export const projects = [
  {
    number: '01',
    name: 'Wanderlust',
    type: 'Full-stack travel listing platform',
    description: 'A travel listing application built around an MVC structure, with CRUD workflows, RESTful APIs, server-side validation, and persistent listing data.',
    contributions: ['Built with Node.js, Express.js, MongoDB, Mongoose, and EJS.', 'Implemented authentication and server-side validation.', 'Created responsive interfaces with Bootstrap.'],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Bootstrap'],
    repo: 'https://github.com/[REPLACE]',
    demo: '',
    visual: 'wanderlust',
  },
  {
    number: '02',
    name: 'Skill Scout',
    type: 'AI-powered skill gap analyzer',
    description: 'A career exploration tool that helps users identify skill gaps and discover areas for improvement based on their goals.',
    contributions: ['Integrated AI-driven analysis for personalized skill insights.', 'Built and deployed using Lovable Cloud and Vercel.', 'The résumé describes authentication and data storage; confirm the public demo before sharing.'],
    stack: ['AI / ML', 'Web application', 'Lovable Cloud', 'Vercel'],
    repo: 'https://github.com/[REPLACE]',
    demo: '',
    visual: 'skill-scout',
  },
];

export const skillGroups = [
  { name: 'Languages', items: ['C++', 'JavaScript'] },
  { name: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap'] },
  { name: 'Backend', items: ['Node.js', 'Express.js', 'EJS'] },
  { name: 'Databases', items: ['SQL', 'MongoDB'] },
  { name: 'Core concepts', items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'REST APIs', 'MVC Architecture', 'Operating Systems', 'Computer Networks & Security'] },
  { name: 'Tools', items: ['Git', 'GitHub'] },
];

export const awards = [
  { title: 'MHT-CET 2023', detail: 'Admitted to Pune Institute of Computer Technology (PICT), Pune.' },
];

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Contact', to: '/contact' },
];
