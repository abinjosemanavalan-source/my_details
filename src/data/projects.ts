import ghostchatImg from '../assets/images/ghostchat.webp';
import findMyHeroImg from '../assets/images/findmy-hero.webp';
import spiderConsoleImg from '../assets/images/spider-console.webp';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  featured?: boolean;
  image?: string;
  imageAlt: string;
  artwork?: 'embedded';
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
  highlights?: string[];
  note?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ghostchat',
    title: 'GhostChat',
    category: 'Real-Time Web App',
    description:
      'Private real-time messaging application with PIN-based room access and QR-code invitations for temporary cross-device sharing.',
    tags: ['Python', 'Flask', 'Socket.IO'],
    featured: true,
    image: ghostchatImg,
    imageAlt: 'Screenshot of GhostChat live web application showing private room creation and PIN-based join interface',
    liveUrl: 'https://ghostchat-bfq8.onrender.com',
    liveLabel: 'Live Demo',
    repoUrl: 'https://github.com/abinjosemanavalan-source/ghostchat',
    repoLabel: 'GitHub',
    note: 'Hosted on Render; initial wake-up may take a few seconds.',
  },
  {
    id: 'findmy-hero',
    title: 'Find My Hero',
    category: 'Interactive 3D Web Experience',
    description:
      'Interactive entertainment-focused web project with an adaptive personality experience and floating 3D collectible character card.',
    tags: ['React', 'Three.js', 'React Three Fiber', 'Vite'],
    image: findMyHeroImg,
    imageAlt: 'Screenshot of Find My Hero (MULTIVERSE) interactive web experience',
    liveUrl: 'https://findmy-hero.vercel.app/',
    liveLabel: 'Live Demo',
    repoUrl: 'https://github.com/abinjosemanavalan-source/findmy-hero',
    repoLabel: 'GitHub',
  },
  {
    id: 'spider-console',
    title: 'Spider Console',
    category: 'Browser Game',
    description:
      'Browser-based interactive gaming project built for desktop and mobile play in a retro rooftop-runner console layout.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Canvas'],
    image: spiderConsoleImg,
    imageAlt: 'Screenshot of Spider Console browser-based retro rooftop game',
    liveUrl: 'https://spiderconsole.vercel.app/',
    liveLabel: 'Live Demo',
    repoUrl: 'https://github.com/abinjosemanavalan-source/spider_cosole',
    repoLabel: 'GitHub',
  },
  {
    id: 'embedded-systems',
    title: 'Embedded Systems Projects',
    category: 'Hardware & Firmware',
    description:
      'A growing collection of microcontroller and electronics work covering LCD interfacing, sensor monitoring, ADC measurement, PWM motor control, ultrasonic distance measurement, robot car development, and embedded system diagnostics.',
    tags: ['PIC16F877A', 'STM32', 'Embedded C', 'Proteus'],
    artwork: 'embedded',
    imageAlt: 'Abstract circuit board schematic artwork representing PIC16F877A and STM32 embedded systems projects',
    repoUrl: 'https://github.com/abinjosemanavalan-source',
    repoLabel: 'View GitHub',
    highlights: [
      'LCD interfacing & display systems',
      'Sensor-based monitoring & ADC measurement',
      'PWM motor control & ultrasonic ranging',
      'Robot car development & diagnostics',
    ],
  },
];