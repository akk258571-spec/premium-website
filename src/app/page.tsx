import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroSection } from "@/components/hero/hero-section";

const principles = [
  {
    number: "01",
    title: "Сначала смысл",
    text: "Разбираемся в задаче и цели продукта до того, как выбирать технологии.",
  },
  {
    number: "02",
    title: "Дизайн с характером",
    text: "Создаём ясные интерфейсы с собственной визуальной системой и вниманием к деталям.",
  },
  {
    number: "03",
    title: "Инженерия без компромиссов",
    text: "Пишем поддерживаемый код, думаем о скорости, безопасности и мобильных устройствах.",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="section intro-section">
        <div className="shell intro-grid">
          <p className="eyebrow" data-reveal>WHAT WE BELIEVE</p>
          <div data-reveal>
            <h2>Цифровой продукт —<br />это больше, чем <span>код.</span></h2>
            <p className="intro-copy">
              Хорошая разработка начинается с понимания людей и задачи.
              Мы соединяем дизайн, технологии и аккуратную реализацию,
              чтобы идея стала понятным и полезным продуктом.
            </p>
            <Link href="/about" className="text-link">
              Больше о студии <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section principles-section">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">OUR APPROACH</p>
              <h2>Три опоры<br /><span>каждого проекта.</span></h2>
            </div>
            <p>Не гонимся за эффектами ради эффектов. Каждое решение должно работать на результат.</p>
          </div>
          <div className="principles-grid">
            {principles.map((item) => (
              <article className="principle-card" key={item.number} data-reveal>
                <span className="principle-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-contact">
        <div className="shell home-contact-inner" data-reveal>
          <p className="eyebrow">HAVE A GOOD IDEA?</p>
          <h2>Начнём с <span>разговора.</span></h2>
          <Link href="/contact" className="button button-primary">
            Связаться со студией <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
