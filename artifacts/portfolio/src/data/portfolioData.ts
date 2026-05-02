export const portfolioData = {
  hero: {
    name: "Chabota Mwenda",
    headline: "Mechatronics Engineering Student | Building Intelligent Systems",
    subtext:
      "Year 4 Mechatronics student at The Copperbelt University — combining embedded systems, control theory, and software to solve real engineering problems.",
    ctas: [
      { label: "Explore My Work", href: "#work", primary: true },
      { label: "Contact Me", href: "#contact", primary: false },
    ],
  },
  whatIDo: [
    {
      id: "embedded",
      title: "Embedded Systems",
      description: "Microcontroller programming, circuit simulation, and hardware-level firmware development.",
      tools: ["Arduino", "Atmel Studio", "Proteus", "C/C++", "Embedded C"],
      icon: "Cpu",
    },
    {
      id: "control",
      title: "Control Systems",
      description: "Modeling, simulation, and analysis of dynamic engineering systems.",
      tools: ["MATLAB", "Simulink", "Simscape", "PID Control", "Motor Control"],
      icon: "Activity",
    },
    {
      id: "mechanical",
      title: "Mechanical Design",
      description: "Mechanical modeling and simulation for mechatronic system integration.",
      tools: ["SolidWorks", "Proteus", "Mechanical Design", "System Integration"],
      icon: "Box",
    },
    {
      id: "software",
      title: "Software & Applications",
      description: "Building practical software tools and AI-assisted applications to solve real problems.",
      tools: ["Python", "App Development", "AI Integration", "Data Analysis", "Microsoft Office"],
      icon: "Code",
    },
  ],
  featuredProjects: [
    {
      id: "camera-tracking",
      title: "Intelligent Camera Tracking System",
      summary: "An AI-assisted robotic camera platform that automatically tracks a selected presenter.",
      problem:
        "Manual camera operation during presentations and events requires a dedicated operator and often misses key moments. There was a need for an automated solution that could intelligently follow a presenter without human input.",
      approach:
        "Designing a system that combines computer vision for target selection with motorized pan-tilt movement. The platform automatically maintains camera framing on the selected subject while also providing a manual remote override for operator control when needed.",
      tools: ["Computer Vision", "Python", "Servo Motors", "Pan-Tilt Mechanism", "Embedded Systems"],
      results:
        "Currently in active development. The system successfully demonstrates real-time target tracking with smooth motorized movement and seamless switching between automatic and manual override modes.",
      category: "Robotics / AI",
    },
    {
      id: "motorized-gyroscope",
      title: "Motorized Gyroscope Stabilization",
      summary: "A group project delivering a gyroscope system that runs stably for over 24 hours.",
      problem:
        "Building a motorized gyroscope that maintains stable, continuous operation over an extended period requires precision mechanical balance, reliable motor control, and robust firmware that handles thermal and electrical variation over time.",
      approach:
        "Worked within a team to design and integrate the motor control and stability firmware. Focused on ensuring the gyroscopic platform remained balanced and operational through rigorous testing across multiple extended run cycles.",
      tools: ["Motor Control", "Embedded Systems", "C/C++", "Mechanical Design", "SolidWorks"],
      results:
        "Successfully maintained stable gyroscopic operation for over 24 continuous hours — validating the mechanical design, control system, and firmware reliability under sustained load.",
      category: "Mechatronics",
    },
  ],
  explorations: [
    {
      id: "record-keeping",
      title: "Record-Keeping Application",
      description:
        "An application to help students and small businesses manage records efficiently — built to solve a real, everyday administrative problem.",
      tags: ["Python", "Software Design", "Productivity"],
    },
    {
      id: "knowledgelink",
      title: "KnowledgeLink",
      description:
        "Converts learnt academic topics into actionable project ideas, enabling users to learn by building real things. Bridges the gap between theory and practice.",
      tags: ["Python", "AI", "Education Tech"],
    },
    {
      id: "my-gpt-students",
      title: "My_GPT 4 Students",
      description:
        "An offline AI study assistant designed for students in low-connectivity environments. Focused on accessibility and practical academic support.",
      tags: ["AI", "Python", "Offline-First", "Education"],
    },
  ],
  skills: [
    {
      category: "Engineering & Simulation",
      items: [
        "MATLAB",
        "Simulink",
        "Simscape",
        "SolidWorks",
        "Proteus",
        "Atmel Studio",
        "Circuit Design",
        "System Modeling",
      ],
    },
    {
      category: "Programming & Embedded",
      items: [
        "Python",
        "C / C++",
        "Arduino",
        "Embedded C",
        "Microcontroller Programming",
        "Firmware Development",
        "Fault Finding",
        "Software Troubleshooting",
      ],
    },
    {
      category: "Concepts & Professional",
      items: [
        "Control Theory (PID)",
        "Instrumentation & Automation",
        "Safety Awareness",
        "Data Analysis",
        "Microsoft Excel / Word",
        "Technical Reporting",
        "Teamwork",
        "Fast Learning",
      ],
    },
  ],
  achievements: [
    {
      year: "2024",
      title: "Executive Member — CBU Mechatronics Engineering Society (CUMES)",
      description:
        "Contribute to executive decision-making, student engagement activities, event planning, and initiatives supporting mechatronics students at The Copperbelt University.",
    },
    {
      year: "2024",
      title: "Mentorship Graduate — LauncHER Engineering Hub",
      description:
        "Completed a 3-month peer-to-peer mentorship program focused on professional growth, collaboration, and career readiness. Awarded LauncHER Mentorship Certificate.",
    },
    {
      year: "2024",
      title: "ABSA ReadyToWork Certified",
      description:
        "Completed five professional development modules: Creative Thinking, Computational Thinking, Time Management, Work Skills, and Tools for Stress Management.",
    },
    {
      year: "2024",
      title: "Simulink Onramp Certificate",
      description:
        "Completed MathWorks' official Simulink Onramp training, demonstrating proficiency in model-based design and simulation.",
    },
    {
      year: "2024",
      title: "CUMES Arduino Programming Certificate",
      description:
        "Completed the Copperbelt University Mechatronics Engineering Society's Arduino programming course.",
    },
    {
      year: "2023–Present",
      title: "Industrial Exposure — Konkola Copper Mine & Mopani Processing Plant",
      description:
        "Participated in industry site visits to Konkola Copper Mine and Mopani Processing Plant, gaining firsthand exposure to large-scale mining instrumentation, automation, and maintenance operations.",
    },
  ],
  about: {
    text: "I am a Year 4 Mechatronics Engineering student at The Copperbelt University in Kitwe, Zambia — working toward a Bachelor of Engineering (2022–2027).\n\nI am results-driven and disciplined, with a strong focus on embedded systems, control systems, and practical software development. I am known for reliability, fast learning, and a strong safety mindset — qualities I bring to every project and team I work with.\n\nWhat sets me apart is that I don't just study engineering — I build things. From an AI-powered camera tracking system to offline study tools for students in low-connectivity environments, my projects are always about solving real problems for real people.\n\nI am actively seeking internship and graduate opportunities in mining, industrial automation, and heavy industry — environments where control systems, instrumentation, and embedded engineering directly impact operations at scale.",
    stats: [
      { label: "University", value: "CBU" },
      { label: "Year of Study", value: "Year 4" },
      { label: "Graduation", value: "2027" },
    ],
  },
  contact: {
    email: "mwendachabota0@gmail.com",
    linkedin: "https://www.linkedin.com/in/chabota-mwenda-41a6b82a6",
    github: "https://github.com/chabotamwenda",
    phone: "+260 965 335 385",
    whatsapp: "+260965335385",
    location: "Kitwe, Zambia",
    message: "Open to internship and graduate opportunities in mining, industrial automation, and mechatronics.",
  },
};
