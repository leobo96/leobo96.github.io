export function Hero({ theme }: { theme: string }) {
  return (
    <section id="home" className="section hero" aria-labelledby="home-heading">
      <p className="signature hero-signature" aria-hidden="true">
        <span className="signature-mark">LB</span>
        <span className="signature-rule"></span>
        <span className="signature-note">notes, late</span>
      </p>
      <h1 id="home-heading">Leonardo Bonaventura</h1>
      <p className="hero-title-line">
        Product Engineer, AI-first · TypeScript, React, AWS
      </p>
      <p className="hero-line">
        Full-stack product work in fintech at Plannix.
      </p>
    </section>
  );
}
