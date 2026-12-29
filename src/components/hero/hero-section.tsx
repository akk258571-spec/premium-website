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
            MAKE IT
            <br />
            <span>MATTER.</span>
          </h1>
          <p className="hero-description">
            Создаём цифровые продукты, которые соединяют сильную идею,
            продуманный дизайн и надёжную инженерию.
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

        <div className="hero-visual-wrap" aria-label="Абстрактная 3D-композиция">
          <HeroVisual />
          <div className="hero-visual-index" aria-hidden="true">01 / 03</div>
        </div>
      </div>
      <div className="shell hero-bottom">
        <span><ArrowDown size={14} aria-hidden="true" /> SCROLL TO EXPLORE</span>
        <span>IDEA → DESIGN → ENGINEERING</span>
      </div>
    </section>
  );
}
