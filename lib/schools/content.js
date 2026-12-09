// All copy for the /schools page. Edit text here; prices live in ./packages.json.
// Keep it simple: owners read this on a phone. No technical words in visible copy.
import { phone } from "../content.js";

// WhatsApp number for "Book a free demo" (digits only, with country code).
// Defaults to the main site phone so the name, address and phone stay the same everywhere.
export const whatsappNumber = phone.replace(/\D/g, "");
export const timeline = "2–4 weeks";

export const meta = {
  title: "School website design with online fee payment",
  description: "School and preschool websites in India with online fee payment, admission enquiry forms and WhatsApp. Play schools in Jharkhand, live in 2–4 weeks.",
  keywords: ["school website design", "preschool website India", "play school website Jharkhand", "school fee payment online", "school website Hazaribagh", "school website Ranchi"],
};

export const hero = {
  eyebrow: "For play schools, preschools and K-12 schools",
  title: "More admissions and more trust from parents, with a modern school website",
  text: `Website + online fee payments + WhatsApp, ready in ${timeline}. Made for schools in Hazaribagh, Ranchi, Ramgarh and across India.`,
  kicker: "Admission season aa raha hai? Parents pehle Google par check karte hain.",
  cta: "Book a free demo",
  cta2: "See a sample school website",
  demoMessage: "Hi Stellar Solution, I run a school and want a free demo of the school website.",
};

export const problems = [
  { title: "Enquiries get missed", text: "A parent calls during class or messages at night. Nobody follows up, and the child joins another school." },
  { title: "Not found on Google", text: "Parents search \"play school near me\". With no Google listing or reviews, your school does not show up." },
  { title: "Fees come late", text: "Chasing parents every month, writing receipts by hand, and matching cash and UPI payments in a register." },
  { title: "Same questions all day", text: "\"Fees kitna hai? Timing kya hai? Van aata hai?\" Your staff answers the same questions on the phone again and again." },
  { title: "Nowhere to show your school", text: "Annual Day photos, events and achievements stay in a phone gallery instead of in front of new parents." },
  { title: "Big chains look more professional", text: "Franchise schools have polished websites and apps. Parents compare, even when your teaching is better." },
];

export const features = [
  { icon: "phone", title: "Mobile-first website", text: "Looks great on every phone, because that is where parents look." },
  { icon: "form", title: "Online admission enquiry", text: "Parents send an enquiry in one minute. You see it on your phone right away." },
  { icon: "rupee", title: "Online fee payment", text: "UPI, cards and net banking. Money goes straight to the school's bank account." },
  { icon: "chat", title: "WhatsApp button and chatbot", text: "Parents tap to chat. The bot answers fees, timings and admission questions." },
  { icon: "pin", title: "Google Business Profile", text: "Your school on Google Maps with photos, timings, phone and reviews." },
  { icon: "image", title: "Photo gallery and events", text: "Show Annual Day, festivals and classrooms. Update anytime." },
  { icon: "bell", title: "Notices for parents", text: "Holidays, PTMs and homework in one place, instead of lost messages." },
  { icon: "lang", title: "Hindi + English", text: "Parents read in the language they are comfortable with." },
  { icon: "lock", title: "Fast and secure", text: "Quick to open on slow networks, with the https padlock and daily backups." },
  { icon: "globe", title: "Your own domain", text: "A web address in your school's name, like yourschool.in." },
];

export const sample = {
  title: "This is how your school website will look",
  text: "A sample website for a made-up school. Tap the sections, switch between phone and computer view, and try the forms.",
  label: "Sample website. The school, names and numbers are made up.",
  checklistTitle: "Sections you can choose",
  checklistText: "Tick what you want on your website. We send your list on WhatsApp so we can talk about it on the demo call.",
  checklistCta: "Get this for my school",
  checklistMessage: "Hi Stellar Solution, I want a website like the sample for my school.",
};

export const payments = {
  title: "Online fee payments, without the running around",
  text: "Parents pay admission fees, monthly fees, transport and event fees from their phone. You stop chasing and counting.",
  points: [
    { title: "Pay by UPI, card or net banking", text: "Google Pay, PhonePe, Paytm, any bank's UPI app, debit and credit cards, and net banking." },
    { title: "Money goes to your bank account", text: "Payments go through an RBI-authorised payment company straight to the school's account. We never hold your money." },
    { title: "Instant receipt on WhatsApp and email", text: "Parents get a receipt the moment they pay. No receipt book, no copying." },
    { title: "Reminders with a pay link", text: "Monthly reminders go out on WhatsApp with a link to pay. Late fees are added by your rules." },
    { title: "See who has paid", text: "Paid, pending and overdue for every child and every month, and a report you can download for your accountant." },
  ],
  note: "Payment company charges are set by the payment company and paid separately. UPI is usually the cheapest way for parents to pay.",
  tryTitle: "Try a test payment",
  tryText: "This is test mode. Choose fees, pay, and get a real PDF receipt. No money is charged.",
};

