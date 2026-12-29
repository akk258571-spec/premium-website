"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";

type SubmissionState = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<SubmissionState>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      contact: String(formData.get("contact") ?? ""),
      service: String(formData.get("service") ?? ""),
      brief: String(formData.get("brief") ?? ""),
      website: String(formData.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Не удалось отправить заявку. Попробуйте ещё раз.");
      }

      form.reset();
      setStatus("success");
      setFeedback("Заявка отправлена. Спасибо! Мы вернёмся к вам по указанному контакту.");
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Не удалось отправить заявку. Попробуйте ещё раз.",
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name">Ваше имя</label>
          <input id="contact-name" name="name" autoComplete="name" minLength={2} maxLength={80} required placeholder="Как к вам обращаться?" />
        </div>
        <div className="form-field">
          <label htmlFor="contact-channel">Как связаться</label>
          <input id="contact-channel" name="contact" autoComplete="email" minLength={4} maxLength={120} required placeholder="Telegram, email или телефон" />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-service">Что нужно сделать?</label>
        <select id="contact-service" name="service" defaultValue="" required>
          <option value="" disabled>Выберите направление</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>{service.title}</option>
          ))}
          <option value="other">Другая задача</option>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="contact-brief">Коротко о проекте</label>
        <textarea id="contact-brief" name="brief" minLength={10} maxLength={3000} required placeholder="Какая задача, что должно получиться и есть ли пожелания?" />
      </div>

      <div className="visually-hidden-field" aria-hidden="true">
        <label htmlFor="contact-website">Не заполняйте это поле</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button className="button button-primary form-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Отправляем..." : "Отправить заявку"}
        {status !== "sending" ? <ArrowUpRight size={17} aria-hidden="true" /> : null}
      </button>

      {feedback ? (
        <p
          className={`form-feedback ${status === "success" ? "is-success" : status === "error" ? "is-error" : ""}`}
          role="status"
          aria-live="polite"
        >
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
