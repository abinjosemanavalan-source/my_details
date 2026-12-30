export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface PillarCard {
  id: string;
  title: string;
  caption: string;
  accent: 'blue' | 'violet';
  status?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'journey', label: 'Robotics Journey', href: '#journey' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROFILE = {
  name: 'ABIN JOSE',
  fullName: 'Abin Jose',
  monogram: 'AJ',
  title: 'Aspiring Robotics Engineer',
  location: 'Kerala, India',
  tagline: 'Building intelligent systems. Exploring possibilities. Engineering the future.',
  status: 'Exploring the future of robotics.',
  focusStrip: ['Artificial Intelligence', 'Machine Learning', 'Embedded Systems', 'Robotics'],
  philosophy:
    "I don't believe engineering is only about knowing technologies. It's about understanding problems, experimenting with solutions, and having the patience to improve. Every circuit I build, every program I write, and every experiment I conduct brings me one step closer to my goal.",
  philosophyClosing: "I'm not just learning technology. I'm learning how to engineer the future.",
  footerLine: 'Designed with curiosity. Built with purpose.',
  copyright: '© 2026 Abin Jose. All rights reserved.',
  aboutParagraphs: [
    "I'm Abin Jose, an aspiring Robotics Engineer from Kerala, India, passionate about Artificial Intelligence, Machine Learning, Embedded Systems, and autonomous technologies.",
    "With a background in Computer Applications and practical experience in software development and machine learning, I'm continuously exploring the relationship between software, electronics, and intelligent machines.",
    'I enjoy experimenting with hardware, programming microcontrollers, developing applications, and transforming ideas into practical projects.',
    'My ambition is to become a Robotics Engineer and contribute to building intelligent and autonomous systems.',
  ],
  pillars: [
    {
      id: 'ai-ml',
      title: 'AI & Machine Learning',
      caption: 'Applied ML, Python, computer vision & object detection',
      accent: 'blue',
    },
    {
      id: 'embedded',
      title: 'Embedded Systems',
      caption: 'PIC16F877A, STM32, ADC/PWM & hardware interfacing',
      accent: 'violet',
    },
    {
      id: 'robotics',
      title: 'Robotics & ROS 2',
      caption: 'Nodes, topics, simulation & velocity commands',
      accent: 'blue',
      status: 'Ongoing learning',
    },
    {
      id: 'software',
      title: 'Software Development',
      caption: 'Flask, REST APIs, real-time web apps & SQL',
      accent: 'violet',
    },
  ] satisfies PillarCard[],
  contact: {
    email: 'abinjosemanavalan@gmail.com',
    phone: '+91 8590717248',
    phoneHref: 'tel:+918590717248',
    github: 'https://github.com/abinjosemanavalan-source',
    linkedin: 'https://www.linkedin.com/in/abin-jose-4456a333a/',
    certificatesDrive:
      'https://drive.google.com/drive/folders/1a7_W-L-dDBBMfQk-6lJgH8aInUqQtlx3?usp=sharing',
    projectCollectionDrive:
      'https://drive.google.com/drive/folders/1cXW3-dTfgPggybc93m_Qn1BHxgeEXLu-?usp=drive_link',
  },
} as const;