// Single source of truth for site content. Every fact here comes from
// the existing i4safemsj.net website or the earlier static rebuild of it.
// Do not add statistics, partners or testimonials that are not verified.

export const site = {
  name: 'I4SAFE',
  longName: 'Initiatives for Safe Migration and Social Justice',
  url: 'https://www.i4safemsj.net',
  tagline: 'Fighting exploitation. Protecting rights. Transforming lives.',
  description:
    'Initiatives for Safe Migration and Social Justice (I4SAFE) is a registered Nigerian non-profit working on safe migration, anti-trafficking, migration governance and social justice.',
  founded: 2022,
  phones: ['+234 803 441 3230', '+234 814 865 4937'],
  whatsapp: 'https://wa.me/2348034413230',
  email: 'contact@i4safemsj.net',
  volunteerEmail: 'volunteers@i4safemsj.net',
  offices: [
    {
      name: 'SouthWest Regional Office',
      lines: ['I4Safe Migration Hub, John Mackay Street', 'opposite Abass Bone Center, Oluode', 'Osogbo, Osun State'],
      map: 'https://www.google.com/maps/search/?api=1&query=John+Mackay+Street+Oluode+Osogbo+Osun+State',
    },
    {
      name: 'Oyo State Office',
      lines: ['2, Oluseyi Lodge, Felele', 'off Lagos–Ibadan Expressway', 'Ibadan, Oyo State'],
      map: 'https://www.google.com/maps/search/?api=1&query=Oluseyi+Lodge+Felele+Ibadan',
    },
  ],
  social: {
    facebook: 'https://facebook.com/p/Initiatives-for-Safe-Migration-and-Social-Justice-100083654882206/',
    linkedin: 'https://www.linkedin.com/in/i4safemigration-and-social-justice-092546245/',
  },
  mission: 'To curb human trafficking, modern-day slavery and social injustice against humanity.',
  vision: 'A just society where individuals and communities achieve their goals and have their rights protected.',
};

export const tel = (p) => 'tel:' + p.replace(/[^+\d]/g, '');

// Verified figures only. Sources noted for whoever edits this next.
export const stats = [
  { value: 2000, suffix: '+', label: 'Women and children supported', note: 'Across our programmes' },
  { value: 25, suffix: '', label: 'Returnees trained and equipped in Osogbo', note: 'Reintegration Project, Oct 2025' },
  { value: 7, suffix: '', label: 'States reached by the Youth Digital Café', note: 'Oyo, Osun, Ogun, Ondo, Ekiti, Kwara, Jigawa' },
  { value: 2022, suffix: '', label: 'Year founded', note: 'Registered non-profit', plain: true },
];

