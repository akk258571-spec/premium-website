import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Service } from "@/content/services";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="service-card" data-reveal>
      <div className="service-icon"><Icon size={22} aria-hidden="true" /></div>
      <h2>{service.title}</h2>
      <p>{service.description}</p>
      <div className="service-tags">
        {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      <Link className="text-link" href="/contact" aria-label={`Обсудить услугу: ${service.title}`}>
        Обсудить задачу <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}
