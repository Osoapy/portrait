import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "pt" | "en";
/** Texto igual nos dois idiomas (string) ou traduzido ({ pt, en }). */
export type Text = string | { pt: string; en: string };

export const tr = (text: Text, lang: Lang) => (typeof text === "string" ? text : text[lang]);

const STORAGE_KEY = "joao-portfolio-lang";

export const ui = {
  pt: {
    htmlLang: "pt-BR",
    locale: "pt-BR",
    documentTitle: "João Gabriel - Desenvolvedor fullstack",
    tabs: { about: "sobre mim", experience: "experiência", projects: "projetos", education: "formação", contact: "contato" },
    navLabel: "Seções do currículo",
    switchLang: "VERSÃO INGLÊS",
    switchLangTitle: "Mudar o site para inglês",
    resume: "CURRÍCULO / PDF ↗",
    resumeTitle: "Abrir meu currículo em outra aba",
    whatsappMessage: "Olá, João! Vi seu portfólio e gostaria de conversar sobre um projeto ou oportunidade.",
    window: { restore: "Restaurar", minimize: "Minimizar", exitFullscreen: "Sair da tela cheia de", maximize: "Maximizar", close: "Fechar" },
    error: {
      label: (title: string) => `Erro ao fechar ${title}`,
      bar: "Erro do sistema",
      close: "Fechar erro",
      heading: (title: string) => `Não foi possível fechar ${title}.`,
      body: "Esta janela faz parte do meu portfólio. Você pode minimizá-la ou continuar explorando!",
    },
    reminder: {
      bar: "Uma mensagem para você",
      close: "Fechar aviso",
      heading: "Você voltou!",
      body: "Gostou de algum projeto? Entre em contato comigo! Vou adorar saber da sua ideia.",
      later: "Agora não",
      contact: "Entrar em contato",
      status: "João Gabriel - Portfólio pessoal",
    },
    explorer: {
      my: "meus",
      projects: "projetos",
      collection: "coleção",
      intro: "Projetos de software e ideias que ganharam forma. Escolha uma pasta para ler mais.",
      file: "ARQUIVO",
      stack: "Tecnologias:",
      team: "Equipe:",
      open: "abrir projeto ↗",
      noLink: "Link público indisponível.",
      choose: "Escolha um projeto",
    },
    form: {
      window: "Nova mensagem",
      to: "Para",
      label: "Enviar mensagem",
      name: "Seu nome",
      namePlaceholder: "Como posso te chamar?",
      email: "Seu e-mail",
      emailPlaceholder: "voce@exemplo.com",
      message: "Mensagem",
      messagePlaceholder: "Me conte sobre sua ideia ou oportunidade…",
      sending: "Enviando…",
      send: "Enviar mensagem ↗",
      success: "Mensagem encaminhada! Obrigado por entrar em contato.",
      errorBefore: "Não consegui confirmar o envio. Sua mensagem continua aqui para tentar novamente. Você também pode ",
      errorLink: "me escrever por e-mail",
    },
    desktop: { files: "meus arquivos", contact: "contato" },
    hero: { title: "PORTFÓLIO", by: "por João Gabriel Vieira Silva", version: "versão" },
    about: { title1: "sobre", title2: "mim!", skills: "HABILIDADES", photoAlt: "Foto de João Gabriel" },
    socials: { linkedin: "LinkedIn / João Gabriel ↗", email: "enviar e-mail ↗", whatsapp: "conversar no WhatsApp ↗" },
    experience: {
      divider: "experiência profissional",
      code: "01 / HISTÓRICO",
      title1: "onde",
      title2: "trabalhei.",
      intro: "Experiências em desenvolvimento de software e equipes multidisciplinares.",
    },
    projectsDivider: (count: number) => `${count} projetos`,
    education: {
      divider: "formação & conquistas",
      code: "02 / CONHECIMENTO",
      title1: "onde",
      title2: "estudei.",
      intro: "Formação acadêmica, ensino e outras atividades.",
      extras: "CURSOS & CONQUISTAS",
      languages: "IDIOMAS",
    },
    contact: {
      divider: "vamos conversar",
      code: "03 / FALE COMIGO",
      title1: "vamos",
      title2: "conversar?",
      intro: "Para projetos, oportunidades ou só para trocar ideias:",
      resume: "Currículo / PDF ↗",
    },
    footer: { motto: "aprendendo a ser a mudança", top: "↑ voltar ao topo" },
  },
  en: {
    htmlLang: "en",
    locale: "en-US",
    documentTitle: "João Gabriel - Fullstack developer",
    tabs: { about: "about me", experience: "experience", projects: "projects", education: "education", contact: "contact" },
    navLabel: "Résumé sections",
    switchLang: "PORTUGUESE VERSION",
    switchLangTitle: "Switch the site to Portuguese",
    resume: "RÉSUMÉ / PDF ↗",
    resumeTitle: "Open my résumé in a new tab",
    whatsappMessage: "Hi, João! I saw your portfolio and would like to talk about a project or opportunity.",
    window: { restore: "Restore", minimize: "Minimize", exitFullscreen: "Exit full screen for", maximize: "Maximize", close: "Close" },
    error: {
      label: (title: string) => `Error closing ${title}`,
      bar: "System error",
      close: "Close error",
      heading: (title: string) => `Could not close ${title}.`,
      body: "This window is part of my portfolio. You can minimize it or keep exploring!",
    },
    reminder: {
      bar: "A message for you",
      close: "Close notice",
      heading: "You're back!",
      body: "Liked any of my projects? Get in touch! I'd love to hear about your idea.",
      later: "Not now",
      contact: "Get in touch",
      status: "João Gabriel - Personal portfolio",
    },
    explorer: {
      my: "my",
      projects: "projects",
      collection: "collection",
      intro: "Software projects and ideas that took shape. Pick a folder to read more.",
      file: "FILE",
      stack: "Tech:",
      team: "Team:",
      open: "open project ↗",
      noLink: "Public link unavailable.",
      choose: "Choose a project",
    },
    form: {
      window: "New message",
      to: "To",
      label: "Send message",
      name: "Your name",
      namePlaceholder: "What should I call you?",
      email: "Your e-mail",
      emailPlaceholder: "you@example.com",
      message: "Message",
      messagePlaceholder: "Tell me about your idea or opportunity…",
      sending: "Sending…",
      send: "Send message ↗",
      success: "Message sent! Thanks for getting in touch.",
      errorBefore: "I couldn't confirm your message was sent. It's still here so you can try again. You can also ",
      errorLink: "e-mail me directly",
    },
    desktop: { files: "my files", contact: "contact" },
    hero: { title: "PORTFOLIO", by: "by João Gabriel Vieira Silva", version: "version" },
    about: { title1: "about", title2: "me!", skills: "SKILLS", photoAlt: "Photo of João Gabriel" },
    socials: { linkedin: "LinkedIn / João Gabriel ↗", email: "send an e-mail ↗", whatsapp: "chat on WhatsApp ↗" },
    experience: {
      divider: "work experience",
      code: "01 / HISTORY",
      title1: "where",
      title2: "I've worked.",
      intro: "Experience in software development and multidisciplinary teams.",
    },
    projectsDivider: (count: number) => `${count} projects`,
    education: {
      divider: "education & achievements",
      code: "02 / KNOWLEDGE",
      title1: "where",
      title2: "I studied.",
      intro: "Academic background, teaching and other activities.",
      extras: "COURSES & ACHIEVEMENTS",
      languages: "LANGUAGES",
    },
    contact: {
      divider: "let's talk",
      code: "03 / TALK TO ME",
      title1: "let's",
      title2: "talk?",
      intro: "For projects, opportunities or just to share ideas:",
      resume: "Résumé / PDF ↗",
    },
    footer: { motto: "learning to be the change", top: "↑ back to top" },
  },
};

type LangContextValue = {
  lang: Lang;
  toggleLang: () => void;
  t: (text: Text) => string;
  ui: (typeof ui)["pt"];
};

const LangContext = createContext<LangContextValue | null>(null);

function initialLang(): Lang {
  // O link com ?lang=en (ou ?lang=pt) tem prioridade sobre a escolha salva.
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "pt" || fromUrl === "en") return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    /* storage indisponível: usa o padrão */
  }
  return "pt";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = ui[lang].htmlLang;
    document.title = ui[lang].documentTitle;
    // Mantém a URL em sincronia: inglês ganha ?lang=en, português fica sem parâmetro.
    const url = new URL(window.location.href);
    if (lang === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    window.history.replaceState(window.history.state, "", url);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignora */
    }
  }, [lang]);

  const value: LangContextValue = {
    lang,
    toggleLang: () => setLang((current) => (current === "pt" ? "en" : "pt")),
    t: (text) => tr(text, lang),
    ui: ui[lang],
  };
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const value = useContext(LangContext);
  if (!value) throw new Error("useLang precisa estar dentro de LangProvider");
  return value;
}
