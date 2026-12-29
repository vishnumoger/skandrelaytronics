import { useEffect, useRef, useState } from "react";
import { catalogProducts } from "./productCatalog.js";
import { sectors } from "./content.js";
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE_CONTACTS } from "./contactInfo.js";
import "./interior-pages.css";

const MAX_UPLOAD_COUNT = 10;
const MAX_UPLOAD_SIZE = 25 * 1024 * 1024;
const ALLOWED_UPLOAD_EXTENSIONS = /\.(pdf|xls|xlsx|csv|dwg|dxf|dwf|step|stp|png|jpe?g|gif|txt)$/i;
const EXCLUDED_GALLERY_IMAGE = "https://images.unsplash.com/photo-1581092160562-40aa08e78837";

const productGalleryImages = [...new Map(
  catalogProducts.map(({ image, alt, title }) => [image, { src: image, alt, title }]),
).values()].filter((image) => !image.src.startsWith(EXCLUDED_GALLERY_IMAGE));

const milDtlConnectorImage = {
  src: "/mil-dtl-38999-connector-gallery.png",
  alt: "MIL-DTL-38999 circular connector plug and receptacle",
  title: "MIL-DTL-38999 circular connector",
};

const milDtlConnectorDetailImage = {
  src: "/mil-dtl-38999-connector-gallery-detail.png",
  alt: "Close-up of a MIL-DTL-38999 circular connector",
  title: "MIL-DTL-38999 connector close-up",
};

const microDDSubImages = [
  {
    src: "/micro-d-d-sub-connector-pin-header.png",
    alt: "Micro-D and D-sub connector with exposed pin contacts",
    title: "Micro-D and D-sub pin connector",
  },
  {
    src: "/micro-d-d-sub-connector-receptacle.png",
    alt: "Micro-D and D-sub connector receptacle",
    title: "Micro-D and D-sub receptacle connector",
  },
];

const pageDetails = {
  "/products": {
    label: "OUR PRODUCTS",
    title: "Products that connect",
    accent: "critical systems.",
    description:
      "Browse cable and harness assemblies, RF and fibre interconnects, data systems, test equipment, platform wiring, and specialist integration products.",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1800&q=85",
  },
  "/solutions": {
    label: "OUR SOLUTIONS",
    title: "Connectivity for",
    accent: "complex systems.",
    description:
      "From a component selection to a custom assembly, find an interconnect approach shaped around your application.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1800&q=85",
  },
  "/industries": {
    label: "INDUSTRIES WE SERVE",
    title: "Engineered for",
    accent: "your environment.",
    description:
      "Supporting aerospace, defense, avionics, and robotics with connectivity designed for demanding operating conditions.",
    image:
      "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=1800&q=85",
  },
  "/approach": {
    label: "THE SKAND APPROACH",
    title: "Precision by",
    accent: "design.",
    description:
      "Thoughtful engineering starts with understanding the application, then getting every connection right.",
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1800&q=85",
  },
  "/about": {
    label: "ABOUT SKAND",
    title: "Connectivity with",
    accent: "purpose.",
    description:
      "Skand Relaytronics focuses on dependable interconnect solutions for aerospace, defense, avionics, and robotics.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=85",
  },
  "/contact": {
    label: "GET IN TOUCH",
    title: "Let's start a",
    accent: "conversation.",
    description:
      "Tell us about your system, operating environment, and interconnect requirements. We’d be glad to hear about your project.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=85",
  },
  "/request-quote": {
    label: "REQUEST A QUOTE",
    title: "Let's scope your",
    accent: "next project.",
    description:
      "Share your application, quantities, delivery needs, and technical requirements with our team.",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1800&q=85",
  },
};

const solutionItems = [
  {
    number: "01",
    title: "Application-first design",
    description:
      "Start with the system, environment, and interface requirements to shape a practical connectivity approach.",
  },
  {
    number: "02",
    title: "Component selection",
    description:
      "Identify connector and cable options that suit the mechanical, electrical, and environmental needs of the application.",
  },
  {
    number: "03",
    title: "Assembly integration",
    description:
      "Bring the right components together into cable assemblies and interconnects designed for the intended system.",
  },
];

const approachSteps = [
  ["01", "Understand the application", "We begin with your operating environment, system interfaces, and project requirements."],
  ["02", "Shape the solution", "We consider connector, cable, and assembly choices around the needs of your design."],
  ["03", "Connect with confidence", "A considered interconnect solution helps support dependable system integration."],
];

