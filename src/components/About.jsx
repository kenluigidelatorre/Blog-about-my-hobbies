import React from "react";
import { BookOpen, CircleUserRound, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";

function About({ preview = false }) {
  return (
    <section
      className={`section page-section ${preview ? "" : "inner-page"}`}
      id="about"
    >
      <div className="container">
        <div className="section-heading">
          <span className="section-number">01</span>

          <div>
            <div className="eyebrow">GET TO KNOW ME</div>
            <h2>About me</h2>
          </div>
        </div>

        <div className="about-layout">
          <div className="about-copy">
            <p className="lead">
              Hi! I'm Ken, an IT student at Infotech Development System
              Colleges (IDSC). I enjoy listening to music, playing games,
              taking photos, watching movies, stargazing, playing volleyball,
              and exploring technology.
            </p>

            <p>
              I created this blog as my personal space where I can share some
              of the things I enjoy, my experiences, and the little moments
              that make my everyday life interesting.
            </p>

            <p>
              I'm still learning and discovering new things as an IT student,
              especially when it comes to technology, programming, and web
              development. This blog is also a way for me to share a little
              bit of who I am and the things that I enjoy outside of school.
            </p>

            {preview && (
              <Link className="text-link" to="/about">
                More about me <span>→</span>
              </Link>
            )}
          </div>

          <div className="profile-card">
            <div className="avatar">K</div>

            <h3>Ken Luigi</h3>

            <p className="profile-subtitle">
              IT Student • Creator • Curious mind
            </p>

            <div className="info-list">
              <div>
                <CircleUserRound size={18} />

                <span>
                  <b>About</b>
                  An IT student who enjoys creating, learning, and exploring
                  different interests.
                </span>
              </div>

              <div>
                <BookOpen size={18} />

                <span>
                  <b>Currently</b>
                  Studying Information Technology at Infotech Development
                  System Colleges (IDSC).
                </span>
              </div>

              <div>
                <Lightbulb size={18} />

                <span>
                  <b>More Hobbies</b>
                  Music, gaming, movies, stargazing, volleyball,
                  and technology.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;