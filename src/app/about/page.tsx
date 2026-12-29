import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "О студии",
  description: "Подход ILYA WORK к дизайну, разработке и созданию цифровых продуктов.",
};

const principles = [
  ["Ясность", "Понятная цель, структура и сценарий использования."],
  ["Качество", "Внимание к деталям, доступности и скорости."],
  ["Ответственность", "Честная коммуникация и прозрачные решения."],
];

export default function AboutPage() {
  return (
    <>
      <SectionHeading
        eyebrow="ABOUT ILYA WORK"
        title={<>Меньше шума.<br /><span>Больше смысла.</span></>}
        description="Независимая digital-студия на пересечении дизайна, разработки и инженерного мышления."
      />
      <section className="section">
        <div className="shell about-layout">
          <p className="eyebrow" data-reveal>OUR MINDSET</p>
          <div data-reveal>
            <div className="about-copy">
              <p>
                ILYA WORK — студия цифровых решений. Мы превращаем идеи в
                понятные продукты: от первого прототипа до готового интерфейса
                и работающей логики.
              </p>
              <p>
                В основе подхода — сначала понять задачу, затем выбрать
                инструменты и только после этого писать код. Не добавляем
                сложность там, где можно сделать проще.
              </p>
            </div>
            <ul className="manifest-list">
              {principles.map(([title, description], index) => (
                <li key={title}>
                  <strong>0{index + 1} / {title}</strong>
                  <span>{description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
