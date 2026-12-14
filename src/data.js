// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Parth Patel',
  first: 'Parth',
  last: 'Patel',
  role: 'Web designer · Frontend & WordPress developer',
  location: 'Padra, Vadodara, Gujarat',
  phone: '+91 83478 14041',
  phoneRaw: '+918347814041',
  email: 'pp4945600@gmail.com',
  summary:
    'I design and build responsive corporate, e-commerce and dynamic websites. I pair WordPress and React.js with practical backend work — databases, CRMs and admin panels — so the sites I ship look sharp and actually run the business behind them.',
  languages: ['English', 'Hindi', 'Gujarati'],
}

export const rotatingWords = [
  'corporate websites',
  'Shopify stores',
  'admin panels',
  'WordPress themes',
  'React interfaces',
  'CRM integrations',
]

export const stats = [
  { value: 21, suffix: '', label: 'Client & academic projects' },
  { value: 19, suffix: '', label: 'Live client websites' },
  { value: 4, suffix: '', label: 'Sites built during internship' },
  { value: 8.23, suffix: '', label: 'Diploma CGPA', decimals: 2 },
]

export const skills = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Angular', 'Tailwind CSS'] },
  { group: 'Backend', items: ['PHP', 'Node.js', 'Express.js', 'Laravel'] },
  { group: 'Databases', items: ['MySQL', 'MongoDB', 'SQL'] },
  { group: 'CMS & Commerce', items: ['WordPress', 'Shopify', 'Custom themes', 'Plugin integration'] },
  { group: 'Programming', items: ['Python', 'Java', 'C', 'C++'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Figma', 'MongoDB Atlas', 'Cursor', 'Google Antigravity'] },
]

export const experience = [
  {
    company: 'Techno Mantra',
    role: 'Web Designer',
    period: 'Feb 2026 — Present',
    current: true,
    points: [
      'Design responsive business websites using WordPress, HTML, CSS, JavaScript and React.js.',
      'Develop and customise WordPress themes and integrate plugins to meet client requirements.',
      'Support dynamic websites with PHP, Node.js, MySQL and MongoDB.',
      'Resolve design and development issues while managing multiple client tasks.',
    ],
  },
  {
    company: 'Sentllmenta AI',
    role: 'Web Developer Intern',
    period: 'Jun — Sep 2024',
    points: [
      'Developed three Shopify e-commerce websites and one business website.',
      'Customised themes and improved responsive layouts, usability and cross-browser compatibility.',
    ],
  },
]

// theme: colours used to draw each project's mini preview
export const featured = [
  {
    name: 'SAFFAIR',
    kind: 'Air purification products',
    desc: 'Product website for an air purification brand, with a dedicated content-management admin panel.',
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js'],
    url: 'https://saffair.in',
    domain: 'saffair.in',
    theme: { bg: '#E8F4FB', ink: '#0B3B5C', accent: '#27A6E5', layout: 'product' },
  },
  {
    name: 'Black Jaguar Global',
    kind: 'Corporate',
    desc: 'Corporate website backed by a Laravel admin management system.',
    stack: ['React.js', 'Tailwind CSS', 'Laravel'],
    url: 'https://blackjaguarglobal.in',
    domain: 'blackjaguarglobal.in',
    theme: { bg: '#111111', ink: '#F2F2F2', accent: '#C9A227', layout: 'corporate' },
  },
  {
    name: 'Amaze Products',
    kind: 'Corporate + CRM',
    desc: 'Corporate website integrated with a CRM for business and customer management.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Laravel'],
    url: 'https://amazeproducts.co.in',
    domain: 'amazeproducts.co.in',
    theme: { bg: '#F3F7EE', ink: '#1F3A12', accent: '#5BA02E', layout: 'crm' },
  },
  {
    name: 'RadKabel',
    kind: 'Wire & cable catalogue',
    desc: 'Wire and cable product catalogue with service pages and contact forms.',
    stack: ['React.js'],
    url: 'https://radkabel.com',
    domain: 'radkabel.com',
    theme: { bg: '#F6F6F6', ink: '#1A1A1A', accent: '#E1251B', layout: 'catalog' },
  },
  {
    name: 'Minesh Tendering',
    kind: 'Tender consultancy',
    desc: 'Tender consultancy website with enquiry forms and WhatsApp integration.',
    stack: ['Corporate website'],
    url: 'https://minesh-bhav.vercel.app',
    domain: 'minesh-bhav.vercel.app',
    status: 'In development',
    theme: { bg: '#EEF1FA', ink: '#14215A', accent: '#3557E0', layout: 'form' },
  },
]

export const clients = [
  { name: 'JCPacific Apparel', domain: 'jcpacificapparel.com', tag: 'Apparel' },
  { name: 'Madhav Polymers', domain: 'madhavpolymers.com', tag: 'Manufacturing' },
  { name: 'Prathima Design Studio', domain: 'prathimadesignstudio.com', tag: 'Design studio' },
  { name: 'Baroda Roses Farm & Nursery', domain: 'barodarosesfarm.com', tag: 'Nursery' },
  { name: 'Heerawati Foods Packaging Machine', domain: 'heerawatifoodspackagingmachine.com', tag: 'Machinery' },
  { name: 'Shree Vasuki Charitable Trust', domain: 'shreevasukicharitabletrust.com', tag: 'Non-profit' },
  { name: 'Lexivate Welfare Foundation', domain: 'lexivatewelfarefoundation.org', tag: 'Non-profit' },
  { name: 'Atmiya Engineering', domain: 'atmiyaengineering.in', tag: 'Engineering' },
  { name: 'Orvon Properties', domain: 'orvonproperties.com', tag: 'Real estate' },
  { name: 'Infinity Power India', domain: 'infinitypower-india.com', tag: 'Power' },
  { name: 'Vivid Digital', domain: 'vividdigitalindia.com', tag: 'Agency' },
  { name: 'G Flexipack', domain: 'gflexipack.com', tag: 'Packaging' },
  { name: 'PRS Transport Line', domain: 'prsroadlines.com', tag: 'Logistics' },
  { name: 'Quaswa Agro Exim', domain: 'quaswaagroexim.com', tag: 'Agro export' },
]

export const academic = [
  { name: 'PlayOff', desc: 'Responsive frontend for an online gaming and tournament platform.', stack: ['Frontend', 'Responsive UI'] },
  { name: 'File XChange', desc: 'Study-material sharing platform with uploads and comments.', stack: ['Angular', 'MySQL'] },
]

export const education = [
  { school: 'ITM (SLS) Baroda University', course: 'B.Tech — Computer Science & Engineering (AI)', period: 'Pursuing', score: null },
  { school: 'Parul University', course: 'Diploma in Information Technology', period: '2025', score: '8.23 CGPA' },
  { school: 'Aditi Science School', course: 'School education', period: '2022', score: '81%' },
]
