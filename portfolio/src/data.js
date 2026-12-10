// src/data.js
import { Code, Database, Cloud, Wrench } from 'lucide-react';

export const portfolioData = {
  name: "Mohammed Adil",
  title: "Applied AI & Computer Vision",
  resumeUrl: "/Mohammed_Adil_resume.pdf?v=2026-12",
  summary: "M.Eng. student at TH Deggendorf with hands-on work in computer vision, local AI inference and full-stack applications.",
  bio: "I’m pursuing an M.Eng. in Artificial Intelligence for Smart Sensors and Actuators at TH Deggendorf, Campus Cham. I like building systems that turn camera frames or sensor readings into useful feedback. I also build web apps, including one I use to practice German.",
  contact: {
    email: "adildxi10@gmail.com",
    linkedin: "https://de.linkedin.com/in/irshxd",
    github: "https://github.com/irshxd",
  },
  photoUrl: "/profile.jpeg", 
  skills: {
    "Applied AI": { icon: Code, items: ["Python", "PyTorch", "OpenCV", "YOLO", "MLX"] },
    "Sensors & Prototyping": { icon: Wrench, items: ["Arduino", "Raspberry Pi", "IMU data"] },
    "Languages": { icon: Code, items: ["JavaScript", "TypeScript", "Java", "Python"] },
    "Web & Backend": { icon: Code, items: ["Node.js", "Express.js", "React.js", "REST APIs", "JWT"] },
    "Databases": { icon: Database, items: ["MongoDB", "SQL"] },
    "Cloud & DevOps": { icon: Cloud, items: ["Vercel", "Firebase", "CI/CD", "Docker"] },
    "Tools": { icon: Wrench, items: ["Git", "GitHub", "VS Code"] },
  },
  projects: [
    {
      title: "Mnemosyne",
      art: "mnemosyne",
      kind: "EDGE AI PROTOTYPE",
      description: "An offline camera-to-speech pipeline that describes live camera frames with a local vision-language model on Apple Silicon.",
      notes: "I separated camera capture from inference so the preview stays responsive while the model works, and logged latency and memory use. The project is a desktop prototype, not a deployed wearable.",
      githubUrl: "https://github.com/irshxd/Mnemosyne_Thesis",
      tags: ["Python", "MLX", "Moondream"]
    },
    {
      title: "DeutschLernen",
      art: "deutsch",
      kind: "LIVE WEB APP",
      description: "A German practice app that remembers progress in the browser without an account or a server-side database.",
      notes: "I built the interface in React and kept progress browser-local. The optional AI features need a user-supplied Gemini key stored in that browser.",
      liveUrl: "https://deutsch-lernen-rho.vercel.app",
      githubUrl: "https://github.com/irshxd/DeutschLernen",
      tags: ["React", "Vite", "Gemini"]
    },
    {
      title: "GrowSense",
      art: "grow",
      kind: "SENSOR DASHBOARD",
      description: "A plant-monitoring dashboard for temperature, humidity and soil pH.",
      notes: "I used React to bring the readings into one dashboard so changes in growing conditions are easier to spot.",
      githubUrl: "https://github.com/irshxd/GrowSense",
      tags: ["React", "Vite", "IoT"]
    },
    { title: "Secure Space", kind: "SAFETY PLATFORM", art: "secure", archive: true, description: "A web project combining community-reviewed routes and an SOS alert feature.", githubUrl: "https://github.com/irshxd/women_Safety_platform" },
    { title: "React Admin Dashboard", kind: "WEB DASHBOARD", art: "dashboard", archive: true, description: "A React dashboard that brings data visualizations and admin views together in one interface.", githubUrl: "https://github.com/irshxd/reactAdminDashboard" }
  ],
  experience: [
    { role: "M.Eng. in Artificial Intelligence for Smart Sensors and Actuators", company: "TH Deggendorf, Campus Cham", location: "Germany", art: "thd", period: "March 2026 to present", description: "Coursework and lab work in computer vision, sensors and edge systems." },
    {
      role: "Tech Head",
      art: "ieee",
      company: "IEEE Geoscience and Remote Sensing Society (GRSS)",
      period: "2024 - 2025",
      description: "Led the technical direction of IEEE GRSS, overseeing the development and deployment of web platforms and digital infrastructure for events and initiatives. Coordinated tech teams to execute seminars and hackathons."
    },
    {
      role: "Freelance E-Commerce Developer",
      art: "commerce",
      company: "Confidential Client",
      period: "2023 - 2025",
      description: "Developed a custom MERN stack e-commerce platform, featuring secure JWT authentication, product filtering, and an integrated payment gateway."
    }
  ],
  education: {
    degree: "B.E. in Artificial Intelligence & Machine Learning",
    institution: "Muffakham Jah College of Engineering and Technology",
    period: "2021 - 2025"
  }
};
