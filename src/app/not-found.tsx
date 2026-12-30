import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="shell">
        <p className="eyebrow">404 / NOT FOUND</p>
        <h1 className="page-title">Страница<br /><span>не найдена.</span></h1>
        <p className="page-hero-copy">Похоже, такого адреса нет. Вернитесь на главную страницу.</p>
        <Link className="button button-primary" href="/" style={{ marginTop: 28 }}>
          На главную
        </Link>
      </div>
    </section>
  );
}
