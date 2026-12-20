export const portfolioData = {
  profile: {
    name: "Bryan Antonio Muñoz Quezada",
    role: "Ingeniero en Tecnologías de la Información con énfasis en Desarrollo Web y Marketing Digital",
    location: "Chichigalpa, Nicaragua",
    phone: "+505 5773 7230",
    email: "24phoenix99@gmail.com",
    summary:
      "Experiencia en desarrollo de aplicaciones web, móviles y de escritorio, gestión de bases de datos, soporte técnico e infraestructura de redes. Conocimientos en automatización de procesos e integración de herramientas de inteligencia artificial para mejorar flujos de trabajo.",
    links: {
      facebook: "https://www.facebook.com/profile.php?id=61581026972772",
      github: "https://github.com/Spectrum-Dark",
      tiktok: "https://www.tiktok.com/@24bryan99?lang=es",
      cvUrl: "/Curriculum%20Vitae.pdf",
    },
  },

  projects: [
    {
      id: "phoenix-manager",
      title: "Phoenix Manager",
      year: "2026",
      category: "Aplicación web y móvil",
      stack: ["React", "Vite", "Firebase Realtime Database", "PWA", "Android"],
      problem:
        "Aplicación para administrar clientes y solicitudes de recarga de juegos, con seguimiento de estados y consulta de movimientos.",
      highlights: [
        "Flujos diferenciados para clientes y administración, con registro e inicio de sesión.",
        "Gestión de perfiles, solicitudes y movimientos mediante Firebase Realtime Database.",
        "Interfaz adaptable con capacidades PWA y distribución para Android.",
      ],
      repoUrl: "",
      demoUrl: "https://phoenix-manager-dun.vercel.app/",
    },
    {
      id: "inventario-repuestos",
      title:
        "Sistema de Control de Inventario y Facturación de Repuestos de Vehículos",
      year: "2026",
      subtitle: "Proyecto de titulación",
      category: "Web Full-Stack",
      stack: ["React", "Vite", "Laravel 13", "MySQL", "RESTful API"],
      problem:
        "Sistema web integral para gestionar existencias, compatibilidad de repuestos por vehículo y facturación en distintos formatos, con trazabilidad de movimientos.",
      highlights: [
        "Esquema MySQL normalizado en 3FN (18 tablas) con validación de compatibilidad pieza-vehículo.",
        "Implementación de kardex y control de acceso basado en roles (RBAC), con funciones de respaldo y restauración de la base de datos.",
        "Generación de documentos PDF, comprobantes térmicos de 58 mm y 80 mm, y archivos Excel.",
      ],
      repoUrl: "",
      demoUrl: "",
    },
    {
      id: "control-horarios",
      title: "Sistema Automatizado de Control de Horarios de Clases",
      year: "2019–2020",
      category: "Escritorio",
      stack: ["C#", "Windows Forms", "SQL Server"],
      problem:
        "Aplicación de escritorio para administrar horarios académicos y facilitar la consulta de asignaciones.",
      highlights: [
        "Aplicación de escritorio conectada a SQL Server para gestión de horarios y consultas.",
      ],
      repoUrl: "",
      demoUrl: "",
    },
    {
      id: "rally-unan-leon",
      title: "Participación en el Rally de Innovación de UNAN León",
      year: "2024",
      category: "Trabajo Interdisciplinario",
      stack: ["Arquitectura Web", "APIs RESTful", "Trabajo en Equipo"],
      problem:
        "Colaboración en un equipo multidisciplinario para desarrollar y presentar una propuesta tecnológica durante una competencia de innovación.",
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
    deployment: [
      "DigitalOcean",
      "Vercel",
      "Cloudflare",
      "Despliegue de aplicaciones web",
    ],
    languagesAndCommunication: ["Español", "Inglés técnico"],
    infrastructure: [
      "Cableado estructurado UTP (RJ45)",
      "Configuración básica de routers",
      "Mantenimiento de equipos informáticos",
    ],
    automationAndAi: [
      "Automatización de procesos",
      "Integración de herramientas de IA",
      "Productividad técnica",
    ],
  },

  education: [
    {
      institution: "Universidad Nacional Autónoma de Nicaragua (UNAN-León)",
      degree: "Ingeniería en Tecnologías de la Información",
      status: "Ingeniero titulado",
      period: "",
    },
    {
      institution:
        "INATEC, Centro Técnico Rolando Rodríguez González (Chichigalpa)",
      degree: "Técnico Especialista en Programación",
      status: "Titulado",
      period: "2020",
    },
    {
      institution: "INATEC, INTAE Rolando Rodríguez González (Chichigalpa)",
      degree: "Operador de Microcomputadora",
      status: "Formación técnica",
      period: "2014",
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
      title:
        "Primer lugar en Innovación Tecnológica, II Rally Nacional Nicaragua Innova",
      issuer: "UNAN-León",
      date: "24 de agosto de 2024",
    },
    {
      title:
        "Participación en el II Rally Nacional de Innovación Nicaragua Innova",
      issuer: "UNAN-León",
      date: "24 de agosto de 2024",
    },
    {
      title:
        "Reconocimiento por participación destacada en Nicaragua Innova 2024",
      issuer: "Comisión Nacional de Economía Creativa",
      date: "25 de agosto de 2024",
    },
    {
      title:
        "Reconocimiento en la II Jornada Nacional de Innovación y Tecnología (INNOVATEC)",
      issuer: "INATEC",
      date: "11 de noviembre de 2020",
    },
    {
      title:
        "Reconocimiento en la I Jornada Nacional de Innovación y Tecnología (INNOVATEC)",
      issuer: "INATEC",
      date: "30 de noviembre de 2019",
    },
    {
      title: "Curso de Operador de Microcomputadora, 180 horas",
      issuer: "INATEC, Centro Técnico Rolando Rodríguez González",
      date: "19 de agosto de 2014",
    },
  ],
};
