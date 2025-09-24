export const profile = {
  name: "Fahad Abdul Qayyum",
  role: "MERN Full-Stack Developer & Creative Designer",
  location: "Karachi, Pakistan",
  email: "fahadaq.000@gmail.com",
  secondaryEmail: "fahad.45843@iqra.edu.pk",
  phone: "+92 323 2846250",
  availability: "Open to full-time roles and selective freelance collaborations.",
  about: [
    "A highly motivated and skilled MERN (MongoDB, Express.js, React.js, Node.js) developer with a passion for building exceptional web applications.",
    "I thrive on creating seamless user experiences and robust solutions using the latest web technologies, always focusing on quality and long-term maintainability.",
  ],
  resumeUrl: "/cv-fahad.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/FahadAbdulQayyum" },
    { label: "Facebook", href: "https://www.facebook.com/fahad.abdulqayyum.1?mibextid=ZbWKwL" },
    { label: "Twitter", href: "https://twitter.com/FAbdulqayyum16?t=qKIuviE22Ybzx-QH1Q-Jng&s=09" },
    { label: "Instagram", href: "https://instagram.com/fahad.abdulqayyum.1?igshid=ZGUzMzM3NWJiOQ==" },
    { label: "WhatsApp", href: "https://wa.me/923232846250" },
  ],
} as const;

export const services = [
  {
    title: "Web Development",
    description: "Designing and building responsive web experiences that feel fast and human from the first interaction.",
  },
  {
    title: "Software Engineering",
    description: "Shipping production-grade MERN applications with clean architecture, testing, and clear documentation.",
  },
  {
    title: "Creative Design",
    description: "Translating brand vision into thoughtful UI with strong attention to typography, color, and composition.",
  },
  {
    title: "Continuous Learning",
    description: "Staying on top of evolving tools to keep solutions modern, maintainable, and future-friendly.",
  },
] as const;

export const skillGroups = [
  {
    title: "Frontend & Product",
    items: ["HTML & CSS", "JavaScript", "React", "Context API"],
  },
  {
    title: "Backend & Platforms",
    items: ["MongoDB", "Express.js & Node.js", "Next.js", "Redux"],
  },
] as const;

export const experiences = [
  {
    company: "Vueno",
    role: "SEO Engineer",
    period: "Feb 2024 - Present",
    description: "Optimizing content and technical performance to improve organic reach and conversions.",
  },
  {
    company: "PRIV",
    role: "MERN Full Stack Developer / Data Scientist",
    period: "Aug 2023 - Present",
    description: "Building full-stack features and data-driven integrations across the product suite.",
  },
  {
    company: "Xomacs",
    role: "MERN Full Stack Developer",
    period: "Aug 2023 - Oct 2023",
    description: "Delivered modular React interfaces and Node APIs for internal operations tooling.",
  },
  {
    company: "JH IT Zone",
    role: "React Developer (Internship)",
    period: "Feb 2023 - Apr 2023",
    description: "Shipped pixel-perfect front-end components while collaborating with senior engineers.",
  },
] as const;

export const education = [
  {
    school: "Iqra University",
    program: "BS Software Engineering",
    period: "2019 - 2023",
    description: "Graduated with a focus on full-stack development and modern product practices.",
  },
  {
    school: "Tameer-i-Nau Public College",
    program: "Pre-Engineering",
    period: "2016 - 2018",
    description: "Intermediate studies with an emphasis on mathematics and physics.",
  },
  {
    school: "Helpers Public School",
    program: "Science in Medical",
    period: "2014 - 2016",
    description: "Secondary education rooted in analytical and research-driven coursework.",
  },
] as const;

export const projects = [
  {
    title: "Delight Rwanda",
    description: "Non-profit platform built on the MERN stack to spotlight community impact stories in Rwanda.",
    live: "https://delightrwanda.org",
    source: "https://github.com/FahadAbdulQayyum/Delight_Rwanda",
  },
  {
    title: "CRUD Web Application",
    description: "Foundational MERN CRUD toolkit demonstrating authenticated dashboards and dynamic tables.",
    live: "https://fahadcrud.netlify.app",
    source: "https://github.com/FahadAbdulQayyum/frontend",
  },
  {
    title: "API Products Explorer",
    description: "Product catalog experience powered by a custom API with filtering and cart-ready flows.",
    live: "https://fahadproducts.netlify.app",
    source: "https://github.com/FahadAbdulQayyum/products",
  },
  {
    title: "Contact Manager Mobile",
    description: "React Native client backed by MongoDB and Node.js for syncing contacts on the go.",
    live: "https://github.com/FahadAbdulQayyum/myMobileApp-FE/",
    source: "https://github.com/FahadAbdulQayyum/myMobileApp-FE/",
  },
  {
    title: "Quiz App",
    description: "Lightweight React quiz experience created during the Xomacs internship pipeline.",
    live: "https://xomacs.netlify.app",
    source: "https://github.com/FahadAbdulQayyum/xomacs-intern-test",
  },
  {
    title: "Bendat Fashion Hackathon",
    description: "Rapidly built fashion commerce concept highlighting curated collections in a hackathon sprint.",
    live: "https://bendat.vercel.app",
    source: "https://github.com/FahadAbdulQayyum/Resume",
  },
] as const;

export const contact = {
  location: "Garden West, Karachi",
  email: profile.email,
  whatsapp: "https://wa.me/923232846250",
  phone: profile.phone,
  github: "https://github.com/FahadAbdulQayyum",
} as const;
