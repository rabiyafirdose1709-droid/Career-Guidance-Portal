/**
 * Career Guidance Portal - Assessment Questionnaire
 *
 * Questions are intentionally grouped into three core pillars requested for
 * college students: Interests, Favourite Subjects, and Skills & Work Style.
 *
 * Each option assigns transparent weights (1–3) to matching careers, which
 * powers our rule-based recommendation engine (no paid APIs required).
 */

export const ASSESSMENT_QUESTIONS = [
  // ---- SECTION 1: INTERESTS ----
  {
    id: 'q1',
    section: 'Interests',
    prompt: 'Which activity sounds most exciting to spend a whole weekend working on?',
    helper: 'Choose the option that genuinely sparks your curiosity.',
    options: [
      {
        id: 'q1_a',
        label: 'Building a web app, mobile app, or interactive game from scratch',
        weights: { 'software-developer': 3, engineer: 1 },
      },
      {
        id: 'q1_b',
        label: 'Exploring a huge dataset to uncover hidden trends and make predictions',
        weights: { 'data-scientist': 3, 'business-analyst': 2 },
      },
      {
        id: 'q1_c',
        label: 'Testing systems for weaknesses and learning how hackers get stopped',
        weights: { 'cybersecurity-analyst': 3, 'software-developer': 1 },
      },
      {
        id: 'q1_d',
        label: 'Designing a brand logo, poster series, or sleek digital interface',
        weights: { 'graphic-designer': 3 },
      },
      {
        id: 'q1_e',
        label: 'Building a gadget, robot, or mechanical prototype with real hardware',
        weights: { engineer: 3, 'software-developer': 1 },
      },
      {
        id: 'q1_f',
        label: 'Creating a business plan or strategy to help a startup grow faster',
        weights: { 'business-analyst': 3, 'data-scientist': 1 },
      },
    ],
  },
  {
    id: 'q2',
    section: 'Interests',
    prompt: 'When you read tech or industry news, which headline do you click first?',
    helper: 'Pick the topic you naturally gravitate toward.',
    options: [
      {
        id: 'q2_a',
        label: '“New AI breakthroughs predict diseases and weather with 95% accuracy”',
        weights: { 'data-scientist': 3, 'software-developer': 1 },
      },
      {
        id: 'q2_b',
        label: '“How developers built a blazing-fast app used by 10 million students”',
        weights: { 'software-developer': 3, 'graphic-designer': 1 },
      },
      {
        id: 'q2_c',
        label: '“Security team uncovers and patches a major global cyberattack”',
        weights: { 'cybersecurity-analyst': 3 },
      },
      {
        id: 'q2_d',
        label: '“Inside the award-winning redesign of a beloved global brand”',
        weights: { 'graphic-designer': 3, 'business-analyst': 1 },
      },
      {
        id: 'q2_e',
        label: '“Next-gen electric vehicle battery and renewable grid breakthroughs”',
        weights: { engineer: 3 },
      },
      {
        id: 'q2_f',
        label: '“How a clever market strategy turned a small company into a leader”',
        weights: { 'business-analyst': 3 },
      },
    ],
  },
  {
    id: 'q3',
    section: 'Interests',
    prompt: 'Which kind of impact would make you feel proudest at work?',
    helper: 'Think about the end result you want to see in the world.',
    options: [
      {
        id: 'q3_a',
        label: 'Launching reliable software tools people rely on every single day',
        weights: { 'software-developer': 3, 'graphic-designer': 1 },
      },
      {
        id: 'q3_b',
        label: 'Helping leaders make smarter, evidence-based decisions using data',
        weights: { 'data-scientist': 3, 'business-analyst': 2 },
      },
      {
        id: 'q3_c',
        label: 'Keeping people’s private information and critical systems safe',
        weights: { 'cybersecurity-analyst': 3 },
      },
      {
        id: 'q3_d',
        label: 'Creating memorable visuals that spark emotion and tell clear stories',
        weights: { 'graphic-designer': 3 },
      },
      {
        id: 'q3_e',
        label: 'Designing physical structures, machines, or clean technology that lasts',
        weights: { engineer: 3 },
      },
      {
        id: 'q3_f',
        label: 'Organizing teams, budgets, and workflows so projects succeed smoothly',
        weights: { 'business-analyst': 3 },
      },
    ],
  },

  // ---- SECTION 2: FAVOURITE SUBJECTS ----
  {
    id: 'q4',
    section: 'Favourite Subjects',
    prompt: 'Which college subject do you enjoy the most (or expect to enjoy)?',
    helper: 'Select the subject that feels most rewarding to study.',
    options: [
      {
        id: 'q4_a',
        label: 'Programming, Web Development, or Software Engineering',
        weights: { 'software-developer': 3, 'cybersecurity-analyst': 1 },
      },
      {
        id: 'q4_b',
        label: 'Statistics, Probability, or Data Science',
        weights: { 'data-scientist': 3, 'business-analyst': 2 },
      },
      {
        id: 'q4_c',
        label: 'Computer Networks, Operating Systems, or Cryptography',
        weights: { 'cybersecurity-analyst': 3, 'software-developer': 1 },
      },
      {
        id: 'q4_d',
        label: 'Art, Visual Communication, Design, or Media Studies',
        weights: { 'graphic-designer': 3 },
      },
      {
        id: 'q4_e',
        label: 'Physics, Mechanics, Electronics, or Calculus',
        weights: { engineer: 3, 'data-scientist': 1 },
      },
      {
        id: 'q4_f',
        label: 'Economics, Management, Finance, or Business Studies',
        weights: { 'business-analyst': 3, 'data-scientist': 1 },
      },
    ],
  },
  {
    id: 'q5',
    section: 'Favourite Subjects',
    prompt: 'What type of assignment usually earns your best grade and energy?',
    helper: 'Think about assignments where time flies by.',
    options: [
      {
        id: 'q5_a',
        label: 'Coding a working prototype and squashing tricky bugs',
        weights: { 'software-developer': 3, 'cybersecurity-analyst': 1 },
      },
      {
        id: 'q5_b',
        label: 'Running experiments, crunching numbers, and plotting charts',
        weights: { 'data-scientist': 3, 'business-analyst': 1 },
      },
      {
        id: 'q5_c',
        label: 'Investigating clues, checking system logs, or solving CTF puzzles',
        weights: { 'cybersecurity-analyst': 3 },
      },
      {
        id: 'q5_d',
        label: 'Creating a polished presentation deck, poster, or visual portfolio',
        weights: { 'graphic-designer': 3, 'business-analyst': 1 },
      },
      {
        id: 'q5_e',
        label: 'Hands-on lab experiments, circuit diagrams, or CAD blueprints',
        weights: { engineer: 3 },
      },
      {
        id: 'q5_f',
        label: 'Case study analysis comparing competitors and pitching recommendations',
        weights: { 'business-analyst': 3 },
      },
    ],
  },
  {
    id: 'q6',
    section: 'Favourite Subjects',
    prompt: 'Which elective workshop would you sign up for first on campus?',
    helper: 'Pick just one free workshop for this semester.',
    options: [
      {
        id: 'q6_a',
        label: 'Full-Stack React & API Bootcamp',
        weights: { 'software-developer': 3 },
      },
      {
        id: 'q6_b',
        label: 'Machine Learning & Python Visualization Lab',
        weights: { 'data-scientist': 3, 'software-developer': 1 },
      },
      {
        id: 'q6_c',
        label: 'Ethical Hacking & Network Defense Workshop',
        weights: { 'cybersecurity-analyst': 3 },
      },
      {
        id: 'q6_d',
        label: 'Brand Identity, Typography & Figma Masterclass',
        weights: { 'graphic-designer': 3 },
      },
      {
        id: 'q6_e',
        label: '3D CAD Modeling, Robotics & Arduino Lab',
        weights: { engineer: 3 },
      },
      {
        id: 'q6_f',
        label: 'Product Strategy, Excel & Power BI Analytics',
        weights: { 'business-analyst': 3, 'data-scientist': 1 },
      },
    ],
  },

  // ---- SECTION 3: SKILLS & WORK STYLE ----
  {
    id: 'q7',
    section: 'Skills',
    prompt: 'Which strength do classmates or friends most often praise you for?',
    helper: 'Choose the skill that feels most natural to you.',
    options: [
      {
        id: 'q7_a',
        label: 'Logical thinking and breaking complex problems into clean steps',
        weights: { 'software-developer': 3, 'data-scientist': 1, engineer: 1 },
      },
      {
        id: 'q7_b',
        label: 'Spotting patterns in numbers and questioning assumptions with facts',
        weights: { 'data-scientist': 3, 'business-analyst': 2 },
      },
      {
        id: 'q7_c',
        label: 'Staying alert, noticing tiny details, and thinking like a detective',
        weights: { 'cybersecurity-analyst': 3, engineer: 1 },
      },
      {
        id: 'q7_d',
        label: 'Creativity, visual taste, and knowing how to make ideas look great',
        weights: { 'graphic-designer': 3 },
      },
      {
        id: 'q7_e',
        label: 'Practical hands-on fixing, spatial reasoning, and building things',
        weights: { engineer: 3 },
      },
      {
        id: 'q7_f',
        label: 'Clear communication, teamwork, and organizing people around a goal',
        weights: { 'business-analyst': 3, 'graphic-designer': 1 },
      },
    ],
  },
  {
    id: 'q8',
    section: 'Skills',
    prompt: 'How do you feel about working heavily with math and statistics?',
    helper: 'Be honest—there is no right or wrong answer!',
    options: [
      {
        id: 'q8_a',
        label: 'I love math, probability, and finding statistical insights',
        weights: { 'data-scientist': 3, engineer: 2 },
      },
      {
        id: 'q8_b',
        label: 'I enjoy practical applied math, physics formulas, and measurements',
        weights: { engineer: 3, 'data-scientist': 1 },
      },
      {
        id: 'q8_c',
        label: 'I prefer logical puzzles and algorithms over heavy calculus',
        weights: { 'software-developer': 3, 'cybersecurity-analyst': 2 },
      },
      {
        id: 'q8_d',
        label: 'I like spreadsheets, KPIs, and financial numbers in business contexts',
        weights: { 'business-analyst': 3, 'data-scientist': 1 },
      },
      {
        id: 'q8_e',
        label: 'I prefer visual creativity and storytelling over math-heavy work',
        weights: { 'graphic-designer': 3 },
      },
    ],
  },
  {
    id: 'q9',
    section: 'Skills',
    prompt: 'Which toolset would you be happiest using every single workday?',
    helper: 'Imagine opening your laptop or stepping into a lab at 9 AM.',
    options: [
      {
        id: 'q9_a',
        label: 'VS Code, GitHub, terminal, and modern web frameworks',
        weights: { 'software-developer': 3, 'cybersecurity-analyst': 1 },
      },
      {
        id: 'q9_b',
        label: 'Jupyter Notebooks, Python, SQL, and visualization dashboards',
        weights: { 'data-scientist': 3, 'business-analyst': 1 },
      },
      {
        id: 'q9_c',
        label: 'Linux CLI, Wireshark, SIEM alert monitors, and security scanners',
        weights: { 'cybersecurity-analyst': 3 },
      },
      {
        id: 'q9_d',
        label: 'Figma, Adobe Illustrator, Photoshop, and mood boards',
        weights: { 'graphic-designer': 3 },
      },
      {
        id: 'q9_e',
        label: 'SolidWorks, AutoCAD, MATLAB, and physical testing equipment',
        weights: { engineer: 3 },
      },
      {
        id: 'q9_f',
        label: 'Excel, Power BI, Jira, Notion, and stakeholder slide decks',
        weights: { 'business-analyst': 3 },
      },
    ],
  },
  {
    id: 'q10',
    section: 'Skills',
    prompt: 'When a group project hits an unexpected problem, what role do you step into?',
    helper: 'Think about how you naturally help your team.',
    options: [
      {
        id: 'q10_a',
        label: 'Jump into the code or technical core to fix what broke',
        weights: { 'software-developer': 3, 'data-scientist': 1 },
      },
      {
        id: 'q10_b',
        label: 'Review the numbers and evidence to find the root cause',
        weights: { 'data-scientist': 2, 'business-analyst': 2 },
      },
      {
        id: 'q10_c',
        label: 'Check for risks, edge cases, and vulnerabilities before launch',
        weights: { 'cybersecurity-analyst': 3, engineer: 1 },
      },
      {
        id: 'q10_d',
        label: 'Redesign the flow or visuals so the final result feels effortless',
        weights: { 'graphic-designer': 3 },
      },
      {
        id: 'q10_e',
        label: 'Re-engineer the prototype, setup, or hardware layout to make it sturdy',
        weights: { engineer: 3 },
      },
      {
        id: 'q10_f',
        label: 'Align everyone, adjust the timeline, and communicate the new plan',
        weights: { 'business-analyst': 3 },
      },
    ],
  },
  {
    id: 'q11',
    section: 'Work Style',
    prompt: 'What kind of day-to-day work environment energizes you most?',
    helper: 'Choose the balance that feels right for your personality.',
    options: [
      {
        id: 'q11_a',
        label: 'Deep-focus building blocks of coding mixed with agile team check-ins',
        weights: { 'software-developer': 3, 'data-scientist': 1 },
      },
      {
        id: 'q11_b',
        label: 'Independent research, experimentation, and presenting findings',
        weights: { 'data-scientist': 3, engineer: 1 },
      },
      {
        id: 'q11_c',
        label: 'Fast-moving monitoring, risk investigation, and calm crisis defense',
        weights: { 'cybersecurity-analyst': 3 },
      },
      {
        id: 'q11_d',
        label: 'Creative studio or flexible remote flow with frequent design critiques',
        weights: { 'graphic-designer': 3 },
      },
      {
        id: 'q11_e',
        label: 'A mix of desk simulation work and hands-on lab or field visits',
        weights: { engineer: 3 },
      },
      {
        id: 'q11_f',
        label: 'Frequent meetings, strategy workshops, and cross-team collaboration',
        weights: { 'business-analyst': 3 },
      },
    ],
  },
  {
    id: 'q12',
    section: 'Work Style',
    prompt: 'Which side project would you proudly show off in a job interview?',
    helper: 'Last question—pick your dream portfolio piece!',
    options: [
      {
        id: 'q12_a',
        label: 'A live full-stack web app built with React and a cloud database',
        weights: { 'software-developer': 3 },
      },
      {
        id: 'q12_b',
        label: 'An interactive prediction model analyzing real-world climate or sports data',
        weights: { 'data-scientist': 3, 'business-analyst': 1 },
      },
      {
        id: 'q12_c',
        label: 'A documented home lab report defending a simulated network attack',
        weights: { 'cybersecurity-analyst': 3 },
      },
      {
        id: 'q12_d',
        label: 'A complete brand identity kit, logo system, and UI prototype in Figma',
        weights: { 'graphic-designer': 3 },
      },
      {
        id: 'q12_e',
        label: 'A working CAD-designed robotic arm, drone, or solar-powered prototype',
        weights: { engineer: 3 },
      },
      {
        id: 'q12_f',
        label: 'A business strategy case study with Power BI dashboards and ROI plan',
        weights: { 'business-analyst': 3 },
      },
    ],
  },
];

export const ASSESSMENT_SECTIONS = Array.from(
  new Set(ASSESSMENT_QUESTIONS.map((q) => q.section))
);
