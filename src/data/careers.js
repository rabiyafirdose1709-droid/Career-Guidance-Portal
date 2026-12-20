/**
 * Career Guidance Portal - Career Database
 *
 * Each career object contains all information displayed on the Career Card
 * and the full Career Detail page (description, qualifications, skills,
 * salary outlook, day-to-day responsibilities, and step-by-step roadmap).
 */

export const CAREERS = [
  {
    id: 'software-developer',
    title: 'Software Developer',
    shortTitle: 'Software Dev',
    category: 'Technology',
    icon: 'Code2',
    accent: 'blue',
    tagline: 'Design, build, and maintain applications that power the modern digital world.',
    description:
      'Software Developers turn ideas and real-world problems into reliable web, mobile, and desktop applications. They write clean code, collaborate with designers and product teams, test features, and continuously improve software performance for millions of users.',
    qualifications: [
      "Bachelor's degree in Computer Science, Software Engineering, Information Technology, or related field",
      'Strong foundation in programming fundamentals, data structures, and algorithms',
      'Optional alternative: Accredited coding bootcamp or self-taught portfolio with real projects',
      'Internships, hackathons, or open-source contributions to stand out to employers',
    ],
    skills: [
      'Programming (Python, JavaScript, Java, or C++)',
      'Data Structures & Algorithms',
      'HTML, CSS & Frontend Frameworks (React)',
      'Backend APIs & Databases (Node.js, SQL)',
      'Git & Version Control',
      'Debugging & Automated Testing',
      'Problem Solving & Logical Thinking',
      'Team Collaboration & Agile Basics',
    ],
    tools: ['VS Code', 'Git & GitHub', 'React', 'Node.js', 'PostgreSQL', 'Docker'],
    dailyWork: [
      'Writing and reviewing clean, maintainable code for new product features',
      'Debugging issues and optimizing application speed and reliability',
      'Collaborating with UI/UX designers, QA testers, and project managers',
      'Deploying updates and documenting technical architecture',
    ],
    salaryRange: '$65,000 – $135,000 / year',
    growthOutlook: 'Very High (+17% projected demand)',
    workStyle: 'Remote, Hybrid, or On-site',
    roadmap: [
      {
        stage: 'Phase 1',
        duration: 'Months 1–2',
        title: 'Programming Foundations',
        description:
          'Master one beginner-friendly language (JavaScript or Python), understand variables, loops, functions, and basic problem solving.',
        topics: ['Variables & Data Types', 'Loops & Conditionals', 'Functions', 'Git & GitHub Basics'],
      },
      {
        stage: 'Phase 2',
        duration: 'Months 3–4',
        title: 'Core Computer Science & Web Basics',
        description:
          'Learn how the web works along with essential data structures and algorithms used in technical interviews and real apps.',
        topics: ['HTML5 & Modern CSS', 'Arrays, Maps & Stacks', 'Time Complexity', 'Responsive Design'],
      },
      {
        stage: 'Phase 3',
        duration: 'Months 5–7',
        title: 'Frontend & Backend Development',
        description:
          'Build interactive user interfaces with React and connect them to REST APIs and relational or document databases.',
        topics: ['React Components & Hooks', 'Node.js & Express', 'SQL & Database Design', 'Authentication'],
      },
      {
        stage: 'Phase 4',
        duration: 'Months 8–10',
        title: 'Real-World Projects & Deployment',
        description:
          'Ship 2–3 polished full-stack projects to Vercel or similar platforms and practice testing, code quality, and teamwork.',
        topics: ['Automated Testing', 'CI/CD & Cloud Deployment', 'Portfolio Website', 'Open-Source PRs'],
      },
      {
        stage: 'Phase 5',
        duration: 'Months 11–12',
        title: 'Career Launch & Internships',
        description:
          'Polish your resume, practice coding interviews and system basics, and apply for internships or junior developer roles.',
        topics: ['LeetCode Practice', 'System Design Basics', 'Resume & LinkedIn', 'Mock Interviews'],
      },
    ],
    recommendedResources: [
      { title: 'freeCodeCamp Full-Stack Curriculum', type: 'Free Course' },
      { title: 'The Odin Project', type: 'Free Path' },
      { title: 'MDN Web Docs', type: 'Documentation' },
    ],
    keywords: [
      'coding',
      'programming',
      'web',
      'apps',
      'react',
      'javascript',
      'python',
      'java',
      'frontend',
      'backend',
      'full stack',
      'software',
    ],
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    shortTitle: 'Data Science',
    category: 'Data & AI',
    icon: 'BarChart3',
    accent: 'purple',
    tagline: 'Transform raw data into meaningful insights, predictions, and intelligent solutions.',
    description:
      'Data Scientists combine statistics, programming, and domain curiosity to uncover hidden patterns inside large datasets. From building recommendation engines to forecasting trends in healthcare, finance, and climate science, they help organizations make smarter decisions backed by evidence.',
    qualifications: [
      "Bachelor's degree in Data Science, Statistics, Mathematics, Computer Science, or Economics",
      'Strong mathematical grounding in probability, linear algebra, and statistical inference',
      'Master’s degree is common for advanced research or AI roles, but strong portfolios open entry doors',
      'Hands-on projects analyzing real public datasets and presenting clear visual stories',
    ],
    skills: [
      'Python & R for Data Analysis',
      'Statistics & Probability',
      'SQL & Data Wrangling',
      'Machine Learning Fundamentals',
      'Data Visualization (Matplotlib, Tableau, Power BI)',
      'Exploratory Data Analysis (Pandas, NumPy)',
      'Critical Thinking & Hypothesis Testing',
      'Storytelling with Data',
    ],
    tools: ['Python', 'Jupyter Notebook', 'Pandas', 'Scikit-learn', 'SQL', 'Tableau'],
    dailyWork: [
      'Cleaning, transforming, and validating messy real-world datasets',
      'Exploring correlations and running statistical experiments',
      'Training, evaluating, and tuning predictive machine learning models',
      'Presenting charts and actionable recommendations to stakeholders',
    ],
    salaryRange: '$75,000 – $150,000 / year',
    growthOutlook: 'Very High (+36% projected demand)',
    workStyle: 'Hybrid or Remote',
    roadmap: [
      {
        stage: 'Phase 1',
        duration: 'Months 1–2',
        title: 'Python, SQL & Spreadsheet Fluency',
        description:
          'Build confidence working with structured data using SQL queries, Excel/Sheets, and foundational Python scripts.',
        topics: ['Python Basics', 'SQL Joins & Aggregations', 'Excel Pivot Tables', 'Jupyter Notebooks'],
      },
      {
        stage: 'Phase 2',
        duration: 'Months 3–4',
        title: 'Statistics & Mathematics Core',
        description:
          'Develop intuition for distributions, hypothesis testing, correlation, probability, and linear algebra basics.',
        topics: ['Descriptive Statistics', 'Probability & Bayes', 'Hypothesis Testing', 'Linear Algebra Basics'],
      },
      {
        stage: 'Phase 3',
        duration: 'Months 5–7',
        title: 'Data Wrangling & Visualization',
        description:
          'Use Pandas and NumPy to clean messy datasets and communicate clear insights with dashboards and charts.',
        topics: ['Pandas & NumPy', 'Data Cleaning', 'Matplotlib & Seaborn', 'Tableau / Power BI'],
      },
      {
        stage: 'Phase 4',
        duration: 'Months 8–10',
        title: 'Machine Learning & Modeling',
        description:
          'Learn supervised and unsupervised algorithms, feature engineering, evaluation metrics, and overfitting prevention.',
        topics: ['Regression & Classification', 'Decision Trees & Random Forests', 'Clustering', 'Scikit-learn Pipelines'],
      },
      {
        stage: 'Phase 5',
        duration: 'Months 11–12',
        title: 'Portfolio Case Studies & Competitions',
        description:
          'Publish end-to-end notebooks on GitHub and Kaggle explaining the business question, methodology, and measurable impact.',
        topics: ['Kaggle Competitions', 'End-to-End Case Studies', 'Data Storytelling', 'Analytics Internships'],
      },
    ],
    recommendedResources: [
      { title: 'Kaggle Learn Micro-Courses', type: 'Free Interactive' },
      { title: 'Khan Academy Statistics & Probability', type: 'Free Course' },
      { title: 'Google Data Analytics Certificate', type: 'Structured Path' },
    ],
    keywords: [
      'data',
      'ai',
      'machine learning',
      'statistics',
      'math',
      'python',
      'analytics',
      'prediction',
      'visualization',
      'sql',
      'research',
    ],
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    shortTitle: 'Cybersecurity',
    category: 'Security',
    icon: 'ShieldCheck',
    accent: 'indigo',
    tagline: 'Protect networks, systems, and personal data from evolving digital threats.',
    description:
      'Cybersecurity Analysts serve as the digital guardians of modern organizations. They monitor networks for suspicious activity, investigate security alerts, test systems for vulnerabilities, and build defense strategies that keep sensitive information safe from cyberattacks.',
    qualifications: [
      "Bachelor's degree in Cybersecurity, Computer Science, Information Systems, or Network Engineering",
      'Understanding of computer networks, operating systems (Linux & Windows), and web security basics',
      'Industry certifications like CompTIA Security+, Google Cybersecurity, or ISC2 Certified in Cybersecurity (CC)',
      'Practical lab experience on platforms like TryHackMe or Hack The Box',
    ],
    skills: [
      'Networking Fundamentals (TCP/IP, DNS, HTTP)',
      'Linux & Windows System Administration',
      'Threat Detection & SIEM Monitoring',
      'Vulnerability Assessment & Ethical Hacking Basics',
      'Incident Response & Log Analysis',
      'Cryptography & Access Control',
      'Scripting for Automation (Python, Bash)',
      'Attention to Detail & Calm Under Pressure',
    ],
    tools: ['Wireshark', 'Nmap', 'Linux CLI', 'Splunk', 'Burp Suite', 'Metasploit'],
    dailyWork: [
      'Monitoring security dashboards and analyzing system logs for anomalies',
      'Running vulnerability scans and recommending patches to IT teams',
      'Investigating phishing attempts, malware alerts, and potential breaches',
      'Updating security policies and training employees on safe practices',
    ],
    salaryRange: '$70,000 – $140,000 / year',
    growthOutlook: 'Very High (+33% projected demand)',
    workStyle: 'Hybrid, On-site, or Remote (SOC)',
    roadmap: [
      {
        stage: 'Phase 1',
        duration: 'Months 1–2',
        title: 'IT, OS & Networking Foundations',
        description:
          'Learn how computers communicate over the internet and become comfortable navigating Linux and Windows terminals.',
        topics: ['TCP/IP & OSI Model', 'DNS, DHCP & Firewalls', 'Linux Command Line', 'Virtual Machines'],
      },
      {
        stage: 'Phase 2',
        duration: 'Months 3–4',
        title: 'Core Security Principles',
        description:
          'Understand the CIA triad, authentication, encryption, common cyberattacks, and risk management frameworks.',
        topics: ['CIA Triad', 'Encryption & Hashing', 'OWASP Top 10', 'Social Engineering Defense'],
      },
      {
        stage: 'Phase 3',
        duration: 'Months 5–7',
        title: 'Defensive Tools & Log Analysis',
        description:
          'Practice inspecting packet captures, analyzing logs, and setting up alert rules in modern SIEM platforms.',
        topics: ['Wireshark Packet Analysis', 'SIEM & Splunk Basics', 'IDS/IPS Concepts', 'Incident Response Cycle'],
      },
      {
        stage: 'Phase 4',
        duration: 'Months 8–10',
        title: 'Hands-On Labs & Scripting',
        description:
          'Sharpen your investigative instincts in safe legal labs and automate repetitive checks using Python or Bash.',
        topics: ['TryHackMe SOC Path', 'Nmap Scanning', 'Python & Bash Scripts', 'Cloud Security Basics'],
      },
      {
        stage: 'Phase 5',
        duration: 'Months 11–12',
        title: 'Certification & Entry Roles',
        description:
          'Prepare for an entry-level security certification and document lab write-ups to showcase practical skill.',
        topics: ['CompTIA Security+ Prep', 'ISC2 CC Exam', 'Home Lab Portfolio', 'SOC Analyst Internships'],
      },
    ],
    recommendedResources: [
      { title: 'TryHackMe Beginner Security Paths', type: 'Interactive Labs' },
      { title: 'ISC2 Certified in Cybersecurity (CC)', type: 'Entry Cert' },
      { title: 'Professor Messer Security+ Videos', type: 'Free Course' },
    ],
    keywords: [
      'security',
      'cyber',
      'hacking',
      'ethical hacker',
      'network',
      'linux',
      'privacy',
      'defense',
      'soc',
      'encryption',
      'threat',
      'protection',
    ],
  },
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    shortTitle: 'Graphic Design',
    category: 'Design & Creative',
    icon: 'Palette',
    accent: 'violet',
    tagline: 'Craft compelling visuals, brand identities, and digital experiences that inspire people.',
    description:
      'Graphic Designers communicate ideas visually through typography, color, layout, and illustration. Whether crafting a startup’s logo, designing social media campaigns, packaging products, or shaping modern digital interfaces, they blend artistic intuition with clear communication strategy.',
    qualifications: [
      "Bachelor's degree in Graphic Design, Visual Communication, Fine Arts, or Digital Media",
      'A strong visual portfolio often matters more than your specific degree title',
      'Fluency in industry-standard design software and print/digital production basics',
      'Experience taking creative briefs, iterating from feedback, and delivering brand systems',
    ],
    skills: [
      'Typography, Color Theory & Composition',
      'Brand Identity & Logo Design',
      'Adobe Creative Suite (Photoshop, Illustrator, InDesign)',
      'Figma & Digital Interface Layouts',
      'Visual Storytelling & Concept Sketching',
      'Print Production & Digital Asset Export',
      'Creativity & Eye for Detail',
      'Client Communication & Receiving Feedback',
    ],
    tools: ['Figma', 'Adobe Illustrator', 'Photoshop', 'InDesign', 'Canva Pro', 'Procreate'],
    dailyWork: [
      'Brainstorming concepts and building mood boards from client or team briefs',
      'Creating logos, posters, social media graphics, and marketing decks',
      'Refining typography, spacing, and color palettes for visual consistency',
      'Collaborating with writers, marketers, and developers to launch campaigns',
    ],
    salaryRange: '$48,000 – $98,000 / year',
    growthOutlook: 'Steady (+3% with high digital/UI demand)',
    workStyle: 'Remote, Freelance, Agency, or Hybrid',
    roadmap: [
      {
        stage: 'Phase 1',
        duration: 'Months 1–2',
        title: 'Visual Design Fundamentals',
        description:
          'Study how great designs guide the eye using balance, hierarchy, contrast, alignment, color psychology, and typography.',
        topics: ['Elements & Principles', 'Typography Pairing', 'Color Theory', 'Grid Systems'],
      },
      {
        stage: 'Phase 2',
        duration: 'Months 3–4',
        title: 'Core Design Tools Mastery',
        description:
          'Become fast and confident creating vector graphics, editing photos, and assembling layouts in modern software.',
        topics: ['Adobe Illustrator Vectors', 'Photoshop Retouching', 'Figma Components', 'File Formats (SVG, PNG, PDF)'],
      },
      {
        stage: 'Phase 3',
        duration: 'Months 5–7',
        title: 'Branding & Digital Design Projects',
        description:
          'Practice full brand identity kits including logos, style guides, packaging mockups, and social campaign systems.',
        topics: ['Logo Construction', 'Brand Guidelines', 'Poster & Editorial Layout', 'Social Media Systems'],
      },
      {
        stage: 'Phase 4',
        duration: 'Months 8–10',
        title: 'UI Basics & Motion Extras',
        description:
          'Expand your versatility by learning website/app layout design in Figma and subtle motion graphics for digital media.',
        topics: ['Responsive Web Layouts', 'Accessibility & Contrast', 'Mockup Presentation', 'Basic Motion Graphics'],
      },
      {
        stage: 'Phase 5',
        duration: 'Months 11–12',
        title: 'Portfolio & Freelance/Job Launch',
        description:
          'Curate 5–6 standout case studies on Behance or your own website explaining the problem, sketches, and final design.',
        topics: ['Behance / Dribbble Showcase', 'Case Study Writing', 'Design Critiques', 'Internships & Freelancing'],
      },
    ],
    recommendedResources: [
      { title: 'Canva Design School', type: 'Free Lessons' },
      { title: 'Figma Learn Design Basics', type: 'Free Interactive' },
      { title: 'Adobe Creative Cloud Tutorials', type: 'Official Guides' },
    ],
    keywords: [
      'design',
      'art',
      'creative',
      'visual',
      'branding',
      'logo',
      'typography',
      'figma',
      'photoshop',
      'illustrator',
      'ui',
      'drawing',
      'media',
    ],
  },
  {
    id: 'engineer',
    title: 'Engineer',
    shortTitle: 'Engineering',
    category: 'Engineering',
    icon: 'Cpu',
    accent: 'sky',
    tagline: 'Apply math, physics, and innovation to design real-world systems and structures.',
    description:
      'Engineers (Mechanical, Electrical, Civil, or Electronics) solve tangible physical problems by designing machines, bridges, clean energy grids, robotics, and smart devices. They bridge scientific theory with practical manufacturing, testing prototypes safely to improve everyday life.',
    qualifications: [
      "Bachelor's degree (B.E. / B.Tech / B.S.) in Mechanical, Electrical, Civil, Electronics, or Mechatronics Engineering",
      'Strong command of physics, calculus, materials science, and technical drawing',
      'Hands-on lab work, senior capstone design project, or student engineering clubs',
      'Professional licensure (e.g., FE / PE exam) optional or required depending on specialization and country',
    ],
    skills: [
      'Applied Mathematics & Physics',
      'CAD Modeling & Technical Drawing (AutoCAD, SolidWorks)',
      'Circuit Design or Structural Analysis',
      'Prototyping, Testing & Quality Assurance',
      'Systems Thinking & Troubleshooting',
      'Project Planning & Cost Estimation',
      'Safety Standards & Documentation',
      'Multidisciplinary Teamwork',
    ],
    tools: ['AutoCAD', 'SolidWorks', 'MATLAB', 'Arduino / Raspberry Pi', 'ANSYS', 'Excel'],
    dailyWork: [
      'Designing mechanical parts, circuits, or structural blueprints using CAD tools',
      'Running simulations to test strength, efficiency, and thermal safety',
      'Building physical prototypes and analyzing laboratory test results',
      'Coordinating with manufacturers, suppliers, and site teams to deliver builds',
    ],
    salaryRange: '$68,000 – $128,000 / year',
    growthOutlook: 'Strong (+7% to +11% across sectors)',
    workStyle: 'On-site, Lab, Field, or Hybrid',
    roadmap: [
      {
        stage: 'Phase 1',
        duration: 'Months 1–2',
        title: 'Math, Physics & Core Concepts',
        description:
          'Strengthen your fundamentals in calculus, mechanics, thermodynamics, or circuit theory tailored to your branch.',
        topics: ['Statics & Dynamics', 'Engineering Calculus', 'Basic Circuits', 'Units & Measurement'],
      },
      {
        stage: 'Phase 2',
        duration: 'Months 3–4',
        title: 'CAD & Simulation Software',
        description:
          'Learn how to translate sketches into accurate 2D blueprints and 3D digital prototypes ready for testing.',
        topics: ['2D Drafting (AutoCAD)', '3D Modeling (SolidWorks/Fusion 360)', 'MATLAB Basics', 'Technical Blueprints'],
      },
      {
        stage: 'Phase 3',
        duration: 'Months 5–7',
        title: 'Hands-On Prototyping & Electronics',
        description:
          'Move from screen to workbench by building physical models, working with sensors, or analyzing real materials.',
        topics: ['Arduino / Microcontrollers', '3D Printing & Machining', 'Lab Testing & Sensors', 'Material Properties'],
      },
      {
        stage: 'Phase 4',
        duration: 'Months 8–10',
        title: 'Capstone Design & Industry Standards',
        description:
          'Complete a team-based engineering project applying safety codes, cost analysis, and simulation validation.',
        topics: ['Finite Element Analysis', 'Failure Mode Analysis', 'Safety Standards', 'Project Scheduling'],
      },
      {
        stage: 'Phase 5',
        duration: 'Months 11–12',
        title: 'Internships & Engineering Career Prep',
        description:
          'Document your build portfolio with CAD renders and test data, join student competitions, and target graduate roles.',
        topics: ['Engineering Portfolio', 'FE Exam / Licensure Prep', 'Plant / Lab Internships', 'Technical Interviews'],
      },
    ],
    recommendedResources: [
      { title: 'MIT OpenCourseWare Engineering', type: 'Free Lectures' },
      { title: 'Autodesk Fusion 360 Learning', type: 'Free CAD Path' },
      { title: 'Khan Academy Physics & Calculus', type: 'Free Course' },
    ],
    keywords: [
      'engineering',
      'mechanical',
      'electrical',
      'civil',
      'electronics',
      'robotics',
      'physics',
      'cad',
      'machines',
      'hardware',
      'circuits',
      'structures',
      'energy',
    ],
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    shortTitle: 'Business Analyst',
    category: 'Business & Strategy',
    icon: 'Briefcase',
    accent: 'royal',
    tagline: 'Bridge strategy, data, and technology to help organizations grow and operate smarter.',
    description:
      'Business Analysts examine how companies work, identify inefficiencies or opportunities, and translate business goals into clear plans and technical requirements. Acting as the bridge between executives, customers, and software teams, they drive measurable impact on revenue and customer satisfaction.',
    qualifications: [
      "Bachelor's degree in Business Administration, Management, Economics, Finance, or Information Systems",
      'Strong analytical, spreadsheet, and communication abilities',
      'Familiarity with process modeling, SQL basics, and project management workflows',
      'Helpful certifications: ECBA (IIBA) or PMI Professional in Business Analysis foundations',
    ],
    skills: [
      'Requirement Gathering & Documentation',
      'Excel, Spreadsheets & Financial Modeling',
      'SQL & Dashboard Reporting (Power BI, Tableau)',
      'Process Mapping & Workflow Optimization',
      'Stakeholder Interviews & Presentation',
      'Critical Thinking & Structured Problem Solving',
      'Agile / Scrum Project Familiarity',
      'Business Strategy & Market Research',
    ],
    tools: ['Excel / Google Sheets', 'Power BI', 'Tableau', 'SQL', 'Jira', 'Notion'],
    dailyWork: [
      'Interviewing stakeholders to uncover bottlenecks and define project goals',
      'Analyzing sales, customer, and operational metrics to spot trends',
      'Writing clear requirement documents and mapping process workflows',
      'Coordinating with tech teams to ensure solutions deliver real business value',
    ],
    salaryRange: '$62,000 – $118,000 / year',
    growthOutlook: 'High (+11% projected demand)',
    workStyle: 'Hybrid, On-site, or Remote',
    roadmap: [
      {
        stage: 'Phase 1',
        duration: 'Months 1–2',
        title: 'Business & Communication Foundations',
        description:
          'Understand core business functions (finance, marketing, operations) and practice structured problem solving.',
        topics: ['Business Processes', 'SWOT & Root Cause Analysis', 'Professional Writing', 'Active Listening'],
      },
      {
        stage: 'Phase 2',
        duration: 'Months 3–4',
        title: 'Spreadsheets & Data Literacy',
        description:
          'Master formulas, pivot tables, KPIs, and clean charts to analyze business performance quickly and accurately.',
        topics: ['Advanced Excel / Sheets', 'Pivot Tables & Lookups', 'Basic SQL Queries', 'KPI Definition'],
      },
      {
        stage: 'Phase 3',
        duration: 'Months 5–7',
        title: 'BI Dashboards & Process Mapping',
        description:
          'Turn raw operational data into executive dashboards and document clear "as-is" vs. "to-be" business workflows.',
        topics: ['Power BI or Tableau', 'BPMN Flowcharts', 'User Stories', 'Requirement Specs (BRD)'],
      },
      {
        stage: 'Phase 4',
        duration: 'Months 8–10',
        title: 'Agile Workflows & Case Studies',
        description:
          'Simulate real consulting projects: define a business problem, analyze data, propose a roadmap, and present ROI.',
        topics: ['Agile & Scrum Basics', 'Jira & Product Backlogs', 'Stakeholder Management', 'Case Study Presentations'],
      },
      {
        stage: 'Phase 5',
        duration: 'Months 11–12',
        title: 'Portfolio, Certification & Job Search',
        description:
          'Assemble dashboards and process docs into a clean portfolio and prepare for behavioral and case-study interviews.',
        topics: ['IIBA ECBA Prep', 'BA Portfolio Deck', 'Case Interviews', 'Analyst Internships'],
      },
    ],
    recommendedResources: [
      { title: 'Microsoft Power BI Guided Learning', type: 'Free Course' },
      { title: 'IIBA Business Analysis Guide', type: 'Framework' },
      { title: 'SQLBolt Interactive Tutorial', type: 'Free Practice' },
    ],
    keywords: [
      'business',
      'management',
      'strategy',
      'finance',
      'economics',
      'excel',
      'consulting',
      'analysis',
      'stakeholder',
      'operations',
      'product',
      'planning',
      'communication',
    ],
  },
];

export const CAREER_CATEGORIES = [
  'All',
  ...Array.from(new Set(CAREERS.map((career) => career.category))),
];

export const CAREER_MAP = Object.fromEntries(
  CAREERS.map((career) => [career.id, career])
);