export const discovery = {
  title: "Found on Google and in AI answers",
  text: "When parents search \"best play school in Hazaribagh\" on Google, or ask ChatGPT, Gemini or Google's AI, we set up your school so it can show up.",
  honest: "Nobody can promise the number one spot. We do the work that search engines and AI assistants look for, and show you the results every month.",
  columns: [
    {
      title: "On Google search and Maps",
      points: [
        "Google Business Profile set up with photos, timings and the right map pin",
        "Same school name, address and phone everywhere online",
        "Pages for what parents search, like \"nursery admission Hazaribagh 2027\"",
        "Fast on mobile, secure, with a page title and summary for every page",
        "Photos made small and quick, each with a description",
        "Hindi and English versions, so both show up in search",
        "Google tools set up to count enquiries and online payments",
      ],
    },
    {
      title: "In direct answers",
      points: [
        "Clear answers to what parents ask: age, fees, timings, transport, safety, admission dates",
        "Every answer starts with the answer, so Google and voice assistants can read it out",
        "Short, factual summaries at the top of key pages",
      ],
    },
    {
      title: "In AI assistants",
      points: [
        "An \"At a glance\" box: year started, board, age groups, timings, location, contact",
        "The same facts on your website, Google, Facebook and school directories",
        "A summary file made for AI assistants to read",
        "Help collecting genuine parent reviews and local news mentions",
      ],
    },
  ],
};

export const addons = {
  title: "Add WhatsApp automation when you are ready",
  text: "Save hours every week. These work with your website and fee payments.",
  items: [
    { title: "24/7 admission bot", text: "Answers enquiries at night and on Sundays, and books school visits." },
    { title: "Fee reminders with UPI link", text: "Polite monthly reminders that parents can pay from in one tap." },
    { title: "Attendance and pickup alerts", text: "Parents know when the child reached school and when the van left." },
    { title: "Daily photo updates", text: "Class photos shared only with that class's parents." },
    { title: "Owner's weekly summary", text: "Enquiries, admissions and fees collected, every Monday on your phone." },
  ],
};

export const trust = {
  title: "Children's data and photos, handled with care",
  items: [
    { title: "Parent consent", text: "Consent forms for children's photos and details, as India's Digital Personal Data Protection Act, 2023 requires." },
    { title: "Privacy policy and cookie notice", text: "Written in plain language and shown on your website." },
    { title: "Only the right people see data", text: "Separate logins for owner, office staff and teachers, each with only what they need." },
    { title: "Daily backups and https", text: "Your data is backed up every day and every page is secure." },
    { title: "No lock-in", text: "Domain, website and data are registered in your school's name. You can leave anytime and take everything." },
  ],
};

export const admin = {
  title: "Easy for your office to run",
  text: "No coding. If you can use WhatsApp, you can update your website.",
  items: [
    { title: "Simple admin panel", text: "Change notices, events, photos, fees and FAQs yourself." },
    { title: "Enquiry inbox", text: "Every enquiry with its status: new, called, visited, admitted. Download the list anytime." },
    { title: "Online admission form", text: "Parents upload the birth certificate, photo and address proof. Stored securely." },
    { title: "Parent login (optional)", text: "Parents see notices, fee history and receipts in one place." },
  ],
};

export const howItWorks = {
  title: "How it works",
  text: `Most schools are live in ${timeline}.`,
  steps: [
    { title: "Free demo call", text: "30 minutes. We show the sample and understand your school." },
    { title: "Content and photos", text: "We send a simple checklist. You share details and photos on WhatsApp." },
    { title: "Design preview", text: "See your website before it goes live. Ask for changes." },
    { title: "Live with payments", text: "Website, domain, Google listing and online fees, all switched on." },
    { title: "Staff training", text: "A short session so your office can update notices and photos." },
    { title: "Ongoing support", text: "Help on WhatsApp and phone whenever you need it." },
  ],
};

export const pricingNote = "Domain and hosting renew every year, and payment company charges apply as per their rates. These are paid separately.";

export const faqs = [
  { q: "How long does it take to make my school website?", a: `Most school websites are live in ${timeline}. The time depends mostly on how quickly we get your details and photos.` },
  { q: "Do I need technical knowledge?", a: "No. We set up everything. Your staff gets a short training, and updating notices or photos is as easy as using WhatsApp." },
  { q: "Who owns the domain and the data?", a: "Your school does. The domain, website and all data are registered in the school's name, so there is no lock-in." },
  { q: "Can parents pay fees by UPI?", a: "Yes. Parents can pay by any UPI app, debit or credit card, or net banking, and get a receipt right away." },
  { q: "Are there payment gateway charges?", a: "Yes. The payment company charges a small fee per payment, usually lowest for UPI. These charges are separate from our price, and we help you choose the best plan." },
  { q: "Can the website be in Hindi?", a: "Yes. Your website can be in Hindi and English, and parents can switch with one tap." },
  { q: "Can I update photos and notices myself?", a: "Yes. You get a simple admin panel to add notices, events, photos, fees and FAQs without any coding." },
  { q: "What if I already have a website?", a: "We can redesign it or move it to the new one, keeping your domain name, so you do not lose your Google ranking." },
  { q: "What support do I get after launch?", a: "Help on WhatsApp and phone, fixes, and small updates. Yearly support plans keep your site, domain and security up to date." },
];

export const cta = {
  title: "Book a free 30-minute demo for your school",
  text: "We will show you the sample, answer your questions and tell you honestly what you need and what you do not.",
  whatsapp: "Chat on WhatsApp",
  call: "Call us",
};

export const needs = ["School website", "Online fee payment", "WhatsApp automation", "Google listing", "Admission enquiry system", "Not sure yet"];
export const studentRanges = ["Under 50", "50 to 150", "150 to 400", "400 to 1,000", "Over 1,000"];
