import React from "react";
import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  const backToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Link className="brand" to="/">
            <span className="brand-mark">K</span>
            <span>My<span className="gradient-text">Blog</span></span>
          </Link>
          <p>Music, gaming, life, and everything in between.</p>
        </div>
        <div className="footer-right">
          <span>© 2026 Ken. Made with React.</span>
          <button className="top-button" onClick={backToTop} aria-label="Back to top"><ArrowUp size={18} /></button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;