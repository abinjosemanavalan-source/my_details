export interface SkillItem {
  name: string;
  iconKey?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  accent: 'blue' | 'violet';
  items: SkillItem[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    accent: 'blue',
    items: [
      { name: 'Python', iconKey: 'python' },
      { name: 'C', iconKey: 'c' },
      { name: 'Embedded C' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'SQL', iconKey: 'database' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    accent: 'violet',
    items: [
      { name: 'Machine Learning' },
      { name: 'Scikit-learn', iconKey: 'scikitlearn' },
      { name: 'NumPy', iconKey: 'numpy' },
      { name: 'Pandas', iconKey: 'pandas' },
      { name: 'OpenCV', iconKey: 'opencv' },
      { name: 'Computer Vision' },
      { name: 'YOLO' },
    ],
  },
  {
    id: 'embedded',
    title: 'Embedded Systems',
    accent: 'blue',
    items: [
      { name: 'PIC16F877A' },
      { name: 'STM32F103C8T6' },
      { name: 'STM32F722ZET6' },
      { name: 'STM32F407VGT6' },
      { name: 'ADC & PWM' },
      { name: 'I2C Communication' },
      { name: 'MPLAB X' },
      { name: 'STM32CubeIDE' },
      { name: 'Proteus' },
    ],
  },
  {
    id: 'robotics',
    title: 'Robotics',
    badge: 'Ongoing learning',
    accent: 'violet',
    items: [
      { name: 'ROS 2', iconKey: 'ros2' },
      { name: 'Nodes and Topics' },
      { name: 'Publishers and Subscribers' },
      { name: 'Robot Communication' },
      { name: 'Robot Simulation' },
      { name: 'Autonomous Robotics Fundamentals' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    accent: 'blue',
    items: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'Flask', iconKey: 'flask' },
      { name: 'REST APIs' },
      { name: 'MySQL', iconKey: 'mysql' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    accent: 'violet',
    items: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Ubuntu', iconKey: 'ubuntu' },
      { name: 'Jupyter Notebook', iconKey: 'jupyter' },
    ],
  },
];