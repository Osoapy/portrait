import type { Text } from "../i18n";

export const profile = {
  name: "João Gabriel Vieira Silva",
  shortName: "João Gabriel",
  alias: "Bebel",
  role: { pt: "Desenvolvedor fullstack web e mobile", en: "Web and mobile fullstack developer" } as Text,
  location: { pt: "Paraíba, Brasil", en: "Paraíba, Brazil" } as Text,
  email: "joaogabriel61.cz@gmail.com",
  phone: "+55 (83) 99408-5691",
  github: "https://github.com/Osoapy",
  linkedin: "https://www.linkedin.com/in/joao-gabriel-vieira-silva",
  intro: {
    pt: "Sou um desenvolvedor fullstack com experiência em aplicações web e mobile. Trabalho com interfaces, APIs e soluções que transformam problemas em ferramentas úteis para as pessoas.",
    en: "I'm a fullstack developer with experience in web and mobile applications. I work with interfaces, APIs and solutions that turn problems into useful tools for people.",
  } as Text,
  education: [
    {
      title: { pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development" },
      institution: "IFPB - Campus Cajazeiras",
      period: "2026",
    },
    {
      title: { pt: "Engenharia Informática (graduação sanduíche)", en: "Computer Engineering (exchange program)" },
      institution: { pt: "Mondragon Unibertsitatea, Espanha", en: "Mondragon Unibertsitatea, Spain" },
      period: "2026",
    },
  ] as { title: Text; institution: Text; period: Text }[],
  languages: [
    { pt: "Português (nativo)", en: "Portuguese (native)" },
    { pt: "Inglês (avançado)", en: "English (advanced)" },
    { pt: "Espanhol (conversacional)", en: "Spanish (conversational)" },
  ] as Text[],
  skills: [
    {
      group: { pt: "Desenvolvimento", en: "Development" },
      items: [
        "React",
        "TypeScript",
        "CSS",
        "SCSS",
        "Node.js",
        "JavaScript",
        "Dart",
        "Flutter",
        "Python",
        "Kotlin",
        "Lua",
      ],
    },
    {
      group: { pt: "Ferramentas", en: "Tools" },
      items: ["Figma", "LÖVE2D", "VS Code", "VS", "IntelliJ", "FlutterFlow", "Obsidian", "Git", "GitHub", "Firebase"],
    },
  ] as { group: Text; items: string[] }[],
};

export const experience: { role: Text; company: string; period: Text; description: Text }[] = [
  {
    role: { pt: "Desenvolvedor Fullstack Júnior", en: "Junior Fullstack Developer" },
    company: "AM3 Soluções",
    period: { pt: "05/2026 - atual", en: "05/2026 - present" },
    description: {
      pt: "Desenvolvimento de sistemas web e mobile com Flutter, Dart e FlutterFlow; implementação de funcionalidades, prototipação de interfaces e controle de versão.",
      en: "Web and mobile systems development with Flutter, Dart and FlutterFlow; feature implementation, interface prototyping and version control.",
    },
  },
  {
    role: { pt: "Bolsista de Iniciação Científica", en: "Undergraduate Research Fellow" },
    company: "FAPESQ",
    period: "09/2025 - 02/2026",
    description: {
      pt: "Pesquisa em redes neurais artificiais durante a graduação sanduíche em Engenharia Informática na Espanha.",
      en: "Research on artificial neural networks during my Computer Engineering exchange program in Spain.",
    },
  },
  {
    role: { pt: "Pesquisador em Inteligência Artificial", en: "Artificial Intelligence Researcher" },
    company: "Mondragon Unibertsitatea",
    period: "09/2025 - 01/2026",
    description: {
      pt: "Projetos de inteligência artificial, análise de dados e soluções em Python para desafios propostos pela OpenAI.",
      en: "Artificial intelligence and data analysis projects, plus Python solutions for challenges proposed by OpenAI.",
    },
  },
  {
    role: { pt: "Diretor de Recursos Humanos", en: "Human Resources Director" },
    company: "Loopis Soluções Tecnológicas",
    period: "10/2023 - 06/2026",
    description: {
      pt: "Levantamento de requisitos, elaboração de documentos, gestão de equipes de desenvolvimento, análise de mercado e prospecção de clientes.",
      en: "Requirements gathering, documentation, development team management, market analysis and client prospecting.",
    },
  },
  {
    role: { pt: "Analista de Sistemas Estagiário", en: "Systems Analyst Intern" },
    company: "Infolight Tecnologia da Informação",
    period: "09/2024 - 06/2025",
    description: {
      pt: "Frontend com React, TypeScript e CSS; backend com Node.js, além de testes, automação, suporte ERP e XML.",
      en: "Frontend with React, TypeScript and CSS; backend with Node.js, plus testing, automation, ERP support and XML.",
    },
  },
  {
    role: { pt: "Auxiliar de Produção", en: "Production Assistant" },
    company: "Premium Brindes",
    period: "12/2022 - 02/2023",
    description: {
      pt: "Atendimento ao cliente, criação e vetorização de artes, serigrafia e produção de brindes personalizados.",
      en: "Customer service, artwork creation and vectorization, screen printing and production of custom promotional items.",
    },
  },
];

export const highlights: Text[] = [
  {
    pt: "Capacitação em Tecnologia da Interação: Parceria do SENAC e Pisada do Sertão",
    en: "Interaction Technology training: SENAC and Pisada do Sertão partnership",
  },
  {
    pt: "Capacitação em Sistemas Embarcados e Edge AI: Parceria do PNAAT e Ministério da Ciência, Tecnologia e Inovação",
    en: "Embedded Systems and Edge AI training: PNAAT and Brazilian Ministry of Science, Technology and Innovation partnership",
  },
  {
    pt: "Monitor voluntário de Algoritmos e Lógica de Programação",
    en: "Volunteer teaching assistant for Algorithms and Programming Logic",
  },
  {
    pt: "Professor do minicurso Desvendando Lua: do básico às APIs",
    en: "Instructor of the short course Desvendando Lua (Unraveling Lua): from basics to APIs",
  },
  {
    pt: "2º lugar no Ideathon Startup Day 2026 (Sebrae Startups)",
    en: "2nd place at Ideathon Startup Day 2026 (Sebrae Startups)",
  },
  {
    pt: "2º lugar no Hackathon do IV SertãoComp (IFPB/Cajazeiras)",
    en: "2nd place at the IV SertãoComp Hackathon (IFPB/Cajazeiras)",
  },
];
