
export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Project Nebula',
    description: 'A generative art platform using AI to create stunning space visuals.',
    technologies: ['React', 'Three.js', 'GSAP', 'AI'],
    imageUrl: 'https://picsum.photos/seed/nebula/800/600',
  },
  {
    id: 2,
    title: 'QuantumLeap Finance',
    description: 'Predictive analytics dashboard for financial markets.',
    technologies: ['Next.js', 'D3.js', 'Python', 'Machine Learning'],
    imageUrl: 'https://picsum.photos/seed/quantum/800/600',
  },
  {
    id: 3,
    title: 'EchoSphere VR',
    description: 'An immersive virtual reality experience for collaborative design.',
    technologies: ['Unity', 'C#', 'VR', 'WebSockets'],
    imageUrl: 'https://picsum.photos/seed/echo/800/600',
  },
   {
    id: 4,
    title: 'CyberGuard Security',
    description: 'AI-driven threat detection system for enterprise networks.',
    technologies: ['Go', 'Kubernetes', 'AI', 'Cybersecurity'],
    imageUrl: 'https://picsum.photos/seed/cyber/800/600',
  },
  {
    id: 5,
    title: 'BioSynth Genetics',
    description: 'A platform for visualizing and analyzing genomic data.',
    technologies: ['React', 'D3.js', 'Bioinformatics'],
    imageUrl: 'https://picsum.photos/seed/bio/800/600',
  },
  {
    id: 6,
    title: 'Helios Energy Grid',
    description: 'Smart grid optimization using reinforcement learning.',
    technologies: ['Python', 'TensorFlow', 'IoT'],
    imageUrl: 'https://picsum.photos/seed/helios/800/600',
  },
];

export const labExperiments = [
    {
        id: 1,
        title: 'Neural Style Transfer 2.0',
        description: 'Exploring advanced style transfer techniques for real-time video processing. Our goal is to achieve high-fidelity artistic rendering with minimal latency.',
        status: 'Ongoing'
    },
    {
        id: 2,
        title: 'Autonomous Swarm Robotics',
        description: 'Developing decentralized AI algorithms for coordinating swarms of drones for environmental monitoring tasks.',
        status: 'Active'
    },
    {
        id: 3,
        title: 'Emotion-Aware Chatbots',
        description: 'Researching and implementing models that can detect and respond to user emotions, aiming for more empathetic and natural conversations.',
        status: 'Completed'
    }
];
