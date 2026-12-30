export interface JourneyMilestone {
  id: string;
  step: string;
  title: string;
  phase: 'explored' | 'learning' | 'future';
  phaseLabel: string;
  summary: string;
  topics: string[];
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'microcontrollers',
    step: '01',
    title: 'Microcontroller Fundamentals',
    phase: 'explored',
    phaseLabel: 'Hands-on foundation',
    summary:
      'PIC16F877A programming, digital I/O, LCD, ADC, PWM and sensor interfacing.',
    topics: ['PIC16F877A', 'Digital I/O', 'LCD', 'ADC', 'PWM', 'Sensors'],
  },
  {
    id: 'stm32',
    step: '02',
    title: 'STM32 Development',
    phase: 'explored',
    phaseLabel: 'Active exploration',
    summary:
      'Exploring microcontrollers, peripherals, hardware interfacing and firmware.',
    topics: ['STM32F103', 'STM32F407', 'STM32F722', 'Peripherals', 'Firmware'],
  },
  {
    id: 'practical-robotics',
    step: '03',
    title: 'Practical Robotics',
    phase: 'explored',
    phaseLabel: 'Hardware experiments',
    summary:
      'Motors, motor drivers, ultrasonic sensors and obstacle-avoiding robot car experiments.',
    topics: ['DC Motors', 'Motor Drivers', 'Ultrasonic', 'Robot Car'],
  },
  {
    id: 'ros2',
    step: '04',
    title: 'ROS 2 Exploration',
    phase: 'learning',
    phaseLabel: 'Currently learning',
    summary:
      'Nodes, topics, messages, publishers, subscribers, ROS 2 CLI and robot velocity commands.',
    topics: ['Nodes & Topics', 'Pub / Sub', 'ROS 2 CLI', 'Velocity Cmds'],
  },
  {
    id: 'future-goals',
    step: '05',
    title: 'Future Goals',
    phase: 'future',
    phaseLabel: 'Ahead on the path',
    summary:
      'Autonomous robots, computer vision, intelligent control, robot simulation and advanced ROS 2 development.',
    topics: ['Autonomy', 'Computer Vision', 'Control', 'Simulation', 'ROS 2'],
  },
];