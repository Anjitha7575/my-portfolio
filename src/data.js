/*
  CONTENT: all the words on your site live here.
  Edit text, add a project, or change a link here. You don't need to touch the components.
*/

export const profile = {
  name: 'Anjitha',
  fullName: 'Anjitha D',
  logo: 'AD.',
  roles: ['Software Engineer', 'AI Builder'],
  tagline: 'Web engineer moving into AI. I build AI agents and test them to find where they break.',
  openToWork: true, // set to false to hide the "Open to work" tag
  // heroImage: '/hero.jpg',
  heroImage: '/hero1.png',
  // Put your photo in the "public" folder as photo.jpg and set: photo: '/photo.jpg'
  // While it's empty, the small round photo is hidden.
  photo: '',
  email: 'anjd137@gmail.com',
  location: 'Bangalore, India',
  github: 'https://github.com/Anjitha7575',
  leetcode: 'https://leetcode.com/u/anjitha',
  resumes: [
    { label: 'AI and research resume', file: '/resume/Anjitha_D_Resume_AI.pdf' },
    { label: 'Full-stack resume', file: '/resume/Anjitha_D_Resume_FullStack.pdf' },
  ],
};

// The 4 highlights under the picture. icon: laptop, spark, chart, code
export const highlights = [
  { icon: 'spark', title: 'AI agents', sub: 'MCP, LangGraph, tool calling' },
  { icon: 'chart', title: 'AI evals', sub: 'Hidden tests, AI judges' },
  { icon: 'code', title: 'Model tuning', sub: 'LoRA on Gemma 4' },
  { icon: 'laptop', title: 'Full stack web', sub: 'Walmart, Flipkart, Startups' },
];

export const about = [
  "I'm a software engineer in Bangalore. I built and owned web products at Walmart, Flipkart and product startups: React on the front, GraphQL and Node.js behind it.",
  "Since August 2026 I've been moving into AI full-time by building: AI agents, a small eval of AI coding agents, and a Kaggle writeup on where small coding agents break.",
];

// points: short lines shown under each job. Leave [] for none.
export const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'Walmart Global Tech, Account and Identity team',
    years: '2024 – Aug 2026',
    points: [
      'Owned the frontend and GraphQL layer of the Account and Profile platform: login, signup and profile, used across Walmart.',
      'Onboarded new Walmart and partner apps to identity, each with its own login type.',
      'Shipped address de-duplication using an internal LLM API, as a live product feature.',
      'Built Recipe to Cart (POC): search a dish, get its ingredients from past buys, add all to cart in one click.',
      'Built an AI on-call tool for my team: reads alerts and logs, spots bot attacks, files Jira tickets or posts to Slack.',
      'Worked in a team across India and the US; mentored juniors and did code reviews.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Repute Networks (HR tech startup)',
    years: '2020 – 2024',
    points: [
      'Built the frontend of an HR app marketplace, where companies find and use partner apps (background checks, benefits, salary advances, wellness) inside their HR software.',
      'Built token-based single sign-on inside iframes, so partner apps open in our product without a second login.',
      'Worked with partner app teams and my manager to onboard each app to the platform.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Flipkart (consultant)',
    years: '2018 – 2020',
    points: [
      'Built seller account and profile pages.',
      'Built the customer care portal for seller issues.',
    ],
  },
  { role: 'Software Engineer', company: 'IONOS Networks (startup)', years: '2017 – 2018', points: [] },
  { role: 'Senior System Engineer', company: 'Infosys (client: Apple)', years: '2014 – 2017', points: [] },
];

// Tech stack, shown as a list. Add or remove tools in each line.
export const techStack = [
  { group: 'Frontend', items: 'React, JavaScript, Next.js, Redux, React Query, Tailwind' },
  { group: 'Backend', items: 'Node.js, GraphQL, Python, FastAPI, MongoDB' },
  { group: 'AI', items: 'MCP, LangGraph, Gemini API, LoRA, RAG, AI evals, OpenCV' },
  { group: 'Cloud and tools', items: 'Docker, Kubernetes, AWS S3, Git, Claude Code' },
];

