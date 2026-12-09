// WhatsApp "click to chat" links with a pre-filled message.
export function waLink(number, text) {
  return `https://wa.me/${String(number).replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

// Message sent when an owner taps "Get this for my school" after ticking sections.
export function sectionsMessage(intro, labels) {
  return labels.length ? `${intro}\n\nSections I want:\n${labels.map((l) => `- ${l}`).join("\n")}` : intro;
}
