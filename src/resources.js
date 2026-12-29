export const resources = [
  {
    slug: "rf-coaxial-cable-assembly-selection",
    title: "How to Specify an RF Coaxial Cable Assembly",
    description: "A practical checklist for selecting 50-ohm RF coaxial cable assemblies by frequency, connector interface, loss, VSWR, phase stability and operating environment.",
    category: "RF & MICROWAVE",
    readTime: "6 min read",
    intro: "An RF coaxial cable assembly is more than a cable with two connectors. The cable, connector interface, assembly length and installation environment all influence the performance of the complete signal path. A clear specification helps engineering and procurement teams compare options and avoid interface mismatches.",
    sections: [
      {
        heading: "1. Define the electrical requirements",
        paragraphs: ["Start with the system requirements rather than choosing a connector by name alone. Record the required characteristic impedance, operating frequency range, maximum power, cable length and acceptable signal loss."],
        bullets: ["Characteristic impedance, commonly 50 ohms in RF systems.", "Operating frequency range across the full application band.", "Insertion loss at relevant frequencies and cable length.", "Return loss or VSWR limits at the required measurement reference planes.", "Power handling, including average and peak conditions where relevant."]
      },
      {
        heading: "2. Select the connector interface and cable",
        paragraphs: ["SMA, TNC, Type-N and 2.92 mm interfaces are not interchangeable simply because they can appear mechanically similar. Confirm the exact interface, gender, coupling style, frequency rating and manufacturer datasheet. Select the coaxial cable based on attenuation, flexibility, diameter, shielding, bend radius and environmental exposure."],
        bullets: ["Specify connector series, gender and interface standard.", "Confirm frequency and power limits from the selected manufacturer's datasheet.", "Define cable type, nominal length and length tolerance.", "Check minimum bend radius, flexing duty and routing constraints."]
      },
      {
        heading: "3. Add phase and environmental requirements where needed",
        paragraphs: ["Multi-channel radar, antenna and microwave systems may require matched electrical length or phase stability. State the matching tolerance, frequency range and temperature conditions explicitly. For outdoor or mobile installations, include temperature, moisture, UV, vibration, salt exposure and connector sealing requirements as applicable."]
      },
      {
        heading: "4. Define inspection and acceptance tests",
        paragraphs: ["The test plan should match the application and agreed acceptance criteria. Depending on the assembly, this may include visual inspection, continuity, insertion loss, return loss or VSWR, phase matching and documentation of test results. Do not assume a generic continuity test proves RF performance."]
      },
      {
        heading: "RF cable assembly enquiry checklist",
        bullets: ["Equipment interfaces and connector part numbers, if known.", "Frequency range, impedance and RF power.", "Cable type, assembly length and quantity.", "Insertion-loss, return-loss/VSWR and phase requirements.", "Operating temperature, routing, bend radius and environmental conditions.", "Required test report, drawing revision and delivery expectations."]
      }
    ],
    relatedHref: "/products/rf-coaxial-cable-assemblies-sma-tnc-n-2-92-mm",
    relatedLabel: "Explore RF coaxial cable assemblies"
  },
  {
    slug: "mil-dtl-38999-harness-specification-checklist",
    title: "MIL-DTL-38999 Harness Specification: What to Include",
    description: "A configuration checklist for circular connector harness requirements, including insert arrangement, contacts, backshells, cable, shielding, drawings and acceptance tests.",
    category: "DEFENCE & AEROSPACE",
    readTime: "7 min read",
    intro: "A circular connector harness specification should describe the complete assembly configuration, not only the connector family. Clear interface and drawing information helps reduce ambiguity during quotation, engineering review and acceptance.",
    sections: [
      {
        heading: "1. Identify the connector configuration",
        paragraphs: ["Record the required connector series, plug or receptacle, shell size, insert arrangement, contact layout, keying or polarization and plating. Include the exact part number when the design has already selected one. Verify the configuration against the applicable connector documentation."]
      },
      {
        heading: "2. Define contacts, cable and backshells",
        bullets: ["Contact type, size, termination method and wire gauge range.", "Cable construction, conductor count, insulation and jacket requirements.", "Shielding approach and required shield termination or bonding method.", "Backshell type, strain relief, boot and accessory requirements.", "Assembly length, branch geometry, labels and identification."]
      },
      {
        heading: "3. Capture application and environmental conditions",
        paragraphs: ["Document the operating temperature range, vibration and shock profile, fluid or chemical exposure, moisture, routing envelope, service access and mating-cycle expectations. State the project or platform requirements that govern selection. A connector family name alone does not establish that a finished harness is qualified for a particular platform."]
      },
      {
        heading: "4. Agree the inspection and test plan",
        paragraphs: ["Define the required checks and acceptance limits before production. Typical electrical checks may include point-to-point continuity, shorts, insulation resistance and hipot only where specified and approved. Add contact retention, workmanship inspection, shielding/bonding verification and configuration records where required by the drawing or contract."]
      },
      {
        heading: "Information to include with an RFQ",
        bullets: ["Approved drawing, wiring list or interface-control document and revision.", "Connector part numbers, insert arrangement and contact details.", "Cable part number, wire gauge, length and branch dimensions.", "Shielding, backshell, strain-relief and marking requirements.", "Environmental profile, quantity, prototype/production split and delivery target.", "Inspection criteria, test requirements and documentation expectations."]
      }
    ],
    relatedHref: "/products/mil-dtl-38999-circular-connector-harness",
    relatedLabel: "Explore MIL-DTL-38999 circular connector harnesses"
  },
  {
    slug: "aerospace-defence-cable-harness-design-checklist",
    title: "Aerospace and Defence Cable Harness Design Checklist",
    description: "Key questions for defining cable harness interfaces, routing, electrical loading, shielding, environmental conditions, configuration control and verification.",
    category: "ENGINEERING GUIDE",
    readTime: "6 min read",
    intro: "Cable harness reliability begins with a complete understanding of the equipment interface and installation environment. This checklist helps teams prepare the information needed to discuss a harness design or replacement with an interconnect supplier.",
    sections: [
      {
        heading: "1. Start with controlled interface information",
        paragraphs: ["Use the current approved schematic, wiring list, connector pinout and interface-control document. Identify the drawing revision and the authority for resolving discrepancies. Avoid relying on informal pinout notes when controlled engineering data is available."]
      },
      {
        heading: "2. Define electrical and signal requirements",
        bullets: ["Voltage, current and circuit protection assumptions for power conductors.", "Signal type, protocol, data rate and impedance requirements.", "Coaxial, twisted-pair or fibre requirements for sensitive signals.", "Separation, grounding, bonding and shielding expectations.", "Connector contact ratings and derating requirements from component data."]
      },
      {
        heading: "3. Plan routing and mechanical protection",
        paragraphs: ["Record harness length, branch points, connector clocking, bend radius, clamp locations, service loops and installation access. Consider abrasion, vibration, shock, temperature, fluids, moisture and any platform-specific exposure. Confirm that the chosen wire, cable and accessory materials are suitable for the actual environment."]
      },
      {
        heading: "4. Control configuration and traceability",
        paragraphs: ["Identify part numbers, approved component sources, drawing revisions, permitted substitutions, labels and serial or lot traceability requirements. For replacement harnesses, capture form-fit-function interfaces and obtain engineering approval for any proposed deviation."]
      },
      {
        heading: "5. Agree verification before build",
        bullets: ["Continuity and point-to-point pin mapping.", "Short-circuit and insulation-resistance checks.", "Hipot only when required by the approved test specification.", "Shield termination, bonding and workmanship inspection.", "RF, optical, impedance or functional tests where the design requires them.", "As-built records and test evidence required for acceptance."]
      }
    ],
    relatedHref: "/products",
    relatedLabel: "Browse cable and harness assemblies"
  }
];

export const resourcePath = (slug) => `/resources/${slug}`;
