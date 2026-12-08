import { ArrowDown, ArrowRight, MoveUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="hero-inner page-shell">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            THE GAME IS BETTER LIVE
          </div>
          <h1>
            Experience The
            <br />
            Stadium Energy
            <br />
            <span>Live!</span>
          </h1>
          <p className="hero-copy">
            From the first ball to the last roar, Boundary Club brings you closer to the moments
            that make matchday unforgettable.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#matches">
              Explore Matches <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-quiet" href="#matches">
              Book Tickets <MoveUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <a className="hero-caption" href="#matches">
            <span className="caption-icon">
              <ArrowDown size={14} aria-hidden="true" />
            </span>
            Your next matchday starts here
          </a>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit hero-orbit-outer" />
          <div className="hero-orbit hero-orbit-inner" />
          <div className="stadium-glow" />
          <div className="stadium-bowl">
            <div className="stadium-roof" />
            <div className="stadium-lights">
              {Array.from({ length: 11 }, (_, index) => (
                <i key={index} />
              ))}
            </div>
            <div className="stadium-stands">
              <span />
              <span />
              <span />
            </div>
            <div className="stadium-pitch">
              <div className="pitch-line pitch-line-one" />
              <div className="pitch-line pitch-line-two" />
              <div className="pitch-center" />
            </div>
          </div>
          <div className="hero-side-label">INDIA · IPL · 2027</div>
          <div className="hero-stat">
            <span className="stat-dot" />
            <span>MAKE SOME</span>
            <strong>NOISE</strong>
          </div>
          <div className="hero-ball" />
        </div>

        <div className="hero-bottom-note" aria-hidden="true">
          <span>01</span> THE CROWD. THE CRICKET. THE CHAOS.
        </div>
      </div>
    </section>
  );
}
