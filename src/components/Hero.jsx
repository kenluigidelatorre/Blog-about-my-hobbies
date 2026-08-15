import React from "react";
import { ArrowRight, Gamepad2, Headphones, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero page-section">
      <div className="hero-grid" />
      <div className="glow glow-purple" />
      <div className="glow glow-blue" />
      <div className="container hero-content">
        <div className="eyebrow"><span className="eyebrow-dot" /> PERSONAL BLOG / 2026</div>
        <h1>Welcome to my<br /><span className="gradient-text">little corner</span> of the web.</h1>
        <p className="hero-copy">
          A simple space where I write about the things I enjoy — music, gaming,
          experiences, and whatever catches my attention.
        </p>
        <div className="button-row">
          <Link className="button button-primary" to="/blog">Read my blog <ArrowRight size={18} /></Link>
          <Link className="button button-secondary" to="/about">About me</Link>
        </div>
        <div className="interest-row">
          <span><Headphones size={17} /> Music</span>
          <span><Gamepad2 size={17} /> Gaming</span>
          <span><Sparkles size={17} /> Everyday Life</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;