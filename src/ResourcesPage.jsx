import { resources, resourcePath } from "./resources.js";

function ResourceCard({ resource }) {
  return (
    <article className="page-sector-card">
      <span>{resource.category} · {resource.readTime}</span>
      <h3>{resource.title}</h3>
      <p>{resource.description}</p>
      <a className="text-link dark-link" href={resourcePath(resource.slug)}>Read the guide <span aria-hidden="true">→</span></a>
    </article>
  );
}

function ResourceArticle({ resource }) {
  return (
    <>
      <section className="section-pad page-body">
        <div className="shell">
          <div className="eyebrow"><span className="eyebrow-line" />{resource.category} · {resource.readTime}</div>
          <h1>{resource.title}</h1>
          <p className="product-detail-copy">{resource.description}</p>
          <p className="product-detail-copy">{resource.intro}</p>
          {resource.sections.map((section) => (
            <section className="product-specifications" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            </section>
          ))}
          <p>Every project should be checked against its approved drawings, applicable standards, component manufacturer data and customer acceptance criteria. The information in this guide is general engineering guidance, not a declaration of product certification or qualification.</p>
          <p><a className="text-link dark-link" href={resource.relatedHref}>{resource.relatedLabel} <span aria-hidden="true">→</span></a></p>
          <p><a className="text-link dark-link" href="/resources">Back to engineering resources</a></p>
        </div>
      </section>
    </>
  );
}

export default function ResourcesPage({ path }) {
  const slug = path.replace(/^\/resources\/?/, "");
  const resource = resources.find((item) => item.slug === slug);

  if (resource) return <ResourceArticle resource={resource} />;

  return (
    <>
      <section className="section-pad page-body">
        <div className="shell">
          <div className="eyebrow"><span className="eyebrow-line" />ENGINEERING RESOURCES</div>
          <h1>Practical guidance for interconnect projects.</h1>
          <p className="product-detail-copy">Explore technical checklists and engineering considerations for cable assemblies, connectors and RF interconnects. Use these guides to prepare clearer technical enquiries and align requirements before quotation.</p>
          <div className="page-sector-grid">
            {resources.map((item) => <ResourceCard key={item.slug} resource={item} />)}
          </div>
          <p>Have a drawing, specification or application to discuss? <a href="/request-quote">Send our team an RFQ</a>.</p>
        </div>
      </section>
    </>
  );
}
