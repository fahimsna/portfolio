import nexplay from "../assets/projects/nexplay.webp";
import disaster from "../assets/projects/disaster.webp";
import gontobbo from "../assets/projects/gontobbo.webp";
import studentms from "../assets/projects/studentms.webp";
import todo from "../assets/projects/todo.webp";
import rps from "../assets/projects/rps.webp";

const projects = [
  {
    id: 1,
    title: "NexPlay",
    category: "Entertainment Discovery Platform",
    description:
      "A modern full-stack entertainment platform built with React and Node.js, featuring a responsive interface, authentication, API-driven content and a complete web application experience.",
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST API",
      "Axios",
      "JWT",
      "Git",
      "GitHub",
      "Vercel",
      "Render",
    ],
    image: nexplay,
    accent: "#eab308",
    github: "https://github.com/fahimsna/NexPlay",
    live: "https://nex-play-mu.vercel.app/",
  },

  {
    id: 2,
    title: "Disaster Management System",
    category: "Disaster Relief Platform",
    description:
      "A full-stack disaster relief coordination platform designed to connect communities, volunteers, campaigns and donations through a centralized web application.",
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Stripe",
      "Axios",
      "JWT",
      "REST API",
      "Git",
      "GitHub",
      "Vercel",
      "Render",
    ],
    image: disaster,
    accent: "#f97316",
    github: "https://github.com/fahimsna/disaster-relief-coordination-system",
    live: "https://disaster-relief-coordination-system-steel.vercel.app/",
  },

  {
    id: 3,
    title: "Gontobbo",
    category: "Ride-Sharing Platform",
    description:
      "A ride-sharing platform that connects passengers with nearby drivers, built with React, Node.js and MongoDB with authentication and a REST API behind a responsive interface.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "Axios",
      "JWT",
      "Vercel",
      "Render",
    ],
    image: gontobbo,
    accent: "#10b981",
    live: "https://gontobbo-chi.vercel.app/",
  },

  {
    id: 4,
    title: "StudentMS",
    category: "Management System",
    description:
      "A full-stack student management system for organizing and managing student information through a clean, responsive and API-powered web interface.",
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST API",
      "Axios",
      "Git",
      "GitHub",
    ],
    image: studentms,
    accent: "#3b82f6",
    github: "https://github.com/fahimsna/Student-Management-System",
    live: "https://student-management-system-mocha-gamma.vercel.app/",
  },

  {
    id: 5,
    title: "To Do List App",
    category: "Productivity Application",
    description:
      "A clean and responsive task management application built with React and Tailwind CSS for creating, organizing and managing everyday tasks.",
    technologies: [
      "React.js",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "CSS3",
      "Git",
      "GitHub",
      "Vercel",
    ],
    image: todo,
    accent: "#8b5cf6",
    live: "https://to-do-list-app-pi-steel.vercel.app/",
  },

  {
    id: 6,
    title: "Rock Paper Scissors",
    category: "Interactive JavaScript Game",
    description:
      "A lightweight browser-based Rock Paper Scissors game built with HTML, CSS and JavaScript with an interactive and responsive gameplay experience.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub", "Vercel"],
    image: rps,
    accent: "#c084fc",
    live: "https://rock-paper-scissors-zeta-dun.vercel.app/",
  },
];

export default projects;
