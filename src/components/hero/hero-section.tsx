"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HeroVisual } from "./hero-visual";

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Independent digital studio</p>
          <h1 id="hero-title">
            LET’S MAKE
            <br />
            <span>IT MATTER.</span>
          </h1>
          <p className="hero-description">
            Создаём сайты, Telegram-ботов и Python-решения, которыми удобно
            пользоваться. Сильная идея, выразительный дизайн и надёжный код —
            в одном продукте.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contact">
              Обсудить проект <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="text-link" href="/services">
              Что мы делаем
            </Link>
          </div>
          <div className="hero-tags" aria-label="Направления работы">
            <span>WEB DEVELOPMENT</span>
            <span>TELEGRAM</span>
            <span>PYTHON</span>
          </div>
        </div>

        <div className="hero-visual-wrap" aria-label="Анимированная металлическая цепь">
          <HeroVisual />
          <div className="hero-visual-index" aria-hidden="true">01 / 03</div>
        </div>

        <div className="hero-specimen" aria-hidden="true">
          <div className="hero-specimen-art">✳</div>
          <div className="hero-specimen-name">ILYA WORK</div>
          <div className="hero-specimen-caption">DIGITAL STUDIO / 2026</div>
        </div>
      </div>
      <div className="shell hero-bottom">
        <span><ArrowDown size={14} aria-hidden="true" /> SCROLL TO EXPLORE</span>
        <span>IDEA → DESIGN → ENGINEERING</span>
      </div>
    </section>
  );
}
