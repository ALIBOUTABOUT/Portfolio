import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'prodnet',
    title: 'ProdNet',
    description: 'A digital platform that connects farmers, agricultural experts, investors, and sellers in one ecosystem. Live demo: prodnet.vercel.app',
    overview: 'ProdNet aims to empower farmers who lack technical or developmental resources by giving them access to expert guidance, investment opportunities, and market connections. The platform creates a structured environment where investors can discover viable agricultural projects, while experts contribute knowledge to improve productivity and sustainability.',
    problem: 'Farmers often lack access to technical resources, expert guidance, and investment opportunities. They struggle to connect with the right investors and market opportunities, limiting their ability to scale and improve productivity.',
    solution: 'ProdNet focuses on collaboration, scalability, and bridging the gap between ideas, funding, and execution in the agricultural sector. It creates a comprehensive ecosystem where all stakeholders can interact, collaborate, and grow together.',
    technologies: [
      { name: 'Flutter', category: 'mobile' },
      { name: 'Dart', category: 'mobile' },
      { name: 'FastAPI', category: 'backend' },
      { name: 'Python', category: 'backend' },
      { name: 'Firebase', category: 'cloud' },
      { name: 'PostgreSQL', category: 'database' }
    ],
    features: [
      'Connect farmers with agricultural experts',
      'Investment opportunity marketplace',
      'Expert guidance and consultation system',
      'Market connection for sellers and buyers',
      'Project discovery for investors',
      'Knowledge sharing platform',
      'Collaboration tools for stakeholders',
      'Scalable infrastructure for growth'
    ],
    screenshots: [
      { id: 'prod1', url: '/assests/prodnet/6032898522564201377.jpg', alt: 'ProdNet Dashboard', caption: 'Main platform dashboard' },
      { id: 'prod2', url: '/assests/prodnet/6032898522564201380.jpg', alt: 'Mobile Interface', caption: 'Mobile farmer interface' }
    ],
    demoUrl: 'https://prodnet.vercel.app',
    githubUrl: 'https://github.com/ALIBOUTABOUT/prodnet-app-v1',
    category: 'mobile',
    featured: true
  },
  {
    id: 'univoice',
    title: 'UniVoice',
    description: 'A university complaints and communication platform designed to give students an official voice within their institution. Portfolio: univoice-azure.vercel.app',
    overview: 'Students can submit complaints of different categories through a structured workflow, ensuring their issues are tracked and handled transparently. From the administration side, staff can review, process, and resolve complaints, as well as publish official announcements and informational posts for students.',
    problem: 'Universities lack a centralized, official platform for student–university communication, leading to unresolved issues, poor transparency, and decreased trust between students and administration.',
    solution: 'UniVoice solves the problem by providing a structured, transparent system where students can officially submit complaints, track their progress, and receive timely updates. Administration staff can efficiently manage, resolve, and communicate with students, improving trust and efficiency.',
    technologies: [
      { name: 'Flutter', category: 'mobile' },
      { name: 'Dart', category: 'mobile' },
      { name: 'Firebase', category: 'cloud' },
      { name: 'Firestore', category: 'database' }
    ],
    features: [
      'Structured complaint submission workflow',
      'Category-based complaint organization',
      'Transparent tracking and status updates',
      'Administration review and resolution tools',
      'Official announcements and posts',
      'Student notification system',
      'Multi-role access control',
      'Analytics for common issues',
      'Feedback and rating system',
      'Real-time communication'
    ],
    screenshots: [
      { id: 'uni1', url: '/assests/univoice/6032898522564201376.jpg', alt: 'UniVoice Dashboard', caption: 'Student complaint form' },
      { id: 'uni2', url: '/assests/univoice/6032898522564201378.jpg', alt: 'Student Dashboard', caption: 'Track complaint status' }
    ],
    demoUrl: 'https://univoice-azure.vercel.app',
    githubUrl: 'https://github.com/ALIBOUTABOUT/UniVoice',
    category: 'mobile',
    featured: true
  },
  {
    id: 'pet-tracker',
    title: 'Pet Tracker',
    description: 'A mobile application that helps users manage and track their pets\' daily needs.',
    overview: 'The app includes task scheduling for feeding, care, activities, and important events, combined with a notification and reminder system. It also integrates an AI assistant that helps users better understand their pets\' behavior, needs, and health-related questions.',
    problem: 'Pet owners struggle to keep track of their pets\' daily routines, medical schedules, and care requirements. Inconsistent care and forgotten tasks can impact pet health and wellbeing.',
    solution: 'Pet Tracker focuses on organization, consistency, and improving the quality of pet care through smart assistance. The integrated AI helps users make informed decisions about their pets\' health and behavior.',
    technologies: [
      { name: 'Flutter', category: 'mobile' },
      { name: 'Dart', category: 'mobile' },
      { name: 'Firebase', category: 'cloud' },
      { name: 'AI/ML APIs', category: 'tools' }
    ],
    features: [
      'Task scheduling for feeding and care',
      'Activity and event tracking',
      'Smart notification and reminder system',
      'AI assistant for pet behavior insights',
      'Health-related question answering',
      'Pet profile management',
      'Medical history tracking',
      'Medication reminders'
    ],
    screenshots: [
      { id: 'pet1', url: '/assests/pet-tracker/6032898522564201382.jpg', alt: 'Pet Tracker Home', caption: 'Main pet dashboard' },
      { id: 'pet2', url: '/assests/pet-tracker/6032898522564201383.jpg', alt: 'Schedule View', caption: 'Task and schedule management' }
    ],
    demoUrl: '',
    githubUrl: 'https://github.com/ALIBOUTABOUT/Pet-Tracker',
    category: 'mobile',
    featured: true
  },
  {
    id: 'blood-donation',
    title: 'Blood Donation App',
    description: 'A blood donation platform that connects donors and recipients in an efficient and location-aware system.',
    overview: 'Users can either offer blood donations or request blood based on urgency and blood type, with location-based matching to speed up the process. The application supports three languages (Arabic, French, English) to ensure accessibility for a wider audience.',
    problem: 'Blood donation coordination is often slow and inefficient, with no centralized system to match donors with recipients quickly. Critical situations require fast response times that traditional methods cannot provide.',
    solution: 'The main goal is to simplify blood donation coordination and reduce delays in critical situations through location-based matching, real-time availability, and multi-language support for broader accessibility.',
    technologies: [
      { name: 'Flutter', category: 'mobile' },
      { name: 'Dart', category: 'mobile' },
      { name: 'Firebase', category: 'cloud' },
      { name: 'Google Maps API', category: 'tools' },
      { name: 'Geolocation', category: 'tools' }
    ],
    features: [
      'Offer and request blood donations',
      'Location-based donor matching',
      'Blood type filtering and search',
      'Urgency level indicators',
      'Real-time notifications',
      'Multi-language support (Arabic, French, English)',
      'Donor history tracking',
      'Emergency request prioritization'
    ],
    screenshots: [
      { id: 'blood1', url: '/assests/blood-donation/6032898522564201379.jpg', alt: 'Blood Donation Home', caption: 'Main dashboard' },
      { id: 'blood2', url: '/assests/blood-donation/6032898522564201381.jpg', alt: 'Location Map', caption: 'Nearby donors map view' }
    ],
    demoUrl: '',
    githubUrl: 'https://github.com/ALIBOUTABOUT/blood_donation_app',
    category: 'mobile',
    featured: true
  },
  {
    id: 'circularflow',
    title: 'CircularFlow',
    description: 'A web-based platform focused on circular economy and industrial sustainability.',
    overview: 'CircularFlow allows factories to sell or exchange their industrial waste with other factories that can reuse it as raw material. It also enables collaboration between manufacturers to reduce waste, lower costs, and promote sustainable production practices.',
    problem: 'Industrial waste represents both an environmental challenge and a missed economic opportunity. Factories lack a platform to connect and exchange waste materials that could be valuable resources for other manufacturers.',
    solution: 'The project highlights how digital platforms can support industrial cooperation and environmental responsibility by creating a marketplace for industrial waste exchange, reducing environmental impact while creating economic value.',
    technologies: [
      { name: 'React', category: 'frontend' },
      { name: 'JavaScript', category: 'frontend' },
      { name: 'CSS3', category: 'frontend' },
      { name: 'Node.js', category: 'backend' },
      { name: 'Express', category: 'backend' }
    ],
    features: [
      'Industrial waste marketplace',
      'Material exchange between factories',
      'Waste material listings',
      'Collaboration tools for manufacturers',
      'Cost reduction through waste reuse',
      'Sustainability tracking',
      'Factory profiles and verification',
      'Material categorization system'
    ],
    screenshots: [
      { id: 'circ1', url: '/assests/circularflow/Capture d\'écran 2026-01-25 195351.png', alt: 'CircularFlow Home', caption: 'Platform homepage' },
      { id: 'circ2', url: '/assests/circularflow/Capture d\'écran 2026-01-25 195403.png', alt: 'Marketplace', caption: 'Waste material marketplace' },
      { id: 'circ3', url: '/assests/circularflow/Capture d\'écran 2026-01-25 195419.png', alt: 'Collaboration', caption: 'Factory collaboration tools' }
    ],
    demoUrl: '',
    githubUrl: 'https://github.com/ALIBOUTABOUT/CircularFlow',
    category: 'web',
    featured: false
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    description: 'A simple student management system developed using PHP and XAMPP.',
    overview: 'The system allows administrators to register students and teachers, manage grades, calculate final averages, and view basic statistics. It provides a centralized way for academic administration to handle essential student data efficiently.',
    problem: 'Educational institutions need efficient systems to manage student records, grades, and academic data. Manual processes are time-consuming and prone to errors.',
    solution: 'This project focuses on core CRUD operations, data organization, and basic reporting to streamline academic administration tasks and improve data accuracy.',
    technologies: [
      { name: 'PHP', category: 'backend' },
      { name: 'MySQL', category: 'database' },
      { name: 'HTML', category: 'frontend' },
      { name: 'CSS', category: 'frontend' },
      { name: 'XAMPP', category: 'tools' }
    ],
    features: [
      'Student registration and management',
      'Teacher registration and profiles',
      'Grade management system',
      'Final average calculation',
      'Basic statistics and reporting',
      'CRUD operations for all entities',
      'Data organization and structure',
      'Simple admin interface'
    ],
    screenshots: [
      { id: 'student1', url: '/assests/student-mangment/Capture d\'écran 2026-01-25 200649.png', alt: 'Student Management Dashboard', caption: 'Main dashboard' },
      { id: 'student2', url: '/assests/student-mangment/Capture d\'écran 2026-01-25 200703.png', alt: 'Grade Management', caption: 'Grade management interface' },
      { id: 'student3', url: '/assests/student-mangment/Capture d\'écran 2026-01-25 200733.png', alt: 'Statistics', caption: 'Statistics and reporting' }
    ],
    demoUrl: '',
    githubUrl: 'https://github.com/ALIBOUTABOUT/system_manage_student',
    category: 'web',
    featured: false
  },
  {
    id: 'prodnet-portfolio',
    title: 'ProdNet Portfolio',
    description: 'A dedicated portfolio website created specifically to present the ProdNet project.',
    overview: 'Built with React, this site showcases the project\'s vision, features, and value proposition in a clear and structured way. It serves as both a technical demonstration and a professional presentation of the ProdNet platform.',
    problem: 'Complex projects like ProdNet need dedicated presentation websites to effectively communicate their vision, features, and value to potential investors, partners, and users.',
    solution: 'This portfolio website provides a comprehensive, visually appealing presentation of ProdNet, making it easy for stakeholders to understand the platform\'s purpose and capabilities.',
    technologies: [
      { name: 'React', category: 'frontend' },
      { name: 'JavaScript', category: 'frontend' },
      { name: 'CSS3', category: 'frontend' },
      { name: 'HTML5', category: 'frontend' }
    ],
    features: [
      'Project vision presentation',
      'Feature showcase',
      'Value proposition display',
      'Professional design',
      'Responsive layout',
      'Clear information architecture',
      'Technical demonstration',
      'Stakeholder communication'
    ],
    screenshots: [
      { id: 'portfolio1', url: '/assests/portfolio-prodnet/Capture d\'écran 2026-01-25 195508.png', alt: 'Portfolio Home', caption: 'Homepage presentation' },
      { id: 'portfolio2', url: '/assests/portfolio-prodnet/Capture d\'écran 2026-01-25 195524.png', alt: 'Features', caption: 'Feature showcase section' },
      { id: 'portfolio3', url: '/assests/portfolio-prodnet/Capture d\'écran 2026-01-25 195545.png', alt: 'About', caption: 'Vision and mission' }
    ],
    demoUrl: '',
    githubUrl: 'https://github.com/ALIBOUTABOUT/ProdNet-portfolio2',
    category: 'web',
    featured: false
  }
];

export const getFeaturedProjects = (): Project[] => {
  return projects.filter(project => project.featured);
};

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};

export const getProjectsByCategory = (category: Project['category']): Project[] => {
  return projects.filter(project => project.category === category);
};
