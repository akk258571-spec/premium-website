import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Услуги",
  description: "Веб-разработка, Telegram-боты и Python-решения от ILYA WORK.",
};

const steps = [
  ["01", "Погружение", "Разбираем задачу, аудиторию, ограничения и критерии готовности."],
  ["02", "План и дизайн", "Согласуем структуру, визуальное направление и технический подход."],
  ["03", "Разработка", "Собираем продукт, проверяем ключевые сценарии и адаптивность."],
  ["04", "Передача", "Готовим проект к запуску и объясняем, как с ним работать."],
];

export default function ServicesPage() {
  return (
    <>
      <SectionHeading
        eyebrow="WHAT WE DO"
        title={<>Digital tools.<br /><span>Real purpose.</span></>}
        description="Три направления разработки. Один принцип: технологии должны решать конкретную задачу."
      />
      <section className="section">
        <div className="shell">
          <div className="service-grid">
            {services.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        </div>
      </section>
      <section className="section principles-section">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">HOW WE WORK</p>
              <h2>От идеи<br /><span>до запуска.</span></h2>
            </div>
            <p>У каждого этапа есть понятная цель и результат — без лишних кругов и туманных обещаний.</p>
          </div>
          <ol className="process-list">
            {steps.map(([number, title, text]) => (
              <li key={number} data-reveal>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
