export const portfolioData: Record<string, unknown> = {
  hero: {
    name: "Chabota Mwenda",
    headline: "Mechatronics Engineer | Building Intelligent Systems",
    subtext:
      "I design, build, and program engineering systems — combining mechanical design, embedded systems, and software to solve real problems.",
    ctas: [
      { label: "Explore My Work", href: "#work", primary: true },
      { label: "Contact Me", href: "#contact", primary: false },
    ],
  },
  whatIDo: [
    {
      id: "mechanical",
      title: "Mechanical Design",
      description: "Precision parts, enclosures, and structural modeling.",
      tools: ["SolidWorks", "Fusion 360", "AutoCAD", "3D Printing", "CNC Machining"],
      icon: "Box",
    },
    {
      id: "embedded",
      title: "Embedded Systems",
      description: "Custom circuit boards, microcontrollers, and firmware.",
      tools: ["C/C++", "Altium Designer", "KiCAD", "Arduino", "STM32", "Raspberry Pi"],
      icon: "Cpu",
    },
    {
      id: "software",
      title: "Software & Apps",
      description: "Full-stack control interfaces and data visualization.",
      tools: ["Python", "React", "TypeScript", "Node.js", "C#", "ROS"],
      icon: "Code",
    },
    {
      id: "control",
      title: "Control Systems",
      description: "Mathematical modeling, sensors, and actuators.",
      tools: ["MATLAB", "Simulink", "PID", "Sensors & Actuators", "Motor Control"],
      icon: "Activity",
    },
  ],
  featuredProjects: [
    {
      id: "gyro-platform",
      title: "Gyroscope Stabilization Platform",
      summary: "A 2-axis self-stabilizing platform using reaction wheels.",
      problem:
        "Camera systems on moving vehicles suffer from high-frequency jitter that software stabilization cannot fully eliminate.",
      approach:
        "Designed a custom aluminum chassis housing high-speed BLDC motors acting as reaction wheels. Implemented an IMU-driven PID control loop on an STM32 microcontroller to counteract angular acceleration in real-time.",
      tools: ["SolidWorks", "STM32", "C++", "PID Control", "Altium Designer"],
      results:
        "Achieved sub-1-degree accuracy under 2g external vibrations. Reduced overall system jitter by 85% compared to passive damping.",
      category: "Mechatronics",
    },
    {
      id: "agri-rover",
      title: "Autonomous Agri-Rover",
      summary: "A terrain-navigating rover for automated soil sampling.",
      problem:
        "Manual soil sampling across large agricultural plots is labor-intensive and lacks precise geospatial mapping.",
      approach:
        "Built a differential-drive rover equipped with a linear actuator-driven auger. Used ROS on a Raspberry Pi for GPS waypoint navigation and obstacle avoidance via LiDAR.",
      tools: ["ROS", "Python", "Raspberry Pi", "LiDAR", "Motor Control", "3D Printing"],
      results:
        "Successfully navigated a 5-acre test field, collecting 20 soil samples precisely at designated GPS coordinates with a 50cm margin of error.",
      category: "Robotics",
    },
    {
      id: "smart-bms",
      title: "Intelligent Battery Management System",
      summary: "Custom BMS for high-discharge Li-ion packs.",
      problem:
        "Off-the-shelf BMS modules were failing under the peak load requirements of our electric vehicle prototype.",
      approach:
        "Designed a custom PCB utilizing a dedicated battery monitor IC. Wrote firmware to handle cell balancing, thermal throttling, and CAN bus communication to the vehicle controller.",
      tools: ["KiCAD", "C", "CAN Bus", "Power Electronics", "Embedded Systems"],
      results:
        "Handled 150A peak draw safely. Implemented dynamic active balancing, extending the pack's usable capacity by 12% over standard passive balancing.",
      category: "Electronics",
    },
  ],
  explorations: [
    {
      id: "haptic-glove",
      title: "Haptic Feedback VR Glove",
      description:
        "Experimenting with flex sensors and tiny vibration motors to simulate touch in VR.",
      tags: ["Arduino", "Sensors", "C++"],
    },
    {
      id: "weather-station",
      title: "Solar IoT Weather Station",
      description: "A self-sustaining ESP32 node transmitting telemetry over LoRaWAN.",
      tags: ["ESP32", "LoRa", "Solar"],
    },
    {
      id: "cnc-plotter",
      title: "Desktop Mini CNC Plotter",
      description: "Built from recycled DVD drive stepper motors and driven by GRBL.",
      tags: ["GRBL", "G-Code", "Hardware Hacking"],
    },
    {
      id: "dashboard-ui",
      title: "Telemetry Dashboard",
      description: "A React/WebSockets dashboard visualizing real-time motor data.",
      tags: ["React", "WebSockets", "Data Viz"],
    },
  ],
  skills: [
    {
      category: "Engineering & Design",
      items: [
        "SolidWorks",
        "Fusion 360",
        "AutoCAD",
        "Altium Designer",
        "KiCAD",
        "MATLAB",
        "Simulink",
        "3D Printing",
        "Machining",
      ],
    },
    {
      category: "Programming & Software",
      items: [
        "C / C++",
        "Python",
        "JavaScript / TypeScript",
        "React",
        "Node.js",
        "ROS",
        "Git",
        "Linux / Bash",
      ],
    },
    {
      category: "Concepts & Theory",
      items: [
        "Control Theory (PID)",
        "Kinematics",
        "Circuit Design",
        "Signal Processing",
        "Thermodynamics",
        "Motor Control",
      ],
    },
  ],
  achievements: [
    {
      year: "2023",
      title: "1st Place - National Robotics Challenge",
      description: "Led a team of 4 to build an autonomous sorting robot.",
    },
    {
      year: "2023",
      title: "Certified SolidWorks Associate (CSWA)",
      description: "Demonstrated proficiency in mechanical design and modeling.",
    },
    {
      year: "2022",
      title: "Engineering Student Council President",
      description:
        "Organized technical workshops and industry networking events for 200+ students.",
    },
  ],
  about: {
    text: "I am a mechatronics engineering student with a deep passion for bringing complex systems to life. I don't just like designing things on a screen; I thrive when my hands are on the hardware, soldering the final connections and writing the firmware that makes a machine wake up.\n\nMy journey started with taking apart household appliances and has evolved into designing autonomous rovers and stabilization platforms. I view engineering as a multidisciplinary art — the best mechanical design is useless without good electronics, and the best electronics need intelligent software.\n\nI consider myself a builder, a problem solver, and a perpetually curious engineer. I'm always looking for the next hard problem to crack.",
    stats: [
      { label: "Hours in CAD", value: "1,000+" },
      { label: "PCBs Designed", value: "15+" },
      { label: "Lines of Code", value: "Lots." },
    ],
  },
  contact: {
    email: "chabota@example.com",
    linkedin: "https://linkedin.com/in/chabotamwenda",
    github: "https://github.com/chabotamwenda",
    message: "Let's build something together.",
  },
};
