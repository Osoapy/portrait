import type { Text } from "../i18n";

export type Project = {
  id: string;
  title: Text;
  description: Text;
  stack: Text[];
  team: Text;
  url?: string;
  image?: string;
};
export const projects: Project[] = [
  {
    id: "fapesq",
    title: { pt: "Produto educacional FAPESQ", en: "FAPESQ educational product" },
    description: {
      pt: "Material educacional desenvolvido com React e SCSS para apresentar redes neurais de forma acessível.",
      en: "Educational material built with React and SCSS to present neural networks in an accessible way.",
    },
    stack: ["React", "SCSS", { pt: "Redes neurais", en: "Neural networks" }, { pt: "Educação", en: "Education" }],
    team: "João Gabriel",
    url: "https://github.com/Osoapy/produto-educacional-fapesq",
  },
  {
    id: "tutu",
    title: { pt: "Portfólio Tutu", en: "Tutu portfolio" },
    description: {
      pt: "Portfólio web para a artista Tutu, com apresentação dos seus trabalhos e identidade visual própria.",
      en: "Web portfolio for the artist Tutu, showcasing the artist's work with its own visual identity.",
    },
    stack: ["React", "TypeScript"],
    team: "João Gabriel",
    url: "https://github.com/Osoapy/portfolio-tutu",
  },
  {
    id: "adventure",
    title: "Adventure Beyond Limits",
    description: {
      pt: "Aplicação para organizar treinadores e montar equipes Pokémon.",
      en: "App to organize trainers and build Pokémon teams.",
    },
    stack: ["React", "JavaScript", "Sass", "Firebase"],
    team: "João Gabriel",
    url: "https://github.com/Osoapy/adventure-beyond-limits-react",
  },
  {
    id: "login-analysis",
    title: { pt: "Análise de logins", en: "Login analysis" },
    description: {
      pt: "Análise de registros de login para distinguir tentativas de ataque, com preparação de dados e classificação usando Random Forest.",
      en: "Analysis of login records to tell attack attempts apart, with data preparation and Random Forest classification.",
    },
    stack: ["Python", "Pandas", "scikit-learn"],
    team: "João Gabriel",
    url: "https://github.com/Osoapy/neural-network-login-analysis",
  },
  {
    id: "cartpole",
    title: { pt: "DQN para CartPole", en: "DQN for CartPole" },
    description: {
      pt: "Agente de aprendizado por reforço com rede DQN para resolver o desafio CartPole.",
      en: "Reinforcement learning agent with a DQN network to solve the CartPole challenge.",
    },
    stack: ["Python", "PyTorch", "Gymnasium", "DQN"],
    team: "João Gabriel",
    url: "https://github.com/Osoapy/deep-q-leaning-cartpole-approach",
  },
  {
    id: "mountaincar",
    title: { pt: "PPO para MountainCar", en: "PPO for MountainCar" },
    description: {
      pt: "Treinamento de um agente para MountainCar com PPO, ajuste de recompensa e busca de hiperparâmetros.",
      en: "Training an agent for MountainCar with PPO, reward shaping and hyperparameter search.",
    },
    stack: ["Python", "Gymnasium", "Stable-Baselines3", "PPO"],
    team: "João Gabriel",
    url: "https://github.com/Osoapy/deep-q-network-mountaincar-approach",
  },
  {
    id: "lua",
    title: { pt: "Compilador Online de Lua", en: "Online Lua Compiler" },
    description: {
      pt: "Criado para otimizar o tempo durante o minicurso Desvendando Lua: Conceito, Sintaxe e Aplicações.",
      en: "Built to save time during the short course Desvendando Lua (Unraveling Lua): Concepts, Syntax and Applications.",
    },
    stack: ["Lua"],
    team: { pt: "João Gabriel, Emanuel Franklyn, Hugo e Leonardo", en: "João Gabriel, Emanuel Franklyn, Hugo and Leonardo" },
    url: "https://github.com/Osoapy/Desvendando-Lua",
  },
  {
    id: "flies",
    title: "Flies And Food",
    description: {
      pt: "Uma rede neural artificial em Lua, apresentada com LÖVE2D. Usa aleatoriedade, pesos e algoritmos geracionais para adaptar moscas à busca por comida.",
      en: "An artificial neural network in Lua, rendered with LÖVE2D. It uses randomness, weights and generational algorithms to teach flies to search for food.",
    },
    stack: ["Lua", "LÖVE2D", { pt: "Redes neurais", en: "Neural networks" }],
    team: "João Gabriel",
    url: "https://github.com/Osoapy/love2d-artificial-neural-network-flies-and-food",
  },
  {
    id: "watchlist",
    title: "LÖVE2D Watchlist",
    description: {
      pt: "Projeto para a cadeira de POO que usa Lua e LÖVE2D para encapsulamento e armazenamento de dados em um CRUD de três entidades.",
      en: "Object-oriented programming course project using Lua and LÖVE2D for encapsulation and data storage in a three-entity CRUD.",
    },
    stack: ["Lua", "LÖVE2D", { pt: "POO", en: "OOP" }, "CRUD"],
    team: "João Gabriel",
    url: "https://github.com/Osoapy/Love2d-Watchlist-CRUD",
  },
];