export const focusAreas = [
  {
    slug: 'human-trafficking',
    oldSlug: 'human-trafficking',
    title: 'Human Trafficking',
    icon: 'shield',
    tint: 'mint',
    short: 'We work to identify victims, disrupt trafficking networks and support survivors through recovery.',
    body: [
      'Every year, millions of women, men and children are trafficked worldwide. Some are trafficked for forced labour, organ removal or sexual exploitation, others for criminal activity.',
      'Trafficking involves force, coercion, fraud or deception used to recruit, transport, transfer or receive people against their will, and it touches every state we work in.',
    ],
    actions: ['Community awareness on the signs of trafficking', 'Support for survivors toward recovery and reintegration', 'Referral to the right specialist through a confidential appointment'],
    photo: 'reintegration-a',
  },
  {
    slug: 'irregular-migration',
    title: 'Irregular Migration',
    icon: 'route',
    tint: 'sun',
    short: 'Many Nigerians want to travel but do not know the legal route. We provide the information that closes that gap safely.',
    body: [
      'Many Nigerians want to travel abroad but do not know the legal route to do it. That gap is exactly what smugglers exploit, promising safe passage while skipping the documentation that would actually protect the traveller.',
      'As a result, many fall into the hands of smugglers who promise to facilitate movement without a legal route or valid travel documents. We work to close that risk through information and legal alternatives.',
    ],
    actions: ['Information sessions on legal work and study routes', 'Youth camps on the dangers of irregular migration', 'One-to-one guidance through the I4Safe Migration Hub'],
    photo: 'germany-workshop',
  },
  {
    slug: 'sexual-child-labour-exploitation',
    title: 'Sexual, Child & Labour Exploitation',
    icon: 'hand',
    tint: 'peach',
    short: 'Children are too often forced into harmful work or exploited by adults. We intervene, protect and support recovery.',
    body: [
      'So many children are threatened or forced into work that is mentally, physically, socially or morally harmful, from hazardous mining and factory sites to exploitation by adults for personal or sexual gain.',
      'Some children work in mining sites or factories where they are exposed to hazardous chemicals; others are exploited by adults for personal or sexual gain. We intervene, protect and support recovery.',
    ],
    actions: ['Training teachers to recognise and respond to child sexual abuse material', 'School-based child protection education', 'Trauma-informed referral and support'],
    photo: 'csam-awareness',
  },
  {
    slug: 'forced-displacement',
    title: 'Forced Displacement',
    icon: 'home',
    tint: 'sky',
    short: 'Conflict, climate change and disaster push people from their homes. We support displaced communities toward stability.',
    body: [
      'Conflict, climate change, human rights violations and natural disaster are driving forced displacement across Nigeria.',
      'Riverine communities and areas prone to communal clashes are especially vulnerable. There is an urgent need to build awareness and better safeguards against unforeseen natural and man-made disasters.',
    ],
    actions: ['Climate mobility coordination', 'Skills training for forcibly displaced people through the Digital Café', 'Community awareness on disaster safeguards'],
    photo: 'hub-project',
  },
  {
    slug: 'social-justice-advocacy',
    title: 'Social Justice Advocacy',
    icon: 'scale',
    tint: 'lilac',
    short: 'We push for the policy and systemic reform that protects the vulnerable, including digital, gender and climate justice.',
    body: [
      'We advance social justice and equal opportunity by expanding access to education, promoting economic and employment equity, and protecting the rights of vulnerable and marginalised populations.',
      'I4SAFE also advocates for digital inclusion, gender and racial equality, and environmental and climate justice, the pillars of a fair, inclusive and sustainable society, advanced through campaigns, youth engagement and capacity building.',
    ],
    actions: ['Annual Community Dialogue on social justice', 'Youth-led digital advocacy', 'Policy dialogue with government and civil society'],
    photo: 'community-dialogue',
  },
];

export const pillars = [
  { n: '01', title: 'Promotion', text: 'We advocate for systemic change, policy and legal frameworks that protect the rights and dignity of those affected, working with government bodies, civil society and international stakeholders.' },
  { n: '02', title: 'Awareness', text: 'We equip communities to recognise the signs of trafficking, irregular migration, exploitation and forced displacement through campaigns, education and outreach.' },
  { n: '03', title: 'Provision', text: 'We deliver direct support to survivors and vulnerable communities, from reintegration training to start-up equipment and legal information.' },
];

