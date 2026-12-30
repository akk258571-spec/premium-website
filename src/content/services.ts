import { Bot, Code2, Terminal } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Service = {
  id: string;
  title: string;
  description: string;
  tags: readonly string[];
  icon: LucideIcon;
};

export const services: readonly Service[] = [
  {
    id: "web",
    title: "Веб-разработка",
    description:
      "Быстрые адаптивные сайты с ясной структурой, выразительным интерфейсом и технической SEO-основой.",
    tags: ["Next.js", "TypeScript", "UI / UX"],
    icon: Code2,
  },
  {
    id: "telegram",
    title: "Telegram-боты",
    description:
      "Боты для заявок, поддержки и внутренних процессов: понятные сценарии, интеграции и инструменты управления.",
    tags: ["Python", "Telegram Bot API", "SQLite"],
    icon: Bot,
  },
  {
    id: "python",
    title: "Python-решения",
    description:
      "Утилиты, автоматизация повторяющихся задач и интеграции между сервисами с аккуратной обработкой ошибок.",
    tags: ["Python", "APIs", "Automation"],
    icon: Terminal,
  },
] as const;
