import React from "react";
import { Link } from "react-router-dom";
import logo from "../components/askquery-logo.png"; 
import "./styles/About.css";

const About = () => {
  return (
    <main className="about-page">

      <header className="about-hero">
        <div className="hero-inner">
          <img src={logo} alt="AskQuery logo" className="about-logo" />
          <h1>About AskQuery</h1>
          <p className="subtitle">
            Aapka friendly coding Q&A hub — sawal poocho, jawab pao, aur seekho.
          </p>
          <Link to="/ask" className="cta-btn">
            Ask a Question
          </Link>
        </div>
      </header>


      <section className="about-section who">
        <h2>Hum Kon Hain</h2>
        <p>
          AskQuery ek community-driven platform hai jahan developers aur
          learners milke programming problems solve karte hain. Hum beginners se
          leke experienced devs tak ke liye helpful answers, examples, aur
          practical guides provide karte hain.
        </p>
      </section>

      {/* Mission */}
      <section className="about-section mission">
        <h2>Mission</h2>
        <p>
          Humari mission simple hai:{" "}
          <strong>knowledge ko accessible aur usable banana.</strong> Chahe aap
          ek student ho ya professional, yahan aapko clear, tested aur friendly
          solutions milenge.
        </p>
      </section>

      {/* Features */}
      <section className="about-section features">
        <h2>Key Features</h2>
        <ul className="features-list">
          <li>
            <strong>Community Answers:</strong> Real programmers se real answers.
          </li>
          <li>
            <strong>Code Snippets:</strong> Copy-paste ready examples aur
            explanations.
          </li>
          <li>
            <strong>Tag-based Navigation:</strong> HTML, CSS, JS, Python, SQL, aur
            bahut kuch.
          </li>
          <li>
            <strong>Search:</strong> Fast search to find similar questions and
            solutions.
          </li>
        </ul>
      </section>

      {/* Team */}
      <section className="about-section team">
        <h2>Team</h2>
        <p>
          Chhoti lekin passionate team — developers, educators, aur community
          moderators milke platform maintain karte hain. Agar aap contribute
          karna chahte ho, <Link to="/contact">contact</Link> karein.
        </p>
      </section>

      {/* Call to Action */}
      <section className="about-section contact-cta">
        <h2>Get Involved</h2>
        <p>
          Bug report, feature request ya simply say hello — hum sunna pasand karte
          hain.
        </p>
        <div className="cta-row">
          <Link to="/contact" className="btn outline">
            Contact Us
          </Link>
          <Link to="/signup" className="btn solid">
            Join AskQuery
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <p>© {new Date().getFullYear()} AskQuery — Built with ❤️ for coders.</p>
      </footer>
    </main>
  );
};

export default About;
