import "./App.css";
import kimayaImage from "./assets/images/kimaya_carvalho.jpg";

function App() {
  return (
    <main>
      <header className="navbar">
        <div className="logo">Kimaya Carvalho</div>

        <nav>
          <a href="#about">About</a>
          <a href="#approach">Approach</a>
          <a href="#offerings">Offerings</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Somatic Experiencing® · BodyMind Therapy</p>

          <h1>A space to reconnect with yourself.</h1>

          <p className="hero-description">
            Private online sessions integrating somatic practices, meditation,
            embodiment and compassionate self-exploration.
          </p>

          <a className="primary-button" href="#offerings">
            Explore Sessions
          </a>
        </div>

        <img
          className="hero-image"
          src={kimayaImage}
          alt="Kimaya Carvalho"
        />
      </section>

      <section className="section" id="about">

        <h2>Meet Kimaya</h2>

        <p className="about-text">
          Kimaya offers a calm and supportive space for people who want to
          develop a deeper relationship with their bodies, emotions and inner
          experiences.
        </p>
      </section>

      <section className="section soft-section" id="approach">
        <p className="section-label">Her Approach</p>

        <h2>Body, mind and awareness</h2>

        <div className="card-grid">
          <article className="card">
            <h3>Somatic Experiencing</h3>
            <p>
              Body-based practices that support awareness, regulation and a
              greater sense of safety.
            </p>
          </article>

          <article className="card">
            <h3>BodyMind Therapy</h3>
            <p>
              An integrative approach that explores the connection between
              physical sensations, emotions and thoughts.
            </p>
          </article>

          <article className="card">
            <h3>Meditation</h3>
            <p>
              Guided practices designed to cultivate presence, grounding and
              compassionate observation.
            </p>
          </article>
        </div>
      </section>

      <section className="section" id="offerings">
        <p className="section-label">Offerings</p>

        <h2>Ways to work together</h2>

        <div className="card-grid">
          <article className="card">
            <h3>Private Online Session</h3>
            <p>
              A one-to-one session shaped around the client’s current needs.
            </p>
            <a href="#contact">Ask about availability</a>
          </article>

          <article className="card">
            <h3>Four-Session Journey</h3>
            <p>
              A series of sessions for people seeking greater continuity and
              support.
            </p>
            <a href="#contact">Learn more</a>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="section-label">Contact</p>

        <h2>Begin a conversation</h2>

        <p>
          For availability, session information or general questions, contact
          Kimaya directly.
        </p>

        <a
          className="primary-button"
          href="https://www.instagram.com/kimaya_carvalho"
          target="_blank"
          rel="noreferrer"
        >
          Contact on Instagram
        </a>
      </section>

      <footer>
        <p>© 2026 Kimaya Carvalho</p>
        <p>Website designed and developed by Nadira Yakupbayeva</p>
      </footer>
    </main>
  );
}

export default App;