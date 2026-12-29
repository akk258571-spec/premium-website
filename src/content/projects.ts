export type ProjectConcept = {
  id: string;
  title: string;
  category: string;
  label: string;
  description: string;
  tags: readonly string[];
  visual: "studio" | "bot" | "python";
};

export const projects: readonly ProjectConcept[] = [
  {
    id: "studio",
    title: "ILYA WORK — digital studio",
    category: "Web / Creative direction",
    label: "Собственный проект · в разработке",
    description:
      "Экспериментальная витрина студии с 3D-сценой, системой страниц и формой проектных заявок.",
    tags: ["Next.js", "React Three Fiber", "GSAP"],
    visual: "studio",
  },
  {
    id: "telegram-flow",
    title: "Telegram workflow",
    category: "Bot / Product concept",
    label: "Концепт · демо",
    description:
      "Демонстрационная концепция бота для сбора заявок, отправки статусов и упрощения общения с клиентом.",
    tags: ["Python", "Telegram", "SQLite"],
    visual: "bot",
  },
  {
    id: "python-tools",
    title: "Python toolkit",
    category: "Automation / Concept",
    label: "Концепт · демо",
    description:
      "Концепция набора небольших инструментов для автоматизации рутинных операций и интеграции API.",
    tags: ["Python", "API", "Automation"],
    visual: "python",
  },
] as const;
