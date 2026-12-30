import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Контакт",
  description: "Расскажите о задаче — обсудим проект с ILYA WORK.",
};

export default function ContactPage() {
  return (
    <>
      <SectionHeading
        eyebrow="LET'S TALK"
        title={<>Tell us<br /><span>what matters.</span></>}
        description="Расскажите о своей идее. Начнём с задачи, обсудим возможное решение и следующий шаг."
      />
      <section className="section">
        <div className="shell contact-grid">
          <aside className="contact-aside" data-reveal>
            <p className="eyebrow">PROJECT ENQUIRY</p>
            <h2>Хороший проект начинается с <span>вопроса.</span></h2>
            <p>
              Заполните форму — мы получим описание задачи и сможем предметно
              обсудить объём работ. Не отправляйте пароли и другие секретные данные.
            </p>
          </aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
