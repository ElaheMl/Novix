import type { Dictionary } from "@/content/types";
import { withBasePath } from "@/lib/paths";
import { ArrowIcon } from "../Icon";

export function Hero({ dict }: { dict: Dictionary }) {
  const { hero, a11y } = dict;
  return (
    <section id="hero" data-section tabIndex={-1} aria-labelledby="hero-title" className="hero">
      <div className="hero-backdrop" aria-hidden="true">
        <span className="hero-glow hero-glow-a" />
        <span className="hero-glow hero-glow-b" />
        <span className="hero-lines" />
        <span className="hero-grain" />
      </div>

      <div className="container hero-inner">
        <img
          src={withBasePath("/brand/novix-wordmark-flare.png")}
          alt="NOVIX"
          width={820}
          height={140}
          className="hero-wordmark"
          fetchPriority="high"
        />
        <p className="eyebrow hero-eyebrow">{hero.eyebrow}</p>
        <h1 id="hero-title" className="hero-title">
          {hero.headline} <span className="gold-text">{hero.headlineAccent}</span>
        </h1>
        <p className="hero-sub">{hero.subheadline}</p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-gold btn-lg">
            {hero.primaryCta}
            <ArrowIcon />
          </a>
          <a href="#works" className="btn btn-outline btn-lg">
            {hero.secondaryCta}
          </a>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label={a11y.scrollCue}>
        <span className="scroll-cue-line" aria-hidden="true" />
      </a>
    </section>
  );
}