export const projects = [
  {
    slug: 'i4safe-migration-hub-project',
    title: 'I4Safe Migration Hub Project',
    short: 'Migration Hub',
    category: 'Migration Hub',
    date: '2025-10-29',
    photo: 'hub-project',
    excerpt: 'A one-stop migration hub and think-tank tackling the complexities of migration governance through research, policy analysis and strategic advocacy.',
    body: [
      'I4Safe Migration Hub Project is a one-stop migration hub and think-tank initiative by Initiatives for Safe Migration and Social Justice. The hub is committed to addressing and providing practical solutions to the complexities of migration governance through research, policy analysis and strategic advocacy.',
      'Our goal through this project is to become a centre of excellence for knowledge production and dissemination on safe migration practices, while actively supporting survivors of human trafficking, irregular migration and forced displacement.',
    ],
    facts: [['Type', 'Hub and think-tank'], ['Base', 'Osogbo, Osun State'], ['Focus', 'Research, policy, advocacy']],
    focus: ['irregular-migration', 'human-trafficking'],
    featured: true,
  },
  {
    slug: 'i4safe-migration-hub-reintegration-project',
    title: 'I4Safe Migration Hub: Reintegration Project',
    short: 'Reintegration Project',
    category: 'Reintegration',
    date: '2025-10-29',
    photo: 'reintegration-a',
    photo2: 'reintegration-b',
    excerpt: 'With GIZ Nigeria and the Federal Ministry of Labour and Employment, 25 returnees were trained in business development and digital marketing in Osogbo.',
    body: [
      'One of the cardinal activities of our organisation is building the capacity of survivors of human trafficking and irregular migration to support their sustainable reintegration into society.',
      'In collaboration with GIZ Nigeria and the Federal Ministry of Labour and Employment, the I4Safe Migration Hub trained 25 returnees in business development and digital marketing in Osogbo, Osun State. The training ran from 6 to 17 October 2025.',
      'The intensive programme equipped participants with practical knowledge and hands-on skills to establish and manage small-scale businesses, enhance their digital presence and promote self-reliance.',
      'At the end of the programme, each participant received start-up equipment, including electric sewing machines, hair dryers, make-up kits, power generators and clippers, to support their entrepreneurial journey.',
    ],
    facts: [['Participants', '25 returnees'], ['Dates', '6–17 Oct 2025'], ['With', 'GIZ Nigeria, Fed. Ministry of Labour']],
    focus: ['human-trafficking', 'irregular-migration'],
    featured: true,
  },
  {
    slug: 'i4safe-migration-and-social-justice-inaugurates-its-youth-chapter',
    title: 'I4Safe Migration and Social Justice Inaugurates Its Youth Chapter',
    short: 'Youth Chapter',
    category: 'Youth Chapter',
    date: '2025-10-29',
    photo: 'youth-chapter',
    excerpt: 'A platform to engage, empower and amplify the voices of young people in migration and social justice advocacy.',
    body: [
      'Initiatives for Safe Migration and Social Justice has officially inaugurated its Youth Chapter, a platform established to engage, empower and amplify the voices of young people in migration and social justice advocacy.',
      'The launch underscores I4SAFE’s commitment to inclusive leadership and its dedication to ensuring that young people are actively involved in shaping the strategies and interventions that address human trafficking, irregular migration and the exploitation of women and children.',
      'The Youth Chapter comprises young professionals and advocates from diverse fields who share a passion for social justice, human rights and community development. Members play key roles in awareness campaigns, community outreach, digital advocacy and policy dialogue, serving as youth ambassadors for safe migration and social inclusion.',
    ],
    facts: [['Launched', 'October 2025'], ['Members', 'Young professionals & advocates'], ['Roles', 'Campaigns, outreach, policy']],
    focus: ['social-justice-advocacy'],
  },
  {
    slug: 'i4safe-migration-and-social-justice-annual-community-dialogue',
    title: 'Annual Community Dialogue: Let’s Talk About Social Justice',
    short: 'Community Dialogue',
    category: 'Community Dialogue',
    date: '2025-10-29',
    photo: 'community-dialogue',
    excerpt: 'An annual platform for open conversation on equity, inclusion and human rights within migration and social justice.',
    body: [
      'Theme: Let’s Talk About Social Justice. The I4Safe Migration and Social Justice Annual Community Dialogue is an annual platform that promotes open and meaningful conversations on equity, inclusion and human rights within the broader context of migration and social justice.',
      'The event brings together young people, community leaders, policymakers and civil society actors to share experiences, exchange ideas and promote collective action toward fairer and more inclusive societies, raising awareness, inspiring advocacy and amplifying voices committed to social justice and safe migration.',
    ],
    facts: [['Frequency', 'Annual'], ['Theme', 'Let’s Talk About Social Justice'], ['Audience', 'Youth, leaders, policymakers']],
    focus: ['social-justice-advocacy'],
  },
  {
    slug: 'i4safe-migration-youth-digital-cafe',
    title: 'I4Safe Migration Youth Digital Café',
    short: 'Youth Digital Café',
    category: 'Digital Café',
    date: '2025-10-29',
    photo: 'digital-cafe',
    excerpt: 'Digital skills for 2,000 young people and women in vulnerable communities across seven states, as an alternative to irregular migration.',
    body: [
      'The Youth Digital Café is one of the initiatives of the I4Safe Migration Hub, established to empower 2,000 young people and women living in vulnerable communities across Oyo, Osun, Ogun, Ondo, Ekiti, Kwara and Jigawa states.',
      'Its primary objective is to reduce irregular migration and human trafficking among young people and women, while also empowering individuals who have been forcibly displaced.',
      'Participants receive training in coding and software development, artificial intelligence applications, website design and development, graphic design, and data management and analysis. On completion, participants earn internationally recognised certificates, along with mentorship, internship placements and job opportunities within Nigeria and abroad.',
    ],
    facts: [['Target', '2,000 youth & women'], ['States', 'Oyo, Osun, Ogun, Ondo, Ekiti, Kwara, Jigawa'], ['Skills', 'Coding, AI, design, data']],
    focus: ['irregular-migration', 'forced-displacement'],
    featured: true,
  },
  {
    slug: 'i4safe-migration-youth-camp',
    title: 'I4SAFE Migration Youth Camp',
    short: 'Migration Youth Camp',
    category: 'Youth Camp',
    date: '2024-10-07',
    photo: 'youth-camp',
    excerpt: 'A youth programme tackling irregular migration and trafficking by equipping young Nigerians with knowledge of safe, legal pathways.',
    body: [
      'Migration remains a defining issue in Nigeria and across Africa, with over 1.5 million Nigerians living abroad. While migration can provide opportunities, it often comes with significant risks, particularly when undertaken irregularly.',
      'With young people making up over 60% of Nigeria’s population, the I4SAFE Migration Youth Camp addresses the root causes driving irregular migration, such as unemployment and poverty, while raising awareness of trafficking tactics and the dangers of exploitation.',
      'By fostering leadership skills, participants are empowered to advocate for safe migration in their communities, promote intercultural dialogue and serve as change agents against irregular migration and trafficking in Nigeria and beyond.',
    ],
    facts: [['Audience', 'Young Nigerians'], ['Focus', 'Safe, legal pathways'], ['Outcome', 'Youth change agents']],
    focus: ['irregular-migration', 'human-trafficking'],
  },
  {
    slug: 'information-session-workshop-on-safe-migration-germany',
    title: 'Workshop on Safe Migration: Work and Study Opportunities in Germany',
    short: 'Germany Work & Study Workshop',
    category: 'Workshop',
    date: '2024-08-23',
    photo: 'germany-workshop',
    excerpt: 'Held in Ibadan with the Nigerian-German Centre for Jobs, Migration and Reintegration, giving participants real information on legal routes.',
    body: [
      'We held a successful event in Ibadan on Friday, 23 August 2024, organised in collaboration with the Nigerian-German Centre for Jobs, Migration and Reintegration and the Migrant Resource Centre.',
      'Participants received information about work and study opportunities in Germany, including the requirements and other essential details to help them pursue these opportunities legally. Our Founder and CEO, Oluwaseyi Olawuyi (Prince), spoke about the organisation and the ongoing I4Safe Migration Hub project.',
      'The Director of the Migrant Resource Centre and her team also briefed participants on employment opportunities available within Nigeria, the country’s labour laws, and how to access and benefit from them.',
      'We remain grateful to the team from the Nigerian-German Centre, led by Mr. Ayomikun Olugbode, and Barr. Maureen Ovie of the Migrant Resource Centre, along with every participant, for their support.',
    ],
    facts: [['Date', '23 August 2024'], ['Venue', 'Ibadan, Oyo State'], ['With', 'Nigerian-German Centre, MRC']],
    focus: ['irregular-migration'],
  },
  {
    slug: 'combating-child-sexual-abuse-materials-community-awareness-project',
    title: 'Combating Child Sexual Abuse Materials: Community Awareness Project',
    short: 'CSAM Awareness Project',
    category: 'Child Protection',
    date: '2024-04-28',
    photo: 'csam-awareness',
    excerpt: 'Equipping teachers to recognise, prevent and respond to child sexual abuse material so they can protect pupils in their own schools.',
    body: [
      'The Combating Child Sexual Abuse Materials (CSAM) Community Awareness Project equips teachers with comprehensive knowledge so they can organise training sessions for children in their own schools, teaching pupils how to prevent and report abuse.',
      'Sessions cover the definition of a child under the UN Convention on the Rights of the Child and Nigeria’s Child Rights Act, online and offline offender characteristics, age of consent, grooming tactics, and a trauma-informed, multi-disciplinary response to child victims that avoids re-traumatisation.',
      'Teachers are the primary audience because of their close, ongoing proximity to children, and each participant receives a handbook so the curriculum stays consistent. The immediate goal is awareness among school children; the long-term goal is a safer digital society for children to grow up in.',
    ],
    facts: [['Audience', 'Teachers'], ['Tools', 'Handbook & curriculum'], ['Goal', 'Safer digital society']],
    focus: ['sexual-child-labour-exploitation'],
  },
];

