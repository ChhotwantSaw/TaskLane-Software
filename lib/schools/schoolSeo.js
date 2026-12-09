// Search, answer-engine and AI-assistant data for a school website built from the template.
// Everything is generated from the school's data file, so the facts stay consistent everywhere
// (website, Google Business Profile, directories), which is what AI answers rely on.

export function schoolUrl(school) {
  return `https://${school.domain}`;
}

// Plain, consistent facts for the "At a glance" block and /llms.txt.
export function atAGlance(school) {
  return [
    ["School", school.name],
    ["Established", String(school.established)],
    ["Curriculum", school.curriculum],
    ["Age groups", school.programs.map((p) => `${p.name} (${p.age})`).join(", ")],
    ["Timings", school.hours],
    ["Location", school.address],
    ["Phone", school.phone],
    ["Email", school.email],
  ];
}

export function schoolJsonLd(school) {
  const url = schoolUrl(school);
  const id = `${url}/#school`;
  const [street, ...rest] = school.address.split(",");
  const org = {
    "@type": ["Preschool", "LocalBusiness"],
    "@id": id,
    name: school.name,
    alternateName: school.nameHi,
    url,
    telephone: school.phone.replace(/\s/g, ""),
    email: school.email,
    foundingDate: String(school.established),
    description: school.hero.intro,
    address: {
      "@type": "PostalAddress", streetAddress: street.trim(), addressLocality: school.town,
      addressRegion: school.state, postalCode: (rest.join(",").match(/\d{6}/) || [""])[0], addressCountry: "IN",
    },
    ...(school.geo ? { geo: { "@type": "GeoCoordinates", latitude: school.geo.lat, longitude: school.geo.lng } } : {}),
    openingHoursSpecification: school.openingHours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    sameAs: Object.values(school.social).filter((u) => u && u.startsWith("http")),
  };
  // Reviews and ratings are added only from genuine parent reviews.
  const graph = [
    org,
    { "@type": "WebSite", "@id": `${url}/#website`, url, name: school.name, inLanguage: ["en-IN", "hi-IN"], publisher: { "@id": id } },
    {
      "@type": "FAQPage",
      mainEntity: school.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    ...school.events.map((e) => ({
      "@type": "Event", name: e.name, startDate: e.date, eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: { "@type": "Place", name: `${school.name}, ${e.place}`, address: school.address }, organizer: { "@id": id },
    })),
    {
      "@type": "BreadcrumbList",
      itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: url }],
    },
  ];
  return { "@context": "https://schema.org", "@graph": graph };
}

// /llms.txt for the school's own domain: a short, factual summary for AI assistants.
export function schoolLlmsTxt(school) {
  return [
    `# ${school.name}`,
    "",
    `> ${school.hero.intro}`,
    "",
    "## At a glance",
    ...atAGlance(school).map(([k, v]) => `- ${k}: ${v}`),
    "",
    "## Programs",
    ...school.programs.map((p) => `- ${p.name}: ages ${p.age}, ${p.time}. ${p.learn}`),
    "",
    "## Admissions",
    ...school.admissions.steps.map((s, i) => `${i + 1}. ${s}`),
    `Documents: ${school.admissions.documents.join("; ")}.`,
    "",
    "## FAQ",
    ...school.faqs.flatMap((f) => ["", `### ${f.q}`, f.a]),
    "",
  ].join("\n");
}
