export const portfolioData = {
  hero: {
    name: "Hafizh Izdihar Bintang Santoso",
    role: "Software Developer",
    tagline: "Building efficient, reliable, and elegant digital solutions to solve real-world problems.",
    ctaPrimary: "View Projects",
    ctaSecondary: "Contact Me",
  },
  about: {
    heading: "About Me",
    description1: "Hello, I'm Hafizh. I am a passionate Software Developer with expertise in designing and building scalable applications, from robust backend services to interactive frontend user interfaces.",
    description2: "I focus on developing intelligent systems and clean architectures. My mission is to translate complex ideas into maintainable code and production-ready digital products."
  },
  projects: [
    {
      id: 1,
      title: "RiceGuardAI",
      description: "An intelligent AI-based platform to detect rice plant diseases. Built with a reliable microservices architecture, separating the Laravel backend and FastAPI Service for AI.",
      image: "/images/projek1.png",
      tech: ["Laravel", "FastAPI", "Python", "React", "Tailwind CSS"],
      link: "#"
    },
    {
      id: 2,
      title: "SiINDAH - Inventory System",
      description: "A modern and responsive Inventory Information System supporting dynamic asset management. Features a premium dashboard with advanced operational logistics.",
      image: "/images/projek3.png",
      tech: ["React", "Vite", "Laravel", "Tailwind CSS", "MySQL"],
      link: "#"
    },
    {
      id: 3,
      title: "E-Commerce System",
      description: "An integrated e-commerce platform solution that delivers seamless transaction flows, robust inventory management, and a high-speed shopping cart experience.",
      image: "/images/projek2.png",
      tech: ["Node.js", "Express", "Next.js", "MongoDB", "Redux"],
      link: "#"
    }
  ],
  skills: [
    { category: "Frontend", items: ["React", "Next.js", "Vite", "Tailwind CSS", "Redux", "Framer Motion"] },
    { category: "Backend", items: ["Laravel", "Node.js", "Express", "FastAPI", "Python", "PHP"] },
    { category: "Database & Tools", items: ["MySQL", "MongoDB", "Git", "Docker", "REST API", "Postman"] }
  ],
  contact: {
    heading: "Let's Build Something Together",
    description: "My portfolio demonstrates a glimpse of what I can build. I am always open to discussing new opportunities and pushing the boundaries of web technologies.",
    email: "hafizhizdiharbys@email.com",
    socials: {
      github: "https://github.com/Bintanggz",
      linkedin: "https://www.linkedin.com/in/hafizhizdiharbintang/",
      instagram: "https://www.instagram.com/bintanggzz__/"
    }
  }
};
