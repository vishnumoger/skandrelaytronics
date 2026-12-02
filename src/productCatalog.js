import catalogText from "./product-catalog.tsv?raw";

const imageSources = [
  "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=960&q=85",
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=960&q=85",
  "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=960&q=85",
];

const familyRules = [
  ["RF & microwave assemblies", /\brf\b|coax|microwave|satcom|antenna|phase-matched/i],
  ["Fiber-optic assemblies", /fiber|fibre|optical/i],
  ["Test & ground-support equipment", /\bate\b|test fixture|test adapter|egse|ground-support|ground support|simulator/i],
  ["Box build & interface assemblies", /box build|junction box|interface panel/i],
  ["Lifecycle & repair services", /repair|replacement|obsolescence|legacy-fleet/i],
  ["Harness accessories", /backshell|braid|conduit|wire-marking|accessory kit/i],
  ["Data & signal harnesses", /ethernet|quadrax|vpx|1553|spacewire|spacefibre|micro-d|d-sub|databus/i],
  ["Platform harnesses", /vehicle|shelter|shipboard|submarine|underwater|soldier|weapon-station|uav|drone|aircraft|ewis|payload|launch vehicle/i],
];

const marketRules = [
  ["Aerospace & Aviation", /aerospace|aviation|aircraft|airframe|avionics|uav|uas|flight|gimbal|payload|missile|interceptor/i],
  ["Defence & Military", /defen[cs]e|military|tactical|weapon|missile|counter-uas|armou?red|soldier|radar|\bew\b|naval|shipboard/i],
  ["Space & Satellite", /space|satellite|leo|launch vehicle|spacewire|spacefibre|egse/i],
  ["RF & Microwave", /\brf\b|coax|microwave|satcom|antenna|phase-matched/i],
  ["Avionics & Mission Systems", /avionics|mission system|1553|c4isr|vpx|openvpx/i],
  ["Naval & Subsea", /naval|shipboard|submarine|underwater|subsea|maritime/i],
  ["Land & Tactical Systems", /vehicle|shelter|land defence|land defense|soldier|tactical|armou?red/i],
  ["Test & Ground Support", /\bate\b|test|egse|\bgse\b|simulat|ground support|fixture/i],
  ["Robotics & Electro-Optics", /robot|eo\/ir|gimbal|camera|electro-optical/i],
  ["Harsh Environments", /harsh-environment|high-temperature|arctic|extreme-cold|pressure-rated|underwater/i],
  ["Communications & Networking", /communications|network|ethernet|satcom|spacewire|spacefibre|tactical comms/i],
  ["Systems Integration & Sustainment", /systems integration|mro|lifecycle|obsolescence|repair|interface panel|box build/i],
];

const applicationRules = [
  ["Radar & electronic warfare", /radar|\bew\b|electronic warfare|counter-uas|air-defence|air defense/i],
  ["RF & microwave systems", /\brf\b|coax|microwave|antenna|satcom|phase-matched/i],
  ["Aircraft & flight systems", /aircraft|ewis|avionics|uav|drone|launch vehicle|missile|interceptor|flight simulator/i],
  ["Spacecraft & satellite systems", /space|satellite|leo|spacewire|spacefibre|egse|launch vehicle/i],
  ["Data networking & computing", /ethernet|vpx|1553|spacewire|spacefibre|c4isr|computing|databus|quadrax/i],
  ["Power & control systems", /power|control|battery|distribution|actuator|sensor/i],
  ["Test & ground support", /\bate\b|test|fixture|simulator|egse|\bgse\b|ground support/i],
  ["Vehicle & tactical systems", /vehicle|shelter|tactical|soldier|land defence|land defense|armou?red/i],
  ["Naval & subsea systems", /naval|shipboard|submarine|underwater|subsea|maritime/i],
  ["Robotics & electro-optical payloads", /robot|eo\/ir|gimbal|camera|payload|electro-optical/i],
  ["Systems integration & enclosures", /box build|junction box|interface panel|lru|systems integration/i],
  ["Lifecycle & obsolescence support", /repair|replacement|obsolescence|legacy|mro/i],
  ["Harsh-environment cabling", /high-temperature|arctic|extreme-cold|uv-hardened|pressure-rated|harsh-environment/i],
];

const imageAlt = [
  "Precision components on an engineering workbench",
  "Electronic and industrial engineering components",
  "Technical cable assembly and engineering work",
];

function createSlug(title) {
  return title
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getFamily(title, segment) {
  const text = `${title} ${segment}`;
  return familyRules.find(([, pattern]) => pattern.test(text))?.[0] ?? "Cable & harness assemblies";
}

function getTags(text, rules) {
  const tags = rules.filter(([, pattern]) => pattern.test(text)).map(([tag]) => tag);
  return tags.length > 0 ? tags : ["General interconnects"];
}

function splitSpecification(specification) {
  return specification
    .split(/(?<=[.!?])\s+(?=[A-Z])/u)
    .map((item) => item.trim())
    .filter(Boolean);
}

function createHeroTitle(title) {
  const words = title.split(/\s+/);
  const splitAt = Math.max(1, Math.ceil(words.length / 2));
  return [words.slice(0, splitAt).join(" "), `${words.slice(splitAt).join(" ")}.`];
}

const groupedProducts = new Map();

for (const line of catalogText.split(/\r?\n/)) {
  if (!line.trim()) {
    continue;
  }

  const [titleValue, segmentValue, ...specificationParts] = line.split("\t");
  const title = titleValue?.trim();
  const segment = segmentValue?.trim();
  const specification = specificationParts.join("\t").trim();

  if (!title || !segment || !specification) {
    throw new Error("Invalid product catalog row: expected product, segment, and specification.");
  }

  const slug = createSlug(title);
  const existing = groupedProducts.get(slug);

  if (existing) {
    existing.specifications.add(specification);
    continue;
  }

  groupedProducts.set(slug, {
    slug,
    title,
    segment,
    specifications: new Set([specification]),
  });
}

export const catalogProducts = [...groupedProducts.values()].map((item, index) => {
  const specification = [...item.specifications].join(" ");
  const titleAndSegment = `${item.title} ${item.segment}`;
  const heroText = createHeroTitle(item.title);
  const imageIndex = index % imageSources.length;
  const specificationPoints = splitSpecification(specification);

  return {
    slug: item.slug,
    number: String(index + 1).padStart(2, "0"),
    title: item.title,
    heroTitle: heroText[0],
    heroAccent: heroText[1],
    category: item.segment,
    segment: item.segment,
    family: getFamily(item.title, item.segment),
    markets: getTags(titleAndSegment, marketRules),
    applications: getTags(titleAndSegment, applicationRules),
    heroDescription: specificationPoints.slice(0, 2).join(" "),
    image: item.slug === "mil-dtl-38999-circular-connector-harness"
      ? "/mil-dtl-38999-circular-connector-harness.png"
      : imageSources[imageIndex],
    alt: item.slug === "mil-dtl-38999-circular-connector-harness"
      ? "MIL-DTL-38999 circular connector harness with circular connector and cable assembly"
      : `${item.title} product example`,
    summary: specification,
    overview: specificationPoints[0] ?? specification,
    specifications: specificationPoints,
  };
});