function PageHero({ page }) {
  return (
    <section className="page-hero">
      <div
        className="page-hero-image"
        aria-hidden="true"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(10, 21, 31, .94), rgba(10, 21, 31, .62)), url("${page.image}")` }}
      />
      <div className="shell page-hero-content">
        <div className="eyebrow hero-eyebrow">
          <span className="eyebrow-line" />
          {page.label}
        </div>
        <h1>
          {page.title}
          <br />
          <span>{page.accent}</span>
        </h1>
        <p>{page.description}</p>
        <div className="page-breadcrumb">
          <a href="/">HOME</a>
          <span>/</span>
          {page.parent && (
            <>
              <a href={page.parent.href}>{page.parent.label}</a>
              <span>/</span>
            </>
          )}
          <span>{page.breadcrumbLabel || page.label}</span>
        </div>
      </div>
    </section>
  );
}

function ProductCatalogCards({ products: visibleProducts }) {
  if (visibleProducts.length === 0) {
    return (
      <div className="catalog-empty-state" role="status">
        <h3>No matching products</h3>
        <p>Try a different search term or adjust your filters.</p>
      </div>
    );
  }

  return (
    <div className="catalog-product-list">
      {visibleProducts.map((product) => (
        <article className="catalog-product" key={product.slug}>
          <a
            className="catalog-product-image"
            href={`/products/${product.slug}`}
            aria-label={`View ${product.title}`}
          >
            <img src={product.image} alt={product.alt} loading="lazy" />
          </a>
          <div className="catalog-product-copy">
            <span className="catalog-product-category">{product.category}</span>
            <h3>{product.title}</h3>
            <p className="catalog-product-summary">{product.summary}</p>
            <a className="text-link dark-link catalog-product-link" href={`/products/${product.slug}`}>
              More details <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

function PageCallout({ title = "Have a project in mind?", children }) {
  return (
    <section className="page-callout">
      <div className="shell page-callout-inner">
        <div>
          <div className="eyebrow light-eyebrow">
            <span className="eyebrow-line" />
            LET'S GET CONNECTED
          </div>
          <h2>{title}</h2>
          <p>{children}</p>
        </div>
        <a
          className="button button-blue"
          href="/contact"
        >
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

function ProductsPage() {
  const searchParams = new URLSearchParams(window.location.search);
  const requestedMarket = searchParams.get("market");
  const requestedSearch = searchParams.get("search") ?? "";
  const availableMarkets = new Set(catalogProducts.flatMap((product) => product.markets));
  const [search, setSearch] = useState(requestedSearch);
  const [family, setFamily] = useState("");
  const [market, setMarket] = useState(() =>
    availableMarkets.has(requestedMarket) ? requestedMarket : "",
  );
  const [application, setApplication] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const catalogToolbarRef = useRef(null);
  const productsPerPage = 20;
  const productFamilies = [...new Set(catalogProducts.map((product) => product.family))].sort();
  const markets = [...new Set(catalogProducts.flatMap((product) => product.markets))].sort();
  const applications = [...new Set(catalogProducts.flatMap((product) => product.applications))].sort();

  useEffect(() => {
    if (market || search) {
      catalogToolbarRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  const searchTerm = search.trim().toLocaleLowerCase();
  const searchAliases = {
    "military-grade connectors": ["military", "connector"],
    "custom interconnects": ["custom", "interconnect"],
  };
  const filteredProducts = catalogProducts.filter((product) => {
    const searchableText = [
      product.title,
      product.category,
      product.family,
      product.summary,
      product.overview,
      ...product.markets,
      ...product.applications,
      ...product.specifications,
    ].join(" ").toLocaleLowerCase();
    const searchMatches = searchAliases[searchTerm]
      ? searchAliases[searchTerm].every((term) => searchableText.includes(term))
      : searchableText.includes(searchTerm);

    return (
      (!searchTerm || searchMatches) &&
      (!family || product.family === family) &&
      (!market || product.markets.includes(market)) &&
      (!application || product.applications.includes(application))
    );
  });
  const pageCount = Math.ceil(filteredProducts.length / productsPerPage);
  const firstProductIndex = (currentPage - 1) * productsPerPage;
  const visibleProducts = filteredProducts.slice(firstProductIndex, firstProductIndex + productsPerPage);

  return (
    <>
      <section className="section-pad page-body">
        <div className="shell">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" />PRODUCT PORTFOLIO</div>
              <h2>Interconnects, <span>made purposeful.</span></h2>
            </div>
            <p>Search by product family, market, or application to find the right interconnect product.</p>
          </div>
          <div className="catalog-toolbar" aria-label="Filter products" ref={catalogToolbarRef}>
            <label className="catalog-search">
              <input
                type="search"
                aria-label="Search products"
                placeholder="Product search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
              />
              <span className="catalog-search-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="10.8" cy="10.8" r="6.8" />
                  <path d="m16 16 4.5 4.5" />
                </svg>
              </span>
              <button
                type="button"
                aria-label="Clear product search"
                disabled={!search}
                onClick={() => setSearch("")}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </label>
            <label className="catalog-filter">
              <span className="visually-hidden">Filter by product family</span>
              <select value={family} onChange={(event) => {
                setFamily(event.target.value);
                setCurrentPage(1);
              }}>
                <option value="">All product families</option>
                {productFamilies.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label className="catalog-filter">
              <span className="visually-hidden">Filter by market</span>
              <select value={market} onChange={(event) => {
                setMarket(event.target.value);
                setCurrentPage(1);
              }}>
                <option value="">All markets</option>
                {markets.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label className="catalog-filter">
              <span className="visually-hidden">Filter by application</span>
              <select value={application} onChange={(event) => {
                setApplication(event.target.value);
                setCurrentPage(1);
              }}>
                <option value="">All applications</option>
                {applications.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
          </div>
          <p className="catalog-results" aria-live="polite">
            {filteredProducts.length === 0
              ? `Showing 0 of ${filteredProducts.length} products`
              : `Showing ${firstProductIndex + 1}–${Math.min(firstProductIndex + productsPerPage, filteredProducts.length)} of ${filteredProducts.length} products`}
          </p>
          <ProductCatalogCards products={visibleProducts} />
          {pageCount > 1 && (
            <nav className="catalog-pagination" aria-label="Product pages">
              <button
                type="button"
                onClick={() => setCurrentPage((page) => page - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              <span aria-current="page">Page {currentPage} of {pageCount}</span>
              <button
                type="button"
                onClick={() => setCurrentPage((page) => page + 1)}
                disabled={currentPage === pageCount}
              >
                Next
              </button>
            </nav>
          )}
          {(search || family || market || application) && (
            <button
              className="catalog-reset"
              type="button"
              onClick={() => {
                setSearch("");
                setFamily("");
                setMarket("");
                setApplication("");
                setCurrentPage(1);
              }}
            >
              Clear all filters
            </button>
          )}
        </div>
      </section>
      <PageCallout>Share your application requirements and start a conversation with our team.</PageCallout>
    </>
  );
}

function SolutionsPage() {
  return (
    <>
      <section className="section-pad page-body">
        <div className="shell">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" />HOW WE HELP</div>
              <h2>From requirement <span>to connection.</span></h2>
            </div>
            <p>Each application has its own constraints. Our solutions start by understanding what your system needs.</p>
          </div>
          <div className="page-feature-grid">
            {solutionItems.map((item) => (
              <article className="page-feature-card" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <div className="page-inline-link">
            <a className="text-link dark-link" href="/products">Explore products <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
      <PageCallout>Let us know what you're connecting and what the application demands.</PageCallout>
    </>
  );
}

function IndustriesPage() {
  return (
    <>
      <section className="section-pad page-body">
        <div className="shell">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" />OUR INDUSTRIES</div>
              <h2>Built around <span>the mission.</span></h2>
            </div>
            <p>Different operating environments call for carefully considered connectivity.</p>
          </div>
          <div className="page-sector-grid">
            {sectors.map((sector) => (
              <a
                className="page-sector-card"
                href={`/products?market=${encodeURIComponent(sector.market)}`}
                key={sector.index}
              >
                <span>{sector.index}</span>
                <h3>{sector.title}</h3>
                <p>{sector.detail}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
      <PageCallout>Discuss the requirements and operating conditions of your application.</PageCallout>
    </>
  );
}

function ApproachPage() {
  return (
    <>
      <section className="section-pad page-body">
        <div className="shell">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" />A THOUGHTFUL PROCESS</div>
              <h2>Details connect <span>the whole.</span></h2>
            </div>
            <p>We keep the application at the center of the conversation—from initial requirements through solution selection.</p>
          </div>
          <div className="approach-steps">
            {approachSteps.map(([number, title, description]) => (
              <article className="approach-step" key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <PageCallout>Tell us what you are building and the connection you need.</PageCallout>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <section className="section-pad page-body">
        <div className="shell about-page-grid">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" />WHO WE ARE</div>
            <h2>Focused on what<br /><span>connects it all.</span></h2>
          </div>
          <div className="about-page-copy">
            <p className="about-lead">Skand Relaytronics specializes in cable assemblies and military-grade connector solutions for demanding applications.</p>
            <p>We support teams working across aerospace, defense, avionics, and robotics with a focus on considered engineering and dependable system connectivity.</p>
            <a className="text-link dark-link" href="/approach">Learn about our approach <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
      <PageCallout>We welcome conversations about your application and interconnect requirements.</PageCallout>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <section className="section-pad page-body">
        <div className="shell contact-page-grid">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" />TELL US ABOUT YOUR PROJECT</div>
            <h2>What are you<br /><span>working on?</span></h2>
          </div>
          <div className="contact-page-copy">
            <p>Share a few details about your system, application, or connectivity challenge to start a conversation.</p>
            <a className="button button-blue" href="/request-quote">
              Request a quote <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="shell contact-details-grid">
          <article className="contact-detail-card">
            <span>ADDRESS</span>
            <address>
              {CONTACT_ADDRESS.map((line) => <span key={line}>{line}<br /></span>)}
            </address>
            <p>Serving engineering and manufacturing customers in Bengaluru and across India.</p>
            <a
              className="text-link dark-link"
              href="https://www.google.com/maps/search/?api=1&query=LVS+HEIGHT%2C+Hallehalli+Main+Road%2C+TC+Palya%2C+Bangalore+560036"
              target="_blank"
              rel="noopener noreferrer"
            >
              View address on Google Maps <span aria-hidden="true">↗</span>
            </a>
          </article>
          <article className="contact-detail-card">
            <span>EMAIL</span>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </article>
          <article className="contact-detail-card">
            <span>PHONE</span>
            <address>
              {CONTACT_PHONE_CONTACTS.map(({ name, phone }) => (
                <div key={name}>
                  {name}: <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
                </div>
              ))}
            </address>
          </article>
        </div>
      </section>
    </>
  );
}

function RequestQuotePage() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [fileError, setFileError] = useState("");
  const [submitStatus, setSubmitStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (event) => {
    const input = event.currentTarget;
    const files = Array.from(input.files ?? []);

    if (files.length > MAX_UPLOAD_COUNT) {
      setFileError(`Choose no more than ${MAX_UPLOAD_COUNT} files.`);
      setSelectedFiles([]);
      input.value = "";
      return;
    }

    const oversizedFile = files.find((file) => file.size > MAX_UPLOAD_SIZE);
    if (oversizedFile) {
      setFileError(`${oversizedFile.name} is larger than 25 MB.`);
      setSelectedFiles([]);
      input.value = "";
      return;
    }

    const unsupportedFile = files.find((file) => !ALLOWED_UPLOAD_EXTENSIONS.test(file.name));
    if (unsupportedFile) {
      setFileError(`${unsupportedFile.name} has an unsupported file type.`);
      setSelectedFiles([]);
      input.value = "";
      return;
    }

    setSelectedFiles(files);
    setFileError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (fileError) {
      return;
    }
    setIsSubmitting(true);
    setSubmitStatus("");

    try {
      const formData = new FormData(form);
      const response = await fetch("/api/request-quote", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Could not send your quote request.");
      }

      setSubmitStatus("Your quote request and attachments were sent successfully.");
      form.reset();
      setSelectedFiles([]);
      setFileError("");
    } catch (error) {
      setSubmitStatus(error.message || "Could not send your quote request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="section-pad page-body quote-page">
        <div className="shell">
          <div className="quote-intro">
            <div className="eyebrow"><span className="eyebrow-line" />QUOTE REQUEST</div>
            <h2>Tell us what your<br /><span>project requires.</span></h2>
            <p>Complete the details below and submit your RFQ securely to our sales team.</p>
          </div>
          <form className="quote-form" onSubmit={handleSubmit}>
            <section className="quote-form-section" aria-labelledby="quote-contact-heading">
              <h3 id="quote-contact-heading">Contact information</h3>
              <div className="quote-fields-grid">
                <label className="quote-field">
                  Company name <span aria-hidden="true">*</span>
                  <input name="companyName" type="text" autoComplete="organization" required />
                </label>
                <label className="quote-field">
                  Contact name <span aria-hidden="true">*</span>
                  <input name="contactName" type="text" autoComplete="name" required />
                </label>
                <label className="quote-field">
                  Business email <span aria-hidden="true">*</span>
                  <input name="businessEmail" type="email" autoComplete="email" required />
                </label>
                <label className="quote-field">
                  Phone
                  <input name="phone" type="tel" autoComplete="tel" />
                </label>
              </div>
            </section>

            <section className="quote-form-section" aria-labelledby="quote-requirements-heading">
              <h3 id="quote-requirements-heading">Project requirements</h3>
              <div className="quote-fields-grid">
                <label className="quote-field">
                  Product / application <span aria-hidden="true">*</span>
                  <select name="productApplication" defaultValue="" required>
                    <option value="" disabled>Select a product or application</option>
                    <option>Cable</option>
                    <option>Connector</option>
                    <option>Cable assembly</option>
                    <option>Wire harness</option>
                    <option>RF / microwave</option>
                    <option>Fiber-optic</option>
                    <option>Data / signal</option>
                    <option>Other</option>
                  </select>
                </label>
                <label className="quote-field">
                  Estimated quantity <span aria-hidden="true">*</span>
                  <select name="quantity" defaultValue="" required>
                    <option value="" disabled>Select an estimated quantity</option>
                    <option>Prototype</option>
                    <option>1–10 units</option>
                    <option>11–50 units</option>
                    <option>51–250 units</option>
                    <option>251–1,000 units</option>
                    <option>More than 1,000 units</option>
                  </select>
                </label>
                <label className="quote-field">
                  Required delivery date
                  <input name="deliveryDate" type="date" />
                </label>
                <label className="quote-field quote-field-full">
                  Project description <span aria-hidden="true">*</span>
                  <textarea
                    name="projectDescription"
                    rows="4"
                    maxLength="1200"
                    placeholder="Application, operating environment, key interfaces, and technical requirements..."
                    required
                  />
                </label>
                <label className="quote-field">
                  Testing requirements
                  <textarea name="testingRequirements" rows="3" maxLength="800" />
                </label>
                <label className="quote-field">
                  Certification / qualification requirements
                  <textarea name="certificationRequirements" rows="3" maxLength="800" />
                </label>
              </div>
            </section>

            <section className="quote-form-section" aria-labelledby="quote-files-heading">
              <h3 id="quote-files-heading">Drawings &amp; supporting documents</h3>
              <label className="quote-upload">
                <span>Choose technical files</span>
                <input
                  name="supportingFiles"
                  type="file"
                  accept=".pdf,.xls,.xlsx,.csv,.dwg,.dxf,.dwf,.step,.stp,.png,.jpg,.jpeg,.gif,.txt"
                  multiple
                  onChange={handleFileChange}
                  aria-describedby={fileError ? "quote-upload-note quote-file-error" : "quote-upload-note"}
                />
                <small id="quote-upload-note">PDF, Excel, CSV, DWG, DWF, STEP, images, and TXT. Up to 25 MB each; maximum 10 files.</small>
              </label>
              {fileError && <p className="quote-file-error" id="quote-file-error" role="alert">{fileError}</p>}
              {selectedFiles.length > 0 && (
                <p className="quote-selected-files" aria-live="polite">
                  Selected: {selectedFiles.map((file) => file.name).join(", ")}
                </p>
              )}
              <p className="quote-privacy-note">
                Selected files are uploaded securely with the quote request.
              </p>
            </section>

            <div className="quote-submit-row">
              <button className="button button-blue" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Submit RFQ"} <span aria-hidden="true">→</span>
              </button>
              <span>Required fields are marked with an asterisk.</span>
            </div>
            {submitStatus && (
              <p className="quote-submit-status" role="status">
                {submitStatus}
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

function ProductDetailPage({ product }) {
  const isMilDtl38999Product = product.slug === "mil-dtl-38999-circular-connector-harness";
  const isMicroDDSubProduct = product.slug === "micro-d-and-d-sub-harness";
  const primaryImage = productGalleryImages.find((image) => image.src === product.image)
    ?? (isMicroDDSubProduct ? microDDSubImages[0] : productGalleryImages[0]);
  const productImages = [
    primaryImage,
    ...(isMilDtl38999Product ? [milDtlConnectorImage] : []),
    ...(isMilDtl38999Product ? [milDtlConnectorDetailImage] : []),
    ...(isMicroDDSubProduct
      ? microDDSubImages.filter((image) => image.src !== primaryImage.src)
      : []),
    ...(!isMilDtl38999Product && !isMicroDDSubProduct
      ? productGalleryImages.filter((image) => image.src !== primaryImage.src)
      : []),
  ];
  const [selectedImage, setSelectedImage] = useState(productImages[0]);
  const [isMarqueeMoving, setIsMarqueeMoving] = useState(false);
  const page = {
    label: product.category,
    title: product.heroTitle,
    accent: product.heroAccent,
    description: product.heroDescription,
    image: product.image,
    parent: { href: "/products", label: "PRODUCTS" },
    breadcrumbLabel: product.title.toUpperCase(),
  };

  return (
    <>
      <PageHero page={page} />
      <section className="section-pad page-body product-detail">
        <div className="shell">
          <div className="product-detail-overview">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" />PRODUCT OVERVIEW</div>
              <h2>Engineered around <span>the application.</span></h2>
              <p className="product-detail-copy">{product.overview}</p>
              {product.note && <p className="product-detail-note">{product.note}</p>}
            </div>
            <aside className="product-facts">
              <div className="product-fact">
                <span>SEGMENT</span>
                <strong>{product.segment}</strong>
              </div>
              <div className="product-facts-image-frame">
                <img
                  className="product-facts-image"
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                />
              </div>
              <div
                className={`product-image-marquee${isMarqueeMoving ? " is-moving" : ""}`}
                role="region"
                aria-label="Product image gallery"
                onPointerMove={() => setIsMarqueeMoving(false)}
              >
                <div className="product-image-marquee-track">
                  {[false, true].map((isDuplicate) => (
                    <div
                      className="product-image-marquee-group"
                      aria-hidden={isDuplicate ? "true" : undefined}
                      key={String(isDuplicate)}
                    >
                      {productImages.map((image) => (
                        <button
                          className="product-image-thumbnail"
                          type="button"
                          aria-label={`Show ${image.title} image`}
                          aria-pressed={selectedImage.src === image.src}
                          tabIndex={isDuplicate ? -1 : undefined}
                          onClick={() => {
                            setSelectedImage(image);
                            setIsMarqueeMoving(true);
                          }}
                          key={image.src}
                        >
                          <img src={image.src} alt="" loading="lazy" />
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
          <div className="product-specifications">
            <div className="eyebrow"><span className="eyebrow-line" />PRODUCT SPECIFICATION</div>
            <ul>
              {product.specifications.map((specification) => (
                <li key={specification}>{specification}</li>
              ))}
            </ul>
            <p className="product-specification-note">
              Final configuration and acceptance criteria are confirmed against the applicable project drawings, interface documents, and component datasheets.
            </p>
          </div>
          <a className="text-link dark-link back-to-products" href="/products">
            <span aria-hidden="true">←</span> Back to products
          </a>
        </div>
      </section>
      <PageCallout title="Discuss this product">
        Contact us to discuss application requirements and the details for your project.
      </PageCallout>
    </>
  );
}

export default function InteriorPage({ path }) {
  const product = catalogProducts.find((item) => path === `/products/${item.slug}`);
  const page = pageDetails[path];

  if (product) {
    return <ProductDetailPage product={product} />;
  }

  if (!page) {
    return (
      <>
        <PageHero page={{
          label: "PAGE NOT FOUND",
          title: "This connection",
          accent: "is unavailable.",
          description: "The page you requested could not be found.",
          image: pageDetails["/about"].image,
        }} />
        <section className="section-pad page-body">
          <div className="shell"><a className="button button-blue" href="/">Return home</a></div>
        </section>
      </>
    );
  }

  const PageContent = {
    "/products": ProductsPage,
    "/solutions": SolutionsPage,
    "/industries": IndustriesPage,
    "/approach": ApproachPage,
    "/about": AboutPage,
    "/contact": ContactPage,
    "/request-quote": RequestQuotePage,
  }[path];

  return (
    <>
      <PageHero page={page} />
      <PageContent />
    </>
  );
}
