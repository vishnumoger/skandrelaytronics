import { useEffect, useState } from "react";
import InteriorPage from "./InteriorPage.jsx";
import { catalogProducts } from "./productCatalog.js";
import { products, sectors } from "./content.js";
import ResourcesPage from "./ResourcesPage.jsx";
import { resources } from "./resources.js";
const ArrowUpRight = ({ size = 16 }) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
);

const ArrowRight = ({ size = 17 }) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14m-7-7 7 7-7 7" />
  </svg>
);

const HexMark = () => (
  <svg aria-hidden="true" viewBox="0 0 40 40" fill="none">
    <path
      d="M20 2.8 35 11.4v17.2L20 37.2 5 28.6V11.4L20 2.8Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M12 20h16M20 12v16M14.4 14.4l11.2 11.2m0-11.2L14.4 25.6"
      stroke="currentColor"
      strokeWidth="1.25"
      opacity=".7"
    />
    <circle cx="20" cy="20" r="3" fill="currentColor" />
  </svg>
);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

  useEffect(() => {
    const resource = resources.find((item) => currentPath === `/resources/${item.slug}`);
    const isResourceIndex = currentPath === "/resources";
    const resourceMetadata = resource
      ? { title: `${resource.title} | Skand Relaytronics`, description: resource.description }
      : isResourceIndex
        ? { title: "Engineering Resources | Skand Relaytronics", description: "Practical engineering guides for RF cable assemblies, circular connector harnesses and aerospace and defence interconnect projects." }
        : null;
    const product = catalogProducts.find((item) => currentPath === `/products/${item.slug}`);
    const pageMetadata = {
      "/": {
        title: "Skand Relaytronics Pvt Ltd | Cable Assemblies & Connectors",
        description:
          "Skand Relaytronics Pvt Ltd in Bengaluru engineers cable assemblies and military-grade connectors for aerospace, defence, avionics, and robotics.",
      },
      "/products": {
        title: "Cable & Harness Assemblies | Skand Relaytronics",
        description:
          "Explore cable and harness assemblies, circular and Micro-D connectors, RF, fibre-optic, and data interconnect products from Skand Relaytronics.",
      },
      "/solutions": {
        title: "Custom Cable Assembly Solutions | Skand Relaytronics",
        description:
          "Find cable assembly and interconnect solutions shaped around your system interfaces, application, and operating environment.",
      },
      "/industries": {
        title: "Aerospace & Defence Connectivity | Skand Relaytronics",
        description:
          "Explore interconnect solutions for aerospace, defence, avionics, robotics, and other demanding operating environments.",
      },
      "/approach": {
        title: "Our Engineering Approach | Skand Relaytronics",
        description:
          "Learn how Skand Relaytronics considers application requirements, connector selection, and assembly integration.",
      },
      "/about": {
        title: "About Skand Relaytronics | Interconnect Engineering",
        description:
          "Meet Skand Relaytronics, a Bengaluru company focused on cable assemblies and connector solutions for critical systems.",
      },
      "/contact": {
        title: "Contact Skand Relaytronics | Bengaluru, India",
        description:
          "Contact Skand Relaytronics in Bengaluru about cable assemblies, connectors, and your project’s interconnect requirements.",
      },
      "/request-quote": {
        title: "Request a Quote | Skand Relaytronics",
        description:
          "Share your application, quantities, delivery needs, and technical requirements with the Skand Relaytronics team.",
        robots: "noindex,follow",
      },
    };
    const metadata = resourceMetadata || (product
      ? {
          title: `${product.title} | Skand Relaytronics`,
          description: product.heroDescription || product.summary,
        }
      : pageMetadata[currentPath] || {
          title: "Page not found | Skand Relaytronics",
          description: "The requested page could not be found.",
          robots: "noindex,follow",
        });
    const canonicalUrl = `https://skandrelaytronics.com${currentPath}`;
    document.title = metadata.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", metadata.description);
    document.querySelector('meta[name="robots"]')?.setAttribute("content", metadata.robots || "index,follow");
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl);

    const socialMetadata = {
      "og:title": metadata.title,
      "og:description": metadata.description,
      "og:url": canonicalUrl,
      "og:type": "website",
      "og:image": "https://skandrelaytronics.com/logo.png",
      "twitter:title": metadata.title,
      "twitter:description": metadata.description,
    };
    for (const [property, content] of Object.entries(socialMetadata)) {
      document.querySelector(`meta[property="${property}"], meta[name="${property}"]`)
        ?.setAttribute("content", content);
    }
  }, [currentPath]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="topline">
        <div className="shell topline-inner">
          <span>
            <span className="status-dot" />
            CONNECTING CRITICAL SYSTEMS
          </span>
          <span className="topline-right">MILITARY · DEFENSE · AEROSPACE · ROBOTICS</span>
        </div>
      </div>

      <header className="site-header">
        <div className="shell nav-inner">
          <a className="brand" href="/" aria-label="Skand Relaytronics home" onClick={closeMenu}>
            <img src="/logo.png" alt="Skand Relaytronics" />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
            <a href="/products" onClick={closeMenu}>Products</a>
            <a href="/resources" onClick={closeMenu}>Resources</a>
            <a href="/solutions" onClick={closeMenu}>Solutions</a>
            <a href="/industries" onClick={closeMenu}>Industries</a>
            <a href="/approach" onClick={closeMenu}>Our approach</a>
            <a href="/about" onClick={closeMenu}>About us</a>
            <a href="/contact" onClick={closeMenu}>Contact</a>
            <a className="nav-contact" href="/request-quote" onClick={closeMenu}>
              Request a quote <ArrowUpRight />
            </a>
          </nav>
        </div>
      </header>

      <main>
        {currentPath.startsWith("/resources") ? (
          <ResourcesPage path={currentPath} />
        ) : currentPath === "/" ? (
          <>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-grid" />
          <div className="shell hero-content">
            <div className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" />
              ENGINEERED FOR WHAT'S NEXT
            </div>
            <h1>
              When every
              <br />
              connection <span>counts.</span>
            </h1>
            <p className="hero-copy">
              Mission-ready cable assemblies and military-grade connectors for the systems
              that move us forward.
            </p>
            <div className="hero-actions">
              <a className="button button-blue" href="#solutions">
                Explore our solutions <ArrowRight />
              </a>
              <a className="text-link hero-text-link" href="#about">
                Discover Skand <ArrowUpRight />
              </a>
            </div>
            <div className="hero-index">
              <span>01</span>
              <span className="index-rule" />
              <span>BUILT FOR THE MISSION</span>
            </div>
          </div>
          <div className="hero-caption">
            <span>PRECISION IN EVERY CONNECTION</span>
            <span>SKAND RELAYTRONICS&nbsp; / &nbsp;EST. FOR THE FUTURE</span>
          </div>
          <a className="scroll-cue" href="#solutions" aria-label="Scroll to solutions">
            <span />
          </a>
        </section>

        <section className="intro-section" id="about">
          <div className="shell intro-grid">
            <div className="eyebrow intro-label">
              <span className="eyebrow-line" />
              BUILT AROUND RELIABILITY
            </div>
            <div className="intro-copy">
              <h2>
                Small connections.
                <br />
                <span>Big responsibility.</span>
              </h2>
              <p>
                The most advanced systems depend on the parts you don't see. We bring
                precision engineering and dependable interconnect solutions to complex,
                high-stakes applications.
              </p>
              <a className="text-link dark-link" href="#approach">
                How we work <ArrowRight />
              </a>
            </div>
            <div className="intro-stamp" aria-hidden="true">
              <HexMark />
              <span>ENGINEERED<br />TO CONNECT</span>
            </div>
          </div>
        </section>

        <section className="solutions-section section-pad" id="solutions">
          <div className="shell">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  WHAT WE DO
                </div>
                <h2>Connectivity, <span>considered.</span></h2>
              </div>
              <p>
                From standard components to application-specific assemblies, we help
                connect your most important systems.
              </p>
            </div>
            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.number}>
                  <div className="product-image-wrap">
                    <a
                      className="product-image-link"
                      href={`/products?search=${encodeURIComponent(product.title)}`}
                      aria-label={`View ${product.title} in products`}
                    >
                      <img src={product.image} alt={product.alt} loading="lazy" />
                    </a>
                    <span className="product-number">{product.number}</span>
                    <span className="product-tag">{product.tag}</span>
                  </div>
                  <div className="product-info">
                    <div>
                      <h3>
                        <a href={`/products?search=${encodeURIComponent(product.title)}`}>
                          {product.title}
                        </a>
                      </h3>
                      <p>{product.description}</p>
                    </div>
                    <a
                      href={`/products?search=${encodeURIComponent(product.title)}`}
                      aria-label={`View ${product.title} in products`}
                    >
                      <ArrowUpRight />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="section-footnote">
              <span>01 — 03</span>
              <span>CONNECTIVITY THAT MEETS THE MOMENT.</span>
              <a className="text-link dark-link" href="#contact">
                Discuss your requirements <ArrowRight />
              </a>
            </div>
          </div>
        </section>

        <section className="industries-section" id="industries">
          <div className="industries-image" />
          <div className="industries-shade" />
          <div className="shell industries-content">
            <div className="eyebrow light-eyebrow">
              <span className="eyebrow-line" />
              WHERE WE MAKE A DIFFERENCE
            </div>
            <div className="industries-layout">
              <div>
                <h2>
                  Ready for
                  <br />
                  <span>your world.</span>
                </h2>
                <p>
                  Different missions. One standard: dependable performance, engineered
                  around the application.
                </p>
              </div>
              <div className="sector-list">
                {sectors.map((sector) => (
                  <a
                    className="sector-row"
                    href={`/products?market=${encodeURIComponent(sector.market)}`}
                    key={sector.index}
                  >
                    <span className="sector-index">{sector.index}</span>
                    <span className="sector-copy">
                      <strong>{sector.title}</strong>
                      <small>{sector.detail}</small>
                    </span>
                    <ArrowUpRight />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="approach-section section-pad" id="approach">
          <div className="shell approach-grid">
            <div className="approach-heading">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                THE SKAND APPROACH
              </div>
              <h2>
                Detail is
                <br />
                <span>the difference.</span>
              </h2>
            </div>
            <div className="approach-body">
              <p className="approach-lead">
                Dependable performance starts long before a system is switched on.
              </p>
              <p>
                We focus on fit-for-purpose design, careful component selection, and
                thoughtful integration—so every connection has a reason to be there.
              </p>
              <div className="principles">
                <div><span>01</span>Application-led thinking</div>
                <div><span>02</span>Precision in the details</div>
                <div><span>03</span>Reliability by design</div>
              </div>
              <a className="button button-outline" href="#contact">
                Start a conversation <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        <section className="section-pad page-body local-presence-section" id="bengaluru-connectivity">
          <div className="shell">
            <div className="eyebrow"><span className="eyebrow-line" />BASED IN BENGALURU, INDIA</div>
            <h2>Interconnect solutions for <span>demanding applications.</span></h2>
            <p>
              Skand Relaytronics Pvt Ltd is based at LVS HEIGHT, Hallehalli Main Road,
              TC Palya, Bangalore – 560036. We work with engineering and procurement
              teams on cable assemblies, wire harnesses, circular connectors, RF and
              microwave interconnects, and application-specific connectivity for
              aerospace, defence, avionics and robotics projects.
            </p>
            <p>
              Contact our team to discuss your drawing, interface requirements,
              quantities, test expectations and project timeline.
            </p>
            <a className="button button-blue" href="/contact">Contact our Bengaluru team <ArrowUpRight /></a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="shell contact-inner">
            <div className="contact-mark"><HexMark /></div>
            <div className="eyebrow light-eyebrow">
              <span className="eyebrow-line" />
              LET'S GET CONNECTED
            </div>
            <h2>
              Your mission.
              <br />
              <span>Our next connection.</span>
            </h2>
            <p>
              Have a project in mind? Tell us what you're building and let's explore
              the right interconnect solution.
            </p>
            <a
              className="button button-blue"
              href="/contact"
            >
              Get in touch <ArrowUpRight />
            </a>
          </div>
          <div className="contact-coordinates" aria-hidden="true">SR / CONNECTED BY DESIGN</div>
        </section>
          </>
        ) : (
          <InteriorPage path={currentPath} />
        )}
      </main>

      <footer className="site-footer">
        <div className="shell footer-main">
          <a className="footer-brand" href="/">
            <img src="/logo.png" alt="Skand Relaytronics" />
          </a>
          <p>Engineered connectivity<br />for critical systems.</p>
          <div className="footer-nav">
            <a href="/products">Products</a>
            <a href="/resources">Engineering resources</a>
            <a href="/solutions">Solutions</a>
            <a href="/industries">Industries</a>
            <a href="/approach">Our approach</a>
            <a href="/about">About us</a>
            <a href="/contact">Contact</a>
            <a href="/request-quote">Request a quote</a>
          </div>
          <div className="footer-social-icons" role="group" aria-label="Social media">
            <span role="img" aria-label="Twitter">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M5 4 19 20M19 4 5 20" />
              </svg>
            </span>
            <a
              href="https://www.facebook.com/people/SKAND-Relaytronics-Private-Limited/61597193590257/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M13.5 21v-8h2.8l.4-3h-3.2V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.6v8h3.4Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/skandrelaytronics/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <rect x="4" y="4" width="16" height="16" rx="4" />
                <circle cx="12" cy="12" r="3.5" />
                <circle className="footer-social-dot" cx="17.5" cy="6.8" r="1" />
              </svg>
            </a>
            <span role="img" aria-label="LinkedIn">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M6.5 9v9M6.5 6.5v.1M11 18v-9m0 4c0-2.2 1.2-3.2 3-3.2s3 1 3 3.2v5" />
              </svg>
            </span>
          </div>
          <a className="back-top" href="/" aria-label="Back to top">
            <ArrowUpRight />
          </a>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Skand Relaytronics. All rights reserved.</span>
          <span>BUILT FOR WHAT MATTERS.</span>
        </div>
      </footer>
    </>
  );
}

export default App;
