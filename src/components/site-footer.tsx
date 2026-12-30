import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div>
          <p className="eyebrow">Есть идея?</p>
          <h2>Давайте сделаем<br /><span>её реальной.</span></h2>
        </div>
        <Link className="footer-cta" href="/contact">
          Начать проект <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <div className="shell footer-bottom">
        <Link className="brand footer-brand" href="/">
          <span className="brand-mark" aria-hidden="true">✳</span>
          <span>ILYA<span className="brand-light">WORK</span></span>
        </Link>
        <p>Независимая digital-студия</p>
        <span>© {new Date().getFullYear()} ILYA WORK</span>
      </div>
    </footer>
  );
}
