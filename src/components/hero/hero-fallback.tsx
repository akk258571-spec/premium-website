export function HeroFallback() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      <div className="fallback-chain">
        <span className="fallback-link fallback-link-one" />
        <span className="fallback-link fallback-link-two" />
        <span className="fallback-link fallback-link-three" />
        <span className="fallback-link fallback-link-four" />
      </div>
      <span className="fallback-caption">CHROME / CONNECTION / MOTION</span>
    </div>
  );
}