// (old badge list, not used any more) short: the 2 letters on the small badge
export const tools = [
  { name: 'React', short: 'Re' },
  { name: 'JavaScript', short: 'JS' },
  { name: 'Next.js', short: 'Nx' },
  { name: 'Redux', short: 'Rx' },
  { name: 'GraphQL', short: 'GQ' },
  { name: 'Node.js', short: 'No' },
  { name: 'MongoDB', short: 'Mo' },
  { name: 'Python', short: 'Py' },
  { name: 'FastAPI', short: 'Fa' },
  { name: 'Docker', short: 'Do' },
  { name: 'Kubernetes', short: 'K8' },
  { name: 'AWS S3', short: 'S3' },
  { name: 'MCP', short: 'Mc' },
  { name: 'LangGraph', short: 'Lg' },
  { name: 'Gemini API', short: 'Ge' },
  { name: 'LoRA', short: 'Lo' },
  { name: 'AI evals', short: 'Ev' },
  { name: 'RAG', short: 'Rg' },
  { name: 'OpenCV', short: 'Cv' },
  { name: 'Claude Code', short: 'CC' },
];

/*
  Projects.
  big: the large text in the coloured box.  bar: how full the bar is (0 to 100), or null for no bar.
  color: 'blue', 'navy' or 'amber'.  link: GitHub repo or demo. Empty = no link.
*/
export const projects = [
  {
    title: 'Evals for AI coding agents',
    sub: 'Benchmark on real React bugs',
    big: '0/5 → 4/5',
    small: 'Codex on the hardest task, default vs high effort',
    bar: 80,
    color: 'blue',
    desc: 'Hidden tests on real React timing bugs. Ran Claude Opus, Claude Haiku, Codex and Gemini 3 Flash 5 times each. Crashes counted apart from wrong answers.',
    tags: ['Python', 'Evals', 'Agents'],
    link: 'https://github.com/Anjitha7575/swe-bug-fix-evals',
  },
  {
    title: 'Night Sky Finder',
    sub: 'Meta AI Hackathon 2026, solo',
    big: '85%',
    small: 'right vs 35% for the model alone. 76 of 79 meteor calls right.',
    bar: 85,
    color: 'amber',
    desc: 'AI agent that spots meteors in sky-camera clips, about 1 cent a clip. Built alone in one week.',
    tags: ['OpenCV', 'Tool calling', 'FastAPI'],
    link: 'https://github.com/Anjitha7575/night-sky-finder',
  },
  {
    title: 'On-call agent',
    sub: 'Learning MCP by building',
    big: 'Error → PR',
    small: 'Reads logs, fixes the code, runs tests, opens a pull request',
    bar: null,
    color: 'navy',
    desc: 'My own MCP server with 8 tools. Safety rules live in code: no edits outside the app, no PR while tests fail, no merge tool.',
    tags: ['MCP', 'Claude', 'Python'],
    link: 'https://github.com/Anjitha7575/oncall-agent',
  },
  {
    title: 'System Design Coach',
    sub: 'AI coach for interview practice',
    big: 'Score 8+',
    small: 'An AI critic grades each design and asks for a rewrite below 8/10',
    bar: null,
    color: 'amber',
    desc: 'A LangGraph flow with Gemini. Python does the maths, not the AI. A rubric grader scores answers out of 100.',
    tags: ['LangGraph', 'Gemini', 'FastAPI'],
    link: 'https://github.com/Anjitha7575/system-design-coach',
  },
  {
    title: 'Small coding agents',
    sub: 'Gemma 4 Kaggle paper track',
    big: '9 → 17',
    small: 'of 67 real GitHub bugs fixed, zero crashes',
    bar: 25,
    color: 'navy',
    desc: 'Offline Gemma 4 agent. Studied every failed run and found 7 root causes. Then fine-tuned it with LoRA.',
    tags: ['Gemma 4', 'LoRA', 'Python'],
    link: 'https://github.com/Anjitha7575', // change to the repo or Kaggle writeup link
  },
  {
    title: 'LabStory AI',
    sub: 'Lab report tracker',
    big: 'With sources',
    small: 'Chat answers only from your reports',
    bar: null,
    color: 'blue',
    desc: 'Gemini turns each report into checked, structured data. It never diagnoses.',
    tags: ['Gemini', 'RAG'],
    link: 'https://github.com/Anjitha7575/LabStory_AI',
  },
];

export const learning = [
  { title: 'M.Tech, VLSI Design', where: 'Amrita School of Engineering, CGPA 7.83', link: '' },
  { title: 'B.Tech, ECE', where: 'Amrita School of Engineering, CGPA 7.94', link: '' },
  { title: 'Future of AI', where: 'BlueDot Impact', link: 'https://bluedot.org/certification?id=recHhcIc36MuoL1BS' },
  { title: 'Applied AI for Real-World Applications', where: 'IIT Kharagpur', link: '' },
];
