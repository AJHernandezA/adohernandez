export const MOCK_PROFILE = {
  name: "Adolfo Hernandez Aponte",
  title: "Senior Software Engineer",
  subtitle: "Full Stack & AI Consultant",
  tagline:
    "Construyo aplicaciones web escalables e integro IA donde tiene sentido real.",
  bio: "Ingeniero Mecatrónico y desarrollador Full Stack con 5 años en Frontend y 2 en Backend. 4+ años en Mercado Libre. Especializado en React/Next.js, Node.js, y en orquestar LLMs con LangChain. Combino arquitectura de software sólida con tecnologías de IA aplicadas.",
  available: true,
  location: "Bogotá, Colombia",
  contact: {
    phone: "+573145429669",
    whatsapp: "573145429669",
    email: "adolfohernandezaponte@hotmail.com",
    linkedin: "https://www.linkedin.com/in/adolfo-hernandez-aponte",
    github: "https://github.com/AJHernandezA",
  },
  stats: [
    {
      label: "Años Frontend",
      value: "5+",
      detail: "React · Next.js · TypeScript",
    },
    { label: "Años Backend", value: "2+", detail: "Node.js · Express · Java" },
    { label: "En Mercado Libre", value: "4 años", detail: "SDE → Senior SDE" },
    {
      label: "Proyectos entregados",
      value: "15+",
      detail: "Web, IA, Automatización",
    },
    {
      label: "Integraciones IA",
      value: "10+",
      detail: "OpenAI · LangChain · NLP",
    },
    { label: "Desde el", value: "2021", detail: "Primer trabajo profesional" },
  ],
  stack: [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "Python",
    "MySQL",
    "MongoDB",
    "OpenAI API",
    "LangChain",
    "AWS",
  ],
  experience: [
    {
      company: "Mercado Libre",
      role: "Senior Software Development Engineer",
      period: "Ene 2026 – Actualidad",
      type: "full-time" as const,
      description:
        "Tech Lead Frontend para el área: mentoring y acompañamiento del equipo, propuesta y evolución de la arquitectura FE, mantenibilidad y alineación con estándares. Supervisión del ciclo de vida de la aplicación, prácticas de calidad de código y observabilidad. Impulso el uso efectivo de herramientas de IA en el equipo.",
      highlights: [
        "Tech Lead Frontend",
        "Arquitectura escalable",
        "IA-assisted development",
      ],
    },
    {
      company: "Mercado Libre",
      role: "Software Engineer",
      period: "Ene 2024 – Ene 2026",
      type: "full-time" as const,
      description:
        "Desarrollo y soporte de aplicaciones en Vanilla.js, React, TypeScript y Handlebars. Servicios con Express y Node. WebViews. Tracking en Kibana, NewRelic, DataDog y dashboards. Gestión de Storybook y deploys en el ecosistema de MercadoLibre.",
      highlights: [
        "React · TypeScript",
        "Node.js · Express",
        "Kibana · NewRelic · DataDog",
      ],
    },
    {
      company: "Mercado Libre",
      role: "Software Development Analyst",
      period: "Dic 2021 – Dic 2023",
      type: "full-time" as const,
      description:
        "Stack diverso: React FE, Express.js/Node.js para servicios, CSS/SCSS para estilos. Gestión de SPA con soporte. Implementación de software, creación de templates HTML para email y migraciones tecnológicas en entornos WebView. Tecnologías legacy: Backbone.js y Marionette.js.",
      highlights: [
        "React · SPA",
        "Email templates HTML",
        "Backbone.js · Marionette.js",
      ],
    },
    {
      company: "Freelance – Upwork",
      role: "Full Stack Developer",
      period: "Ene 2021 – Dic 2021",
      type: "freelance" as const,
      description:
        "Desarrollo y mantenimiento de interfaces dinámicas con React, HTML, CSS y JavaScript. Colaboración en proyectos ágiles mejorando usabilidad y accesibilidad web. Soluciones optimizadas para mobile y desktop. APIs con Node.js y Express. Bases de datos MySQL y MongoDB.",
      highlights: ["React · Node.js", "MongoDB · MySQL", "Mobile-first"],
    },
  ],
  projects: [
    {
      name: "tuentradaya.com",
      url: "https://tuentradaya.com",
      description:
        "Sistema completo de gestión de eventos: compra de tickets, backoffice de organizadores, panel de admin y pagos integrados con MercadoPago.",
      tech: ["Next.js", "React", "Node.js", "MercadoPago", "AWS", "MySQL"],
      role: "CEO & Tech Lead",
      type: "production" as const,
      status: "live" as const,
    },
    {
      name: "Restaurante Web App",
      url: "",
      description:
        "App web para restaurante de barrio: menú digital, pedidos online y gestión de mesas. Primer proyecto full stack freelance.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      role: "Full Stack Dev",
      type: "production" as const,
      status: "delivered" as const,
    },
    {
      name: "Semantic Search con Embeddings",
      url: "https://github.com/AJHernandezA",
      description:
        "Motor de búsqueda semántica usando OpenAI Embeddings y Pinecone. Búsqueda por significado, no por keywords exactas.",
      tech: ["Python", "OpenAI API", "Pinecone", "FastAPI"],
      role: "Autor",
      type: "study" as const,
      status: "delivered" as const,
    },
    {
      name: "LangChain Chatbot",
      url: "https://github.com/AJHernandezA",
      description:
        "Chatbot con memoria contextual usando LangChain, GPT-4 y RAG (Retrieval-Augmented Generation) para respuestas sobre documentos.",
      tech: ["LangChain", "OpenAI GPT-4", "Node.js", "TypeScript"],
      role: "Autor",
      type: "study" as const,
      status: "delivered" as const,
    },
    {
      name: "Automatización de Ventas n8n",
      url: "https://github.com/AJHernandezA",
      description:
        "Pipeline de automatización de ventas con n8n: leads desde WhatsApp → CRM → email de seguimiento → notificación al equipo.",
      tech: ["n8n", "Make", "WhatsApp API", "Notion"],
      role: "Autor",
      type: "study" as const,
      status: "delivered" as const,
    },
    {
      name: "App Móvil React Native",
      url: "https://github.com/AJHernandezA",
      description:
        "App móvil para iOS y Android desarrollada durante el curso de la UNAM. CRUD con Firebase, navegación y notificaciones push.",
      tech: ["React Native", "Firebase", "Expo"],
      role: "Desarrollador",
      type: "study" as const,
      status: "delivered" as const,
    },
  ],
  education: [
    {
      degree: "Ingeniero Mecatrónico",
      institution: "Universidad Tecnológica de Bolívar",
      period: "2017 – 2023",
      type: "university" as const,
    },
    {
      degree: "Project Management",
      institution: "Universidad Tecnológica de Bolívar",
      period: "2020 – 2021",
      type: "course" as const,
    },
    {
      degree: "Desarrollo de Software",
      institution: "MinTIC Colombia",
      period: "2021",
      type: "course" as const,
    },
    {
      degree: "Desarrollo de Apps Móviles",
      institution: "UNAM México",
      period: "2020",
      type: "course" as const,
    },
  ],
};
