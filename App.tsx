
import { useState } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
  Menu,
} from 'lucide-react';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav>
        <a className="brand" href="#" onClick={closeMenu}>
          NORTHSTAR<span>.</span>
        </a>

        <div className={`navlinks ${menuOpen ? 'open' : ''}`}>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <a className="navcta" href="#contact" onClick={closeMenu}>
          Book a consultation <ArrowRight size={16} />
        </a>

        <button
          type="button"
          className="mobile"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      <main>
        <section className="hero">
          <div className="eyebrow">
            <span /> BUSINESS CONSULTING & GROWTH
          </div>

          <h1>
            Build a business<br />
            <em>that moves forward.</em>
          </h1>

          <p className="lead">
            Practical strategy, thoughtful execution, and a trusted partner
            for your next stage of growth.
          </p>

          <div className="actions">
            <a className="btn" href="#contact">
              Start a conversation <ArrowRight size={18} />
            </a>
            <a className="textlink" href="#services">
              Explore services
            </a>
          </div>

          <div className="proof">
            <div className="avatars">N · S · B</div>
            <span>Built around your business goals</span>
          </div>

          <div className="hero-card">
            <div className="cardtop">
              <span>GROWTH SNAPSHOT</span>
              <TrendingUp size={20} />
            </div>
            <strong>
              Make progress<br /> measurable.
            </strong>
            <div className="bars">
              <i /><i /><i /><i /><i /><i /><i />
            </div>
            <small>Strategy · Clarity · Momentum</small>
          </div>
        </section>

        <section className="strip">
          <span>CLARITY IN EVERY STEP</span>
          <span>STRATEGY THAT SCALES</span>
          <span>PEOPLE-FIRST DELIVERY</span>
        </section>

        <section id="services" className="section">
          <div>
            <div className="eyebrow">WHAT WE DO</div>
            <h2>
              Good thinking.<br />
              <em>Real outcomes.</em>
            </h2>
          </div>

          <div className="servicegrid">
            <article>
              <ShieldCheck />
              <h3>Business Strategy</h3>
              <p>Turn complex challenges into a focused plan your team can act on.</p>
            </article>

            <article>
              <Sparkles />
              <h3>Digital Presence</h3>
              <p>Present your value clearly with a modern, trustworthy online experience.</p>
            </article>

            <article>
              <TrendingUp />
              <h3>Growth Support</h3>
              <p>Improve customer journeys and build a foundation for sustainable growth.</p>
            </article>
          </div>
        </section>

        <section id="about" className="about">
          <div className="eyebrow">A PARTNER IN PROGRESS</div>
          <h2>Thoughtful work.<br />Straightforward collaboration.</h2>
          <p>
            Northstar is a fictional business concept demonstrating a clean,
            credible website for a professional services brand. The focus is
            simple: clear messaging, useful information, and an easy path to get in touch.
          </p>
        </section>

        <section id="contact" className="contact">
          <div>
            <div className="eyebrow">LET'S TALK</div>
            <h2>Have a goal in mind?</h2>
            <p>Tell us what you're working towards. We'll start with a conversation.</p>
          </div>

          <a
            className="btn light"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@example.com&su=Northstar%20Enquiry"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contact the team <ArrowRight size={18} />
          </a>
        </section>
      </main>

      <footer>
        <b>NORTHSTAR.</b>
        <span>Concept website · Built for demonstration</span>
        <span>© 2026 Northstar</span>
      </footer>
    </>
  );
}