export const board = [
  { name: 'Oluwaseyi Olawuyi (Prince)', role: 'Founder / CEO', photo: 'team-olawuyi' },
  { name: 'Evang. Samson Adejola', role: 'Board Member', photo: 'team-adejola' },
  { name: 'Mrs Adewunmi Taiwo', role: 'Board Member', photo: 'team-taiwo' },
  { name: 'Sis. Lilian Chibiko', role: 'Board Member', photo: 'team-chibiko' },
];
export const advisors = [
  { name: 'Andreea Loredana', role: 'International Advisor', photo: 'adv-loredana' },
  { name: 'Dr. Smita Tiwary', role: 'International Advisor', photo: 'adv-tiwary' },
  { name: 'Abhishek Yadav', role: 'International Advisor', photo: 'adv-yadav' },
  { name: 'Paddy Siyanga', role: 'International Advisor', photo: 'adv-siyanga' },
  { name: 'Joe Bongay', role: 'International Advisor', photo: 'adv-bongay' },
];
export const staff = [
  { name: 'Ayodele Adeleke', role: 'Education and Community Outreach', photo: 'staff-adeleke' },
  { name: 'Adelaja Ayomide', role: 'Communication Director', photo: 'staff-adelaja' },
  { name: 'Obanla Solomon', role: 'Senior Program Manager', photo: 'staff-obanla' },
  { name: 'Damilola Akinlolu', role: 'Policy Development & Research Officer', photo: 'staff-akinlolu' },
  { name: 'David Oluwaseun', role: 'Project Coordinator, Climate Mobility', photo: 'staff-david' },
  { name: 'Mujitaba Lawal Bala', role: 'Coordinator, Northern Region', photo: 'staff-bala' },
];
export const youthExco = [
  { name: 'Olayinka Boluwatife', role: 'President', photo: 'youth-boluwatife' },
  { name: 'Adeleke Blessing', role: 'Youth Exco Member', photo: 'youth-blessing' },
  { name: 'Ogunniyi Esther', role: 'Youth Exco Member', photo: 'youth-esther' },
  { name: 'Dorcas Jamila Freitas', role: 'Youth Exco Member', photo: 'youth-dorcas' },
  { name: 'Ghaniyyah Abdulkareem', role: 'Youth Exco Member', photo: 'youth-ghaniyyah' },
];

