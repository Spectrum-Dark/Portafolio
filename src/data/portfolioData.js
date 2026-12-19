export const portfolioData = {
  profile: {
    name: "Bryan Antonio Muñoz Quezada",
    role: "Ingeniero en Tecnologías de la Información (en proceso de titulación) | Desarrollador Full-Stack & Analista Técnico-Funcional",
    location: "Chichigalpa, Nicaragua",
    phone: "+505 5773 7230",
    email: "24phoenix99@gmail.com",
    summary:
      "Desarrollador de aplicaciones web, móviles y de escritorio con base sólida en bases de datos, APIs RESTful, soporte técnico y redes informáticas. Orientado a construir soluciones mantenibles y documentar reglas de negocio.",
    links: {
      facebook: "https://www.facebook.com/profile.php?id=61581026972772",
      github: "https://github.com/Spectrum-Dark",
      tiktok: "https://www.tiktok.com/@24bryan99?lang=es",
      cvUrl: "/Curriculum%20Vitae.pdf",
    },
  },

  projects: [
    {
      id: "inventario-repuestos",
      title:
        "Sistema de Control de Inventario y Facturación de Repuestos de Vehículos",
      year: "2026",
      category: "Web Full-Stack",
      stack: ["React", "Vite", "Laravel 13", "MySQL", "RESTful API"],
      problem:
        "Controlar existencias, compatibilidad de piezas por vehículo y facturación multi-formato sin perder trazabilidad de movimientos.",
      highlights: [
        "Esquema MySQL normalizado en 3FN (18 tablas) con validación de compatibilidad pieza-vehículo.",
        "Auditoría kardex automatizada, RBAC y respaldos/restauración SQL en tiempo real.",
        "Exportación multi-formato: PDF carta, tickets térmicos (58 mm y 80 mm) y Excel.",
      ],
      repoUrl: "",
      demoUrl: "",
    },
    {
      id: "control-horarios",
      title: "Sistema Automatizado de Control de Horarios de Clases",
      year: "2025",
      category: "Escritorio",
      stack: ["C#", "Windows Forms", "SQL Server"],
      problem:
        "Organizar y consultar asignaciones académicas evitando solapamientos de aulas y docentes.",
      highlights: [
        "Aplicación de escritorio conectada a SQL Server para gestión de horarios y consultas.",
      ],
      repoUrl: "",
      demoUrl: "",
    },
    {
      id: "rally-unan-leon",
      title: "Participación en el Rally de Innovación - UNAN-León",
      year: "2024",
      category: "Trabajo Interdisciplinario",
      stack: ["Arquitectura Web", "APIs RESTful", "Trabajo en Equipo"],
      problem:
        "Prototipar y defender una solución de software bajo restricción de tiempo en equipo multidisciplinario.",
      highlights: [
        "Primer lugar en la categoría Innovación Tecnológica del II Rally Nacional Nicaragua Innova.",
        "Reconocimientos por participación en el rally y en su segunda edición nacional.",
      ],
      repoUrl: "",
      demoUrl: "",
    },
  ],

  experience: [
    {
      id: "alcaldia-municipal",
      organization: "Alcaldía Municipal",
      role: "Área de Informática | Soporte Técnico",
      period: "2 meses",
      responsibilities: [
        "Mantenimiento de equipos de cómputo, instalación y configuración de software institucional.",
        "Instalación y configuración de impresoras por red y USB.",
        "Cableado estructurado UTP con conectores RJ45.",
        "Configuración básica de routers y control de acceso a red interna mediante filtrado MAC.",
      ],
    },
  ],

  skills: {
    languages: ["C", "C#", "JavaScript", "PHP", "Java"],
    mobile: ["Kotlin", "Flutter"],
    frameworks: ["React", "Vite", "Laravel 13"],
    databases: ["MySQL", "SQL Server", "SQLite", "Firebase", "Supabase"],
    toolingAndApis: ["Git", "GitHub", "APIs RESTful"],
    infrastructure: [
      "Cableado estructurado UTP (RJ45)",
      "Configuración básica de routers",
      "Mantenimiento de equipos informáticos",
    ],
  },

  education: [
    {
      institution: "Universidad Nacional Autónoma de Nicaragua (UNAN-León)",
      degree: "Ingeniería en Tecnologías de la Información",
      status: "En proceso de titulación",
      period: "",
    },
    {
      institution:
        "INATEC - Centro Técnico Rolando Rodríguez González (Chichigalpa)",
      degree: "Técnico Especialista en Programación",
      status: "Titulado",
      period: "2020",
    },
    {
      institution: "Educación Secundaria",
      degree: "Bachiller en Ciencias y Letras",
      status: "Completado",
      period: "2017",
    },
  ],

  certifications: [
    {
      title: "Primer lugar - Innovación Tecnológica, II Rally Nacional Nicaragua Innova",
      issuer: "UNAN-León",
      date: "24 de agosto de 2024",
    },
    {
      title: "Participación - II Rally Nacional de Innovación Nicaragua Innova",
      issuer: "UNAN-León",
      date: "24 de agosto de 2024",
    },
    {
      title: "Reconocimiento por participación destacada - Nicaragua Innova 2024",
      issuer: "Comisión Nacional de Economía Creativa",
      date: "25 de agosto de 2024",
    },
    {
      title: "Reconocimiento - II Jornada Nacional de Innovación y Tecnología (INNOVATEC)",
      issuer: "INATEC",
      date: "11 de noviembre de 2020",
    },
    {
      title: "Reconocimiento - I Jornada Nacional de Innovación y Tecnología (INNOVATEC)",
      issuer: "INATEC",
      date: "30 de noviembre de 2019",
    },
    {
      title: "Curso de Operador de Microcomputadora - 180 horas",
      issuer: "INATEC, Centro Técnico Rolando Rodríguez González",
      date: "19 de agosto de 2014",
    },
  ],
};
