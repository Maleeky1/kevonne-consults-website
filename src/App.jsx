import { useEffect, useState } from "react";
import {
  about,
  contact,
  diasporaCenters,
  footer,
  home,
  localCenters,
  navigation,
  solutions,
} from "./content.js";

const routeNames = {
  "/": "Home",
  "/about": "About Us",
  "/solutions": "Our Solutions",
  "/local": "Local Centers",
  "/diaspora": "Diaspora Centers",
  "/contact": "Contact Us",
};

function getRoute() {
  const path = window.location.hash.slice(1).split("?")[0];
  return routeNames[path] ? path : "/";
}

function useRoute() {
  const [route, setRoute] = useState(getRoute);
  useEffect(() => {
    const updateRoute = () => setRoute(getRoute());
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);
  return route;
}

function RouteLink({ to, children, className = "", onClick, ...props }) {
  return (
    <a className={className} href={to === "#" ? "#" : `#${to}`} onClick={onClick} {...props}>
      {children}
    </a>
  );
}

function Header({ route }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [centersOpen, setCentersOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setCentersOpen(false);
  }, [route]);

  const items = [...navigation, { label: "CONTACT US", path: "/contact" }];
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <RouteLink to="/" className="brand" aria-label="Kevonne Consults Limited home" onClick={closeMenu}>
          <img src="/images/Logo.png" alt="Kevonne Consults Limited" />
        </RouteLink>
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-lines" aria-hidden="true" />
        </button>
        <nav id="primary-navigation" className={`primary-navigation${menuOpen ? " is-open" : ""}`} aria-label="Primary navigation">
          {items.map((item) => item.children ? (
            <div className={`nav-group${centersOpen ? " is-expanded" : ""}`} key={item.path}>
              <div className="nav-group-heading">
                <RouteLink
                  to={item.path}
                  className="nav-link"
                  aria-current={route === "/local" ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </RouteLink>
                <button
                  className="submenu-toggle"
                  type="button"
                  aria-label="Enrollment centers"
                  aria-expanded={centersOpen}
                  onClick={() => setCentersOpen((open) => !open)}
                >
                  <span aria-hidden="true">⌄</span>
                </button>
              </div>
              <div className="submenu">
                {item.children.map((child) => (
                  <RouteLink
                    key={child.path}
                    to={child.path}
                    className="submenu-link"
                    aria-current={route === child.path ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    {child.label}
                  </RouteLink>
                ))}
              </div>
            </div>
          ) : (
            <RouteLink
              key={item.path}
              to={item.path}
              className={`nav-link${item.path === "/contact" ? " nav-contact" : ""}`}
              aria-current={route === item.path ? "page" : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </RouteLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-identity">
          <RouteLink to="/" className="footer-logo" aria-label="Kevonne Consults Limited home">
            <img src="/images/Logo.png" alt="Kevonne Consults Limited" />
          </RouteLink>
          <p>{footer.copyright}</p>
        </div>
        <section className="footer-block">
          <h2>{footer.addressTitle}</h2>
          <p>{footer.address.map((line) => <span key={line}>{line}<br /></span>)}</p>
        </section>
        <section className="footer-block">
          <h2>{footer.contactTitle}</h2>
          <p>{footer.phone}<br /><a href={footer.emailHref}>{footer.email}</a><br /><a href={`mailto:${footer.email2}`}>{footer.email2}</a></p>
        </section>
        <nav className="footer-navigation" aria-label="Footer navigation">
          <h2>Navigation</h2>
          {navigation.map((item) => (
            <RouteLink key={item.path} to={item.path}>{item.label}</RouteLink>
          ))}
          <RouteLink to="/contact">CONTACT US</RouteLink>
        </nav>
        <section className="footer-block footer-social-block">
          <h2>{footer.socialTitle}</h2>
          <ul className="footer-social">
            {footer.socials.map((social) => (
              <li key={social.name}><a href={social.href}>{social.name}</a></li>
            ))}
          </ul>
        </section>
      </div>
      <div className="footer-bottom">
        <p>{footer.rights}</p>
      </div>
    </footer>
  );
}

function PageHero({ image, title, className = "" }) {
  return (
    <section className={`page-hero ${className}`}>
      <img className="page-hero-image" src={image} alt="" />
      <div className="page-hero-shade" />
      <div className="page-hero-copy">
        <h1>{title}</h1>
      </div>
    </section>
  );
}

function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(-1);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % home.slides.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  const moveSlide = (direction) => {
    setActiveSlide((current) => (current + direction + home.slides.length) % home.slides.length);
  };

  return (
    <main>
      <section className="home-hero" aria-roledescription="carousel" aria-label={home.overviewTitle}>
        {home.slides.map((slide, index) => (
          <div
            className={`hero-slide${index === activeSlide ? " is-active" : ""}`}
            aria-hidden={index !== activeSlide}
            inert={index !== activeSlide}
            key={slide.title}
          >
            <img className="hero-image" src={slide.image} alt="" />
            <div className="hero-shade" />
            <div className="hero-copy">
              <p className="eyebrow">{home.overviewTitle}</p>
              <h1>{slide.title}</h1>
              <RouteLink className="button button-light" to={slide.path}>
                {slide.action}<span className="button-arrow" aria-hidden="true">↗</span>
              </RouteLink>
            </div>
          </div>
        ))}
        <div className="hero-controls">
          <button type="button" className="hero-arrow" aria-label="Previous slide" onClick={() => moveSlide(-1)}>←</button>
          <div className="hero-dots" aria-label="Choose a slide">
            {home.slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
          <button type="button" className="hero-arrow" aria-label="Next slide" onClick={() => moveSlide(1)}>→</button>
        </div>
        <span className="hero-number" aria-hidden="true">0{activeSlide + 1} <i>/ 0{home.slides.length}</i></span>
      </section>

      <section className="overview section-shell">
        <div className="overview-heading">
          <p className="eyebrow">{home.overviewTitle}</p>
          <h2>{about.title}</h2>
        </div>
        <div className="overview-copy">
          <p>{home.overview}</p>
          <RouteLink className="text-link" to="/about">{navigation[1].label}<span aria-hidden="true">↗</span></RouteLink>
        </div>
      </section>

      <section className="home-services">
        <div className="home-services-inner">
          <div className="services-intro">
            <p className="eyebrow">{solutions.servicesTitle}</p>
            <h2>{solutions.title}</h2>
            <RouteLink className="text-link text-link-light" to="/solutions">{navigation[2].label}<span aria-hidden="true">↗</span></RouteLink>
          </div>
          <ol className="service-list">
            {solutions.services.map((service, index) => (
              <li key={service}><span>0{index + 1}</span><h3>{service}</h3><span className="service-arrow" aria-hidden="true">↗</span></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="story-section">
        <div className="story-image-wrap">
          <img src={about.image} alt="" loading="lazy" />
        </div>
        <div className="story-copy">
          <p className="eyebrow">{about.partnershipsTitle}</p>
          <p>{about.partnerships[0]}</p>
          <RouteLink className="text-link" to="/about">{navigation[1].label}<span aria-hidden="true">↗</span></RouteLink>
        </div>
      </section>

      <section className="faq-section">
        <div className="faq-inner">
          <header className="section-heading">
            <p className="eyebrow">{home.overviewTitle}</p>
            <h2>{home.faqTitle}</h2>
          </header>
          <div className="faq-list">
            {home.faq.map((item, index) => {
              const expanded = openFaq === index;
              const answerId = `faq-answer-${index}`;
              return (
                <article className={`faq-item${expanded ? " is-open" : ""}`} key={item.question}>
                  <h3>
                    <button type="button" aria-expanded={expanded} aria-controls={answerId} onClick={() => setOpenFaq(expanded ? -1 : index)}>
                      <span>{item.question}</span><span className="faq-plus" aria-hidden="true" />
                    </button>
                  </h3>
                  <div className="faq-answer" id={answerId} hidden={!expanded}><p>{item.answer}</p></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <p className="eyebrow">{home.overviewTitle}</p>
        <h2>{home.slides[0].title}</h2>
        <RouteLink className="button button-light" to="/contact">{home.slides[0].action}<span className="button-arrow" aria-hidden="true">↗</span></RouteLink>
      </section>
    </main>
  );
}

function AboutPage() {
  return (
    <main className="about-page">
      <PageHero image={about.image} title={about.title} />
      <section className="about-intro content-shell">
        <div className="about-intro-heading">
          <p className="eyebrow">{about.title}</p>
          <h2>{home.overviewTitle}</h2>
        </div>
        <div className="intro-copy">{about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </section>
      <section className="mission-section">
        <article className="mission-panel">
          <span className="mission-number">01</span>
          <h2>{about.missionTitle}</h2>
          <p>{about.mission}</p>
        </article>
        <article className="mission-panel">
          <span className="mission-number">02</span>
          <h2>{about.visionTitle}</h2>
          <p>{about.vision}</p>
        </article>
      </section>
      <section className="values-section content-shell">
        <p className="eyebrow">{about.title}</p>
        <h2>{about.valuesTitle}</h2>
        <div className="values-grid">
          {about.values.map((value, index) => (
            <article className="value-item" key={value.name}>
              <span className="value-index">0{index + 1}</span>
              <h3>{value.name}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="about-services content-shell">
        <p className="eyebrow">{solutions.servicesTitle}</p>
        <h2>{about.whatTitle}</h2>
        <div className="about-service-grid">
          {about.serviceGroups.map((group, index) => (
            <article className="about-service" key={group.title}>
              <span className="service-index">0{index + 1}</span>
              <div>
                <h3>{group.title}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="partnerships-section">
        <div className="partnerships-copy">
          <p className="eyebrow">{about.title}</p>
          <h2>{about.partnershipsTitle}</h2>
          {about.partnerships.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <img src={home.slides[1].image} alt="" loading="lazy" />
      </section>
    </main>
  );
}

function SolutionsPage() {
  return (
    <main className="solutions-page">
      <PageHero image={solutions.image} title={solutions.title} />
      <section className="solutions-intro content-shell">
        <div className="solution-copy">{solutions.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </section>
      <section className="service-section">
        <div className="service-section-inner">
          <p className="eyebrow">{solutions.title}</p>
          <h2>{solutions.servicesTitle}</h2>
          <ol className="solution-list">
            {solutions.services.map((service, index) => (
              <li key={service}><span>0{index + 1}</span><h3>{service}</h3><span className="service-arrow" aria-hidden="true">↗</span></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="solutions-image-band">
        <img src={about.image} alt="" loading="lazy" />
      </section>
    </main>
  );
}

function CenterCard({ center, index }) {
  return (
    <article className="center-card">
      <span className="center-index">{String(index + 1).padStart(2, "0")}</span>
      <div className="center-details">
        {center.agent && <p><strong>{center.agentLabel}</strong>{center.agentSpace && " "}{center.agent}</p>}
        {center.address && <p><strong>{center.addressLabel}</strong>{center.addressSpace && " "}{center.address}</p>}
        {center.phone && <p><strong>{center.phoneLabel}</strong>{center.phoneSpace && " "}{center.phone}</p>}
        {center.email && <p><strong>{center.emailLabel}</strong>{center.emailSpace && " "}{center.emailHref ? <a href={center.emailHref.trim()}>{center.email}</a> : center.email}</p>}
        {center.appointment && <p><strong>{center.appointmentLabel}</strong> <a href={center.appointmentHref} target="_blank" rel="noreferrer">{center.appointment}</a></p>}
      </div>
    </article>
  );
}

function CentersPage({ type }) {
  const isLocal = type === "local";
  const title = isLocal ? "Local Registration Centers" : "Diaspora Registration Centers";
  const image = isLocal ? home.slides[0].image : home.slides[1].image;
  const centers = (isLocal ? localCenters : diasporaCenters).filter((center) => (
    center.agent || center.address || center.phone || center.email || center.appointment
  ));

  return (
    <main className={`centers-page ${isLocal ? "local-page" : "diaspora-page"}`}>
      <PageHero image={image} title={title} />
      <section className="directory-section">
        <div className="directory-grid">
          {centers.map((center, index) => <CenterCard key={`${type}-${index}`} center={center} index={index} />)}
        </div>
      </section>
    </main>
  );
}

function ContactPage() {
  const submitForm = (event) => event.preventDefault();

  return (
    <main className="contact-page">
      <PageHero image={contact.image} title={footer.contactTitle} />
      <section className="contact-layout content-shell">
        <div className="contact-information">
          <h2>{footer.addressTitle}</h2>
          <p>{footer.address.map((line) => <span key={line}>{line}<br /></span>)}</p>
          <p className="contact-phone">{footer.phone}</p>
          <p><a href={footer.emailHref}>{footer.email}</a><br /><a href={contact.email2Href}>{contact.email2}</a></p>
        </div>
        <form className="contact-form" onSubmit={submitForm}>
          {contact.fields.map((field) => (
            <label key={field}>
              <span>{field}</span>
              {field === "Message"
                ? <textarea placeholder={field} aria-label={field} required />
                : <input type={field === "Email" ? "email" : "text"} placeholder={field} aria-label={field} required />}
            </label>
          ))}
          <button className="button button-dark" type="submit">{contact.button}<span className="button-arrow" aria-hidden="true">↗</span></button>
        </form>
      </section>
      <section className="map-frame"><iframe title="Map" src={contact.map} loading="lazy" allowFullScreen /></section>
    </main>
  );
}

function App() {
  const route = useRoute();
  useEffect(() => {
    document.title = `Kevonne Consults | ${routeNames[route]}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [route]);

  let page;
  switch (route) {
    case "/about": page = <AboutPage />; break;
    case "/solutions": page = <SolutionsPage />; break;
    case "/local": page = <CentersPage type="local" />; break;
    case "/diaspora": page = <CentersPage type="diaspora" />; break;
    case "/contact": page = <ContactPage />; break;
    default: page = <HomePage />;
  }

  return <><Header route={route} />{page}<Footer /></>;
}

export default App;
