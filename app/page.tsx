import Image from "next/image";
import {
  FiArrowUpRight,
  FiGlobe,
  FiLayout,
  FiMail,
  FiMapPin,
  FiShoppingBag,
} from "react-icons/fi";
import ContactForm from "@/app/components/ContactForm";
import { SITE_CONFIG } from "@/lib/site";

const SERVICES = [
  {
    icon: FiLayout,
    title: "Web Design & Build",
    description:
      "Clean, modern websites built around your business—fast to load and easy to use on phones, tablets, and desktops.",
  },
  {
    icon: FiShoppingBag,
    title: "Online Shops",
    description:
      "Straightforward e-commerce and secure online payments for physical products, bookings, or digital downloads.",
  },
  {
    icon: FiGlobe,
    title: "Domains, Hosting & Care",
    description:
      "Everything set up properly from day one—domains, SSL security, search engine basics, and help whenever you need updates.",
  },
];

export default function HomePage() {
  return (
    <div className="site-shell">
      <div className="ambient-glow" aria-hidden="true" />

      {/* Header */}
      <header className="site-header">
        <div className="container nav-inner">
          <a href="#" className="brand-mark" aria-label="Craven Sites Home">
            <Image
              src="/logo-mark.png"
              alt="Craven Sites logo"
              width={38}
              height={38}
              priority
              className="brand-logo-img"
            />
            <span className="brand-title">
              <strong>CRAVEN</strong> SITES
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#contact" className="nav-cta">
              Get in Touch
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">Web Design &amp; Development &bull; Skipton</p>
              <h1 className="hero-title">
                Clean, modern websites built to help your business <em>stand out</em>.
              </h1>
              <p className="hero-lead">
                Independent web design and development based in Skipton, North Yorkshire. Whether
                you need a fresh business website, an online shop, or a redesign, we keep things
                simple, fast, and stress-free.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">
                  Start a Conversation
                </a>
                <a href="#work" className="btn btn-secondary">
                  View Recent Work
                </a>
              </div>
            </div>

            <div className="hero-logo-card">
              <Image
                src="/logo-full.png"
                alt="Craven Sites — Web Design & Development • Skipton"
                width={500}
                height={306}
                priority
                className="hero-full-logo"
              />
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">What we do</h2>
              <p className="section-subtitle">
                Everything you need to get online properly, without jargon or unnecessary bloat.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article key={service.title} className="service-card">
                    <span className="card-icon-wrap">
                      <Icon />
                    </span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Recent Work */}
        <section id="work" className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Recent work</h2>
              <p className="section-subtitle">
                Websites designed and built by Craven Sites.
              </p>
            </div>

            <div className="work-list">
              <article className="work-card">
                <div className="work-preview work-preview-calm">
                  <span className="work-badge">LIVE SITE</span>
                  <h3>Craven Calm</h3>
                  <p>Ambient Music, Artwork &amp; Digital Store</p>
                </div>

                <div className="work-body">
                  <div>
                    <h3>cravencalm.com</h3>
                    <p>
                      A custom-built music, wall art, and digital download website featuring
                      built-in audio streaming and seamless online checkout.
                    </p>
                  </div>
                  <a
                    href="https://www.cravencalm.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary work-btn"
                  >
                    Visit Website <FiArrowUpRight />
                  </a>
                </div>
              </article>

              <article className="work-card">
                <div className="work-preview work-preview-crow">
                  <span className="work-badge">LIVE SITE</span>
                  <h3>Widow&apos;s Crow</h3>
                  <p>Artist Website, Releases &amp; Music Videos</p>
                </div>

                <div className="work-body">
                  <div>
                    <h3>widowscrow.com</h3>
                    <p>
                      The official artist website for gothic and alternative act Widow&apos;s
                      Crow—showcasing digital albums, standalone singles, and official music videos
                      in a dark, atmospheric layout.
                    </p>
                  </div>
                  <a
                    href="https://widowscrow.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary work-btn"
                  >
                    Visit Website <FiArrowUpRight />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section section-alt">
          <div className="container contact-grid">
            <div className="contact-copy">
              <h2 className="section-title">Get in touch</h2>
              <p className="section-subtitle">
                Have a website in mind or want to refresh an existing one? Send a quick message and
                we&apos;ll get back to you.
              </p>

              <div className="contact-info">
                <a href={`mailto:${SITE_CONFIG.email}`} className="info-item link">
                  <FiMail className="info-icon" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <div className="info-item">
                  <FiMapPin className="info-icon" />
                  <span>{SITE_CONFIG.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <ContactForm studioEmail={SITE_CONFIG.email} />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-left">
            <Image
              src="/logo-mark.png"
              alt="Craven Sites"
              width={28}
              height={28}
              className="footer-logo"
            />
            <span>&copy; {new Date().getFullYear()} Craven Sites</span>
          </div>

          <div className="footer-right">
            <span>Skipton, North Yorkshire</span>
            <span className="dot">&bull;</span>
            <span>cravensites.com</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
