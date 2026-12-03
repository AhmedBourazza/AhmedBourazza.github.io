// ============================================================
//  Edit this file to customise the portfolio.
//  Images can be URLs or local files in "assets/" (e.g. 'assets/project.png').
// ============================================================

// Project screenshots, optimised (WebP, 1536 px wide) and stored with the site
const P = 'assets/projects/';

export const profile = {
  name: 'Ahmed Bourazza',
  shortName: 'Ahmed',
  role: 'Computer Science Engineer',
  photo: 'assets/ahmed.jpg', // small frame on the desk
  portrait: 'assets/ahmed-pro.jpg', // main portrait: wall frame and About window
  status: 'Looking for a full-time role, available immediately and open to any location in France',
  intro:
    'Software engineer used to delivering business applications end to end, from the first requirements to production. ' +
    'I gained my full-stack and cloud experience at large groups (VINCI Energies, OCP, Amorino) and at the IT consultancy ALTEN.',
  // 6 sticky notes on the 3D board
  boardSkills: ['C#/.NET', 'Angular React', 'Azure Cloud', 'SQL Server', 'DevOps CI/CD', 'Python AI'],
  // Full list shown in the "About me" panel
  skills: [
    'Java', 'C#', 'TypeScript', 'Python', 'Spring Boot', 'ASP.NET Core', 'Angular', 'React',
    'SQL Server', 'PostgreSQL', 'MongoDB', 'Azure', 'Azure DevOps', 'GitHub Actions', 'Docker',
    'SonarQube', 'Checkmarx', 'xUnit', 'Figma', 'Scrum', 'GitHub Copilot', 'Claude Code',
  ],
  // Missions are listed without the tech stack on purpose
  experience: [
    {
      title: 'Analyst Developer',
      company: 'VINCI Energies SI · Le Mans, France',
      missions: [
        'Designed and built CS Bag v2, a web application for tracking projects at VINCI Energies SI.',
        'Structured the data model and cleaned up the database, removing more than 150,000 duplicates.',
        'Set up scheduled email alerts and redesigned screens from design mockups.',
        'Code quality and security checks, testing and cloud deployments within an Agile team.',
      ],
    },
    {
      title: 'Software Engineer',
      company: 'Amorino · Le Mans, France',
      missions: [
        'Developed an internal stock and procurement management tool with real-time tracking of critical thresholds.',
        'Integrated a conversational AI agent that helps managers forecast demand and optimise orders.',
        'Set up a message bus to synchronise data between the shops and the central back office.',
      ],
      softSkills: ['Communication', 'Organization', 'Team coordination'],
    },
    {
      title: 'Full-Stack Developer',
      company: 'OCP · El Jadida, Morocco',
      missions: [
        'Built from scratch an application that lets firefighters inspect safety equipment on tablet and web instead of paper forms.',
        'Gathered requirements directly in the field, then designed the database and a layered REST API.',
        'Implemented authentication, three permission levels and dashboards, followed by testing and onboarding the teams.',
      ],
    },
    {
      title: 'Full-Stack Developer',
      company: 'ALTEN · Fès, Morocco',
      missions: [
        'Developed an incident tracking tool that makes it easier for consultants to report blockers and share solutions.',
        'Modelled the data and built two interfaces (requesters and administrators), with code quality and security checks.',
      ],
    },
  ],
  // Extracurricular activities
  involvement: [
    {
      role: 'President',
      org: 'Future Pioneers Club (charity club)',
      description: 'Led the Future Pioneers charity club, dedicated to helping and supporting people in need (aid and mentoring).',
    },
  ],
  education: [
    { title: 'Engineering degree, Computer Science', school: 'ENSIM, Le Mans' },
    { title: 'Preparatory and engineering cycle', school: 'ENSA Fès' },
  ],
  email: 'ahmed.bourazza.pro@gmail.com',
  phone: '+33 7 51 56 87 31',
  // Contact form: messages are forwarded to your inbox by FormSubmit (formsubmit.co).
  // After the activation email, you can replace the address below with the random
  // alias FormSubmit gives you, so your email isn't visible in the code.
  contactForm: 'https://formsubmit.co/ajax/ahmed.bourazza.pro@gmail.com',
  // AI assistant: URL of the Cloudflare Worker (…/chat). Leave empty to hide the assistant.
  assistantUrl: 'https://ahmed-portfolio-assistant.ahmedbourazza.workers.dev/chat',
  // Visitor counter: your GoatCounter code (the "xxx" in xxx.goatcounter.com).
  // Leave empty to hide the counter.
  goatcounter: 'ahmedbourazza',
  socials: {
    github: 'https://github.com/Ahmedbourazza',
    linkedin: 'https://www.linkedin.com/in/ahmed-bourazza-06618b244/',
    instagram: 'https://www.instagram.com/ah_m_ed1b/',
  },
};

