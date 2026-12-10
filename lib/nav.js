// Top navigation, built from the content lists so it stays in step with the pages.
// Each entry is either a plain link ({ label, href }) or a dropdown ({ label, id, items }).
import { serviceGroups, industries, industriesIntro } from "@/lib/content";

const serviceIcons = { software: "globe", automation: "spark", optimization: "calendar" };

export const nav = [
  {
    label: "Services",
    id: "services",
    items: serviceGroups.map((g) => ({ title: g.title, text: g.text, href: `/#${g.id}`, icon: serviceIcons[g.id] || "check" })),
  },
  {
    label: "Industries",
    id: "industries",
    items: industries.map((n) => ({ title: n.title, text: n.menuText || n.text, href: n.href, icon: n.icon, tag: n.tag })),
    footer: { text: industriesIntro.moreTitle, link: "Ask about yours", href: "/contact" },
  },
  { label: "Demos", href: "/#demos" },
  {
    label: "How we work",
    id: "how",
    items: [
      { title: "Our commitments", text: "Free mini-test, a pilot with a target, and you own everything.", href: "/#commitments", icon: "shield" },
      { title: "Process", text: "From a free call to a fixed-price build, launch and support.", href: "/#process", icon: "clock" },
      { title: "FAQ", text: "Answers to common questions.", href: "/#faq", icon: "chat" },
    ],
  },
];