// Organisations named as collaborators in published project reports.
export const collaborators = [
  { name: 'GIZ Nigeria', ref: 'Reintegration Project, 2025' },
  { name: 'Federal Ministry of Labour and Employment', ref: 'Reintegration Project, 2025' },
  { name: 'Nigerian-German Centre for Jobs, Migration and Reintegration', ref: 'Germany workshop, 2024' },
  { name: 'Migrant Resource Centre', ref: 'Germany workshop, 2024' },
];

export const gallery = Array.from({ length: 16 }, (_, i) => `gallery-${String(i + 1).padStart(2, '0')}`);

export const faqs = [
  { q: 'What does I4SAFE do?', a: 'Initiatives for Safe Migration and Social Justice is a registered, non-political, not-for-profit organisation in Nigeria. We work to curb human trafficking, irregular migration, smuggling and exploitation through survivor support, community education, policy advocacy and systemic reform.' },
  { q: 'Where are you based?', a: 'Our SouthWest Regional Office is the I4Safe Migration Hub on John Mackay Street, Oluode, Osogbo, Osun State. We also have an office at Oluseyi Lodge, Felele, Ibadan, Oyo State, and a Coordinator for the Northern Region.' },
  { q: 'How do I become a member?', a: 'Fill in the membership form on our Get Involved page or email volunteers@i4safemsj.net. Eligible applicants are invited to a membership orientation before membership is confirmed. Members gain professional development, migration governance training, networking, research and volunteer opportunities.' },
  { q: 'Can young people get involved?', a: 'Yes. The Youth Chapter (Youth4Safe Migration and Social Justice) is our youth wing. Members take part in awareness campaigns, community outreach, digital advocacy and policy dialogue as youth ambassadors for safe migration.' },
  { q: 'I want to travel abroad. Can you help me find a legal route?', a: 'We run information sessions on legal work and study routes and can talk you through your options. Book a confidential appointment, in person in Ibadan or Osogbo or by phone, and a member of our team will follow up.' },
  { q: 'How do I report a case of trafficking or exploitation?', a: 'Use the contact form and choose “Report a case”, or call +234 803 441 3230. If someone is in immediate danger, contact the police or emergency services first.' },
  { q: 'How can my organisation partner with I4SAFE?', a: 'We have worked alongside GIZ Nigeria, the Federal Ministry of Labour and Employment, the Nigerian-German Centre for Jobs, Migration and Reintegration and the Migrant Resource Centre. Send a partnership enquiry through the Get Involved page and our team will respond.' },
];

export const nav = [
  { label: 'Home', href: '/' },
  {
    label: 'About', href: '/about/', children: [
      { label: 'About I4SAFE', href: '/about/', desc: 'Who we are, mission and vision' },
      { label: 'Our Team', href: '/team/', desc: 'Board, advisors and staff' },
      { label: 'Youth Chapter', href: '/youth-chapter/', desc: 'Youth4Safe and its executives' },
    ],
  },
  {
    label: 'Focus Areas', href: '/focus-areas/', children: focusAreas.map((f) => ({ label: f.title, href: `/focus-areas/${f.slug}/`, icon: f.icon })),
  },
  { label: 'Projects', href: '/projects/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Contact', href: '/contact/' },
];

export const fmtDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
