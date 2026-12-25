import Image from "next/image";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiChevronDown,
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
      "Clean, bespoke business websites and redesigns built around your brand—fast to load and effortless to use on phones, tablets, and desktops.",
  },
  {
    icon: FiShoppingBag,
    title: "Online Shops & E-Commerce",
    description:
      "Straightforward online stores and secure payment checkouts for physical products, local bookings, or digital downloads.",
  },
  {
    icon: FiGlobe,
    title: "Domains, SEO & Ongoing Care",
    description:
      "Everything set up properly from day one—domains, SSL security, Google search foundations, fast hosting, and help whenever you need updates.",
  },
];

export default function HomePage() {
  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="ambient-glow" aria-hidden="true" />

      {/* Header */}
      <header className="site-header">
        <div className="container nav-inner">
          <Link href="/" className="brand-mark" aria-label="Craven Sites Home">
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
          </Link>

          <nav className="nav-links" aria-label="Primary">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#faq">FAQ</a>
            <a href="#contact" className="nav-cta">
              Get in Touch
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">
                Web Design &amp; Development &bull; Skipton, North Yorkshire
              </p>
              <h1 id="hero-heading" className="hero-title">
                Clean, modern websites built to help your business <em>stand out</em>.
              </h1>
              <p className="hero-lead">
                Independent web design and development studio based in Skipton, working with
                businesses across Craven, North Yorkshire, and the UK. Whether you need a new
                business website, an online shop, or a fresh redesign, we keep things simple, fast,
                and stress-free.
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
                alt="Craven Sites — Bespoke Web Design & Development in Skipton, North Yorkshire"
                width={500}
                height={306}
                sizes="(max-width: 900px) 85vw, 360px"
                priority
                className="hero-full-logo"
              />
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section section-alt" aria-labelledby="services-heading">
          <div className="container">
            <div className="section-header">
              <h2 id="services-heading" className="section-title">
                What we do
              </h2>
              <p className="section-subtitle">
                Everything you need to get your business online properly, without jargon or
                unnecessary bloat.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article key={service.title} className="service-card">
                    <span className="card-icon-wrap" aria-hidden="true">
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
        <section id="work" className="section" aria-labelledby="work-heading">
          <div className="container">
            <div className="section-header">
              <h2 id="work-heading" className="section-title">
                Recent work
              </h2>
              <p className="section-subtitle">
                Bespoke websites and digital stores designed and built by Craven Sites.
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
                    aria-label="Visit Craven Calm website (opens in a new tab)"
                    className="btn btn-secondary work-btn"
                  >
                    Visit Craven Calm <FiArrowUpRight aria-hidden="true" />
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
                    aria-label="Visit Widow's Crow website (opens in a new tab)"
                    className="btn btn-secondary work-btn"
                  >
                    Visit Widow&apos;s Crow <FiArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section section-alt" aria-labelledby="faq-heading">
          <div className="container">
            <div className="section-header">
              <h2 id="faq-heading" className="section-title">
                Frequently asked questions
              </h2>
              <p className="section-subtitle">
                Straight answers about getting a website built or refreshed for your business.
              </p>
            </div>

            <div className="faq-list">
              {SITE_CONFIG.faqs.map((faq) => (
                <details key={faq.question} className="faq-item">
                  <summary className="faq-question">
                    <span>{faq.question}</span>
                    <FiChevronDown className="faq-chevron" aria-hidden="true" />
                  </summary>
                  <p className="faq-answer">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section" aria-labelledby="contact-heading">
          <div className="container contact-grid">
            <div className="contact-copy">
              <h2 id="contact-heading" className="section-title">
                Get in touch
              </h2>
              <p className="section-subtitle">
                Have a new website in mind or want to refresh an existing one? Send a quick message
                and we&apos;ll get back to you.
              </p>

              <div className="contact-info">
                <a href={`mailto:${SITE_CONFIG.email}`} className="info-item link">
                  <FiMail className="info-icon" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <div className="info-item">
                  <FiMapPin className="info-icon" aria-hidden="true" />
                  <span>{SITE_CONFIG.location}</span>
                </div>
              </div>

              <p className="area-note">
                Working with local businesses in Skipton, Settle, Grassington, Ilkley, Keighley,
                Harrogate, across North Yorkshire, and nationwide.
              </p>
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

          <nav className="footer-nav" aria-label="Footer">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="footer-right">
            <span>Skipton, North Yorkshire</span>
            <span className="dot" aria-hidden="true">
              &bull;
            </span>
            <span>cravensites.com</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
