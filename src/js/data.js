/* =============================================
   data.js — All portfolio content in one place
   Edit THIS file to customise your portfolio!
   ============================================= */

export const KD = {

    /* ---- Personal Info ---- */
    name: "Kuldeep",
    username: "Username Name",
    caption: "Captain K",
    tagline: "The Web Developer",
    bio: `I craft pixel-perfect, performance-first web experiences that solve real problems. From sleek landing pages to full-stack applications, I bring ideas to life with clean code and creative design.`,
    location: "India 🇮🇳",
    available: true,
    avatar: "assets/images/developer.jpeg",

    /* ---- Contact ---- */
    whatsapp: "9368869685",
    email: "k4kuldeeep@gmail.com",

    /* ---- Typewriter Roles ---- */
    roles: [
        "Web Developer 💻",
        "UI/UX Enthusiast 🎨",
        "Frontend Craftsman ⚡",
        "Full-Stack Builder 🚀",
        "Open-Source Lover 🌐",
    ],

    /* ---- Skills ---- */
    skills: [
        "HTML5", "CSS3", "JavaScript", "TypeScript",
        "React.js", "Next.js", "Vue.js",
        "Node.js", "Express", "REST APIs",
        "Tailwind CSS", "GSAP", "Figma",
        "Git", "GitHub", "Vercel", "MongoDB",
    ],

    /* ---- About Cards ---- */
    aboutCards: [
        { icon: "⚡", title: "Fast & Optimised", desc: "Every project is optimised for speed, accessibility, and Core Web Vitals." },
        { icon: "🎨", title: "Design-Driven", desc: "Bridging the gap between design and development with pixel-perfect precision." },
        { icon: "🔧", title: "Clean Code", desc: "Writing maintainable, scalable, and well-documented code is my top priority." },
        { icon: "🌐", title: "Full-Stack Capable", desc: "From database to UI, I handle the full stack with confidence.", span2: true },
    ],

    /* ---- Experience / Journey ---- */
    experience: [{
            period: "2024 — Present",
            role: "Freelance Web Developer",
            company: "Self-Employed",
            desc: "Building end-to-end web solutions for clients across industries. Delivered 10+ responsive websites and web apps with a focus on performance and UI aesthetics.",
            tags: ["React", "Next.js", "Node.js", "Tailwind CSS"],
        },
        {
            period: "2023 — 2024",
            role: "Frontend Developer Intern",
            company: "Local Tech Studio",
            desc: "Collaborated on client projects, implemented responsive interfaces, and improved load times by 40% through code splitting and lazy loading.",
            tags: ["HTML", "CSS", "JavaScript", "React"],
        },
        {
            period: "2022 — 2023",
            role: "Web Design Enthusiast",
            company: "Personal Projects",
            desc: "Dived deep into web design fundamentals — typography, colour theory, and UX principles. Built 20+ personal projects to sharpen skills.",
            tags: ["HTML", "CSS", "Figma", "Git"],
        },
        {
            period: "2021",
            role: "Started Coding Journey",
            company: "Self-Taught",
            desc: "Wrote my first \"Hello, World!\" and never looked back. Fell in love with how code turns ideas into interactive reality.",
            tags: ["HTML", "CSS", "JavaScript"],
        },
    ],

    /* ---- Projects ---- */
    projects: [{
            emoji: "🛒",
            title: "E-Commerce Platform",
            desc: "Full-featured online store with cart, payments, admin dashboard, and real-time inventory management.",
            tags: ["React", "Node.js", "MongoDB", "Stripe"],
            category: "fullstack",
            status: "live",
            demo: "#",
            code: "#",
        },
        {
            emoji: "📋",
            title: "Task Management App",
            desc: "Kanban-style productivity app with drag-and-drop, real-time collaboration, and progress analytics.",
            tags: ["React", "Firebase", "Tailwind"],
            category: "webapp",
            status: "live",
            demo: "#",
            code: "#",
        },
        {
            emoji: "🏨",
            title: "Health Center Appointment UI",
            desc: "Stunning health Center appointment interface with animated Dr's cards, booking calendar, and smooth scroll animations.",
            tags: ["Next.js", "CSS", "APIs", "React", "Tailwind"],
            category: "frontend",
            status: "live",
            demo: "https://kdc-web.vercel.app/",
            code: "#",
        },
        {
            emoji: "💼",
            title: "Agency Landing Page",
            desc: "Modern creative-agency landing page with parallax scrolling, animated counters, and smooth section reveals.",
            tags: ["Next.js", "Framer Motion", "Tailwind"],
            category: "frontend",
            status: "live",
            demo: "#",
            code: "#",
        },
        {
            emoji: "📊",
            title: "Analytics Dashboard",
            desc: "Data-rich admin dashboard with interactive charts, dark mode, and real-time WebSocket updates.",
            tags: ["React", "Chart.js", "Express"],
            category: "webapp",
            status: "wip",
            demo: "#",
            code: "#",
        },
        {
            emoji: "🍕",
            title: "Restaurant Website",
            desc: "Mouth-watering restaurant site with online menu, table reservations, and photo gallery lightbox.",
            tags: ["HTML", "CSS", "JavaScript"],
            category: "frontend",
            status: "live",
            demo: "#",
            code: "#",
        },
    ],
};