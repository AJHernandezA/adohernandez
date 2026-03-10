export const CONTENT = {
  hero: {
    badge: "Disponible para proyectos",
    name: "Adolfo Hernandez",
    title: "Senior Engineer & AI Consultant",
    description:
      "Construyo aplicaciones web escalables con React/Next.js y Node.js, e integro IA donde tiene impacto real. +5 años en Mercado Libre.",
    cta: {
      primary: "Ver servicios",
      secondary: "Hablar por WhatsApp",
    },
  },
  stats: [
    {
      value: "5+",
      label: "Años Frontend",
      detail: "React · Next.js · TypeScript",
    },
    { value: "2+", label: "Años Backend", detail: "Node.js · Express · Java" },
    { value: "4 años", label: "Mercado Libre", detail: "SDE → Senior SDE" },
    {
      value: "15+",
      label: "Proyectos entregados",
      detail: "Web, IA, Automatización",
    },
    {
      value: "10+",
      label: "Integraciones IA",
      detail: "OpenAI · LangChain · NLP",
    },
    {
      value: "2021",
      label: "Desde el año",
      detail: "Primer trabajo profesional",
    },
  ],
  services: {
    title: "Servicios",
    subtitle: "Desarrollo web, aplicaciones y soluciones de IA a medida",
    categories: [
      { id: "web", label: "Desarrollo Web" },
      { id: "development", label: "Integración IA" },
      { id: "automation", label: "Automatización" },
      { id: "consulting", label: "Consultoría" },
      { id: "mentoring", label: "Mentoring" },
    ],
  },
  howItWorks: {
    title: "Cómo trabajo",
    subtitle: "Un proceso claro, transparente y orientado a resultados",
    steps: [
      {
        number: "01",
        title: "Contacto inicial",
        description:
          "Me cuentas tu proyecto por WhatsApp o email. Sin formularios largos.",
      },
      {
        number: "02",
        title: "Diagnóstico",
        description:
          "Analizo tu situación actual, objetivos y oportunidades de IA.",
      },
      {
        number: "03",
        title: "Propuesta",
        description:
          "Entrego una propuesta técnica detallada con alcance, entregables y precio.",
      },
      {
        number: "04",
        title: "Ejecución",
        description:
          "Desarrollo iterativo con updates constantes hasta el resultado final.",
      },
    ],
  },
  projects: {
    title: "Proyectos",
    subtitle: "Proyectos construidos y aprendizajes documentados",
  },
  pricing: {
    title: "Precios",
    subtitle: "Sin letra pequeña. Sin sorpresas.",
    note: "¿Proyecto especial? Hablemos y armo una propuesta a medida.",
  },
  techStack: {
    title: "Stack tecnológico",
    subtitle: "Las herramientas con las que construyo",
    categories: [
      {
        name: "Frontend",
        techs: ["React", "Next.js", "TypeScript", "TailwindCSS"],
      },
      {
        name: "Backend",
        techs: ["Node.js", "Express.js", "Java", "Python"],
      },
      {
        name: "IA & ML",
        techs: ["OpenAI API", "LangChain", "Pinecone", "Hugging Face"],
      },
      {
        name: "Infra",
        techs: ["AWS", "Vercel", "Docker", "n8n"],
      },
    ],
  },
  whatsappCta: {
    title: "¿Listo para llevar tu empresa al siguiente nivel?",
    subtitle: "Cuéntame tu proyecto. Primera consulta sin costo.",
    button: "Hablar con Adolfo",
    note: "Respondo en menos de 24 horas",
  },
  contact: {
    title: "Contacto",
    subtitle: "¿Prefieres escribirme? Completa el formulario.",
  },
  footer: {
    tagline: "Construyendo el futuro con IA.",
    copyright: `© ${new Date().getFullYear()} Adolfo Hernandez Aponte. Todos los derechos reservados.`,
  },
  navbar: {
    links: [
      { label: "Servicios", href: "#servicios" },
      { label: "Proyectos", href: "#proyectos" },
      { label: "Precios", href: "#precios" },
      { label: "Contacto", href: "#contacto" },
    ],
    cta: "Trabajar juntos",
  },
} as const;