// Projects are laid out on the wall in 2 rows; the columns adapt to how many there are
export const projects = [
  {
    title: 'Réplique',
    type: 'AI · Language coach · Live',
    description:
      'Speak a new language by playing real-life scenes (restaurant, job interview, doctor…) with an AI partner who stays in character. ' +
      'Every line is corrected in red ink, you can call your partner live by voice, words go into a spaced-repetition notebook ' +
      'and each scene ends with a scored review. Site in English, French and Arabic. ' +
      'Try it in one click, no sign-up (first load can take ~1 min on free hosting).',
    tech: ['ASP.NET Core 9', 'Angular 20', 'PostgreSQL', 'Gemini Live', 'WebSockets', 'Docker', 'CI'],
    color: '#f2643f',
    image: P + 'replique.webp',
    link: 'https://replique-jf4q.onrender.com/',
    linkLabel: 'Try it live',
    video: P + 'replique-ad.mp4',
    poster: P + 'replique-ad-poster.jpg',
    code: 'https://github.com/AhmedBourazza/coach-langues',
  },
  {
    title: 'Abandoned Object Detection',
    type: 'AI · Computer vision',
    description:
      'Automatically spots bags and objects left unattended using computer vision, with a web interface to follow the alerts.',
    tech: ['Python', 'Django', 'OpenCV', 'YOLOv8', 'DeepSORT'],
    color: '#22d3ee',
    image: P + 'object-detection.webp',
    link: 'https://www.linkedin.com/posts/ahmed-bourazza-06618b244_its-always-exciting-to-bring-ai-into-real-world-activity-7373303229734109184-1IeV',
    code: 'https://github.com/Ahmedbourazza/object-detection',
  },
  {
    title: 'Recipe Finder',
    type: 'Web app',
    description:
      'Recipe search engine by ingredients, connected to TheMealDB API, packaged with Docker and shipped through a CI/CD pipeline.',
    tech: ['Java 17', 'Spring Boot', 'MySQL', 'Docker', 'GitHub Actions'],
    color: '#84cc16',
    image: null,
    link: null,
    code: 'https://github.com/Ahmedbourazza/Recipes-project',
  },
  {
    title: 'Hand Sign & Face Recognition',
    type: 'AI · Machine learning',
    description: 'Website that recognises hand signs and faces with machine learning models served through Flask.',
    tech: ['Python', 'Flask', 'Machine Learning'],
    color: '#ec4899',
    image: P + 'hand-sign.webp',
    link: null,
    code: null,
  },
  {
    title: 'Fire Control System',
    type: 'Web app · OCP',
    description:
      'Lets firefighters at OCP inspect safety equipment (pumps, extinguishers) on tablet and web instead of paper forms, with three permission levels and dashboards.',
    tech: ['Spring Boot', 'Spring Security', 'Spring Session', 'MySQL'],
    color: '#f97316',
    image: P + 'fire-control.webp',
    link: 'https://www.linkedin.com/posts/ahmed-bourazza-06618b244_ocp-stage-innovation-activity-7236283786089361409-plXN',
    code: null,
  },
  {
    title: 'FlaShop',
    type: 'E-commerce',
    description: 'E-commerce application with separate customer, owner and administrator spaces.',
    tech: ['ASP.NET', 'Bootstrap', 'MySQL', 'JavaScript'],
    color: '#a78bfa',
    image: P + 'flashop.webp',
    link: 'https://www.linkedin.com/posts/ahmed-bourazza-06618b244_flashop-ecommerce-aspnetcore-activity-7147713403321552897-j3l2',
    code: null,
  },
  {
    title: 'Incident Management',
    type: 'Web app · ALTEN',
    description:
      'Incident management system for reporting, tracking and resolving issues, with dedicated spaces for consultants and beneficiaries.',
    tech: ['MERISE', 'PHP', 'MySQL'],
    color: '#3b82f6',
    image: P + 'incident.webp',
    link: 'https://www.linkedin.com/posts/ahmed-bourazza-06618b244_alten-webdevelopment-activity-7131377487703351297-IE_O',
    code: null,
  },
  {
    title: 'ShapesWar',
    type: '2D game',
    description: 'Minimalist 2D action game where the player controls a cube in battle.',
    tech: ['Unity'],
    color: '#fbbf24',
    image: P + 'shapeswar.webp',
    link: null,
    code: null,
  },
  {
    title: 'Library Management',
    type: 'Desktop app',
    description: 'Desktop library management application.',
    tech: ['Windows Forms', 'MySQL'],
    color: '#10b981',
    image: P + 'library.webp',
    link: 'https://www.linkedin.com/posts/ahmed-bourazza-06618b244_librarymanagementsystem-techinnovation-cshforms-activity-7136409529981792258-taU-',
    code: null,
  },
  {
    title: 'Library System',
    type: 'Web app · Spring',
    description: 'Library management system built with Spring and a MongoDB database.',
    tech: ['Spring', 'MongoDB'],
    color: '#6366f1',
    image: P + 'library-spring.webp',
    link: null,
    code: null,
  },
];
