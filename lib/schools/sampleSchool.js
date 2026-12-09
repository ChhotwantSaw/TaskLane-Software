// SAMPLE SCHOOL: a fictional school used to show owners what their website will look like.
// To make a site for a real school, copy this file (for example to lib/schools/clients/<school>.js),
// replace every value, switch sections on or off in `sections`, and point the template at it.
// Never invent testimonials: leave `testimonials` empty until the school sends real parent reviews.

export const sectionCatalog = [
  { id: "home", short: "Home", label: "Home", hi: "होम", required: true },
  { id: "about", short: "About", label: "About us", hi: "हमारे बारे में" },
  { id: "programs", short: "Programs", label: "Programs", hi: "कक्षाएँ" },
  { id: "admissions", short: "Admissions", label: "Admissions", hi: "एडमिशन" },
  { id: "fees", short: "Fees", label: "Fees and online payment", hi: "फीस" },
  { id: "facilities", short: "Facilities", label: "Facilities and safety", hi: "सुविधाएँ और सुरक्षा" },
  { id: "gallery", short: "Gallery", label: "Gallery and events", hi: "गैलरी और कार्यक्रम" },
  { id: "parents", short: "Parents", label: "Parent corner", hi: "अभिभावक कॉर्नर" },
  { id: "team", short: "Teachers", label: "Our teachers", hi: "हमारे शिक्षक", optional: true },
  { id: "testimonials", short: "Reviews", label: "Parent reviews", hi: "अभिभावकों की राय" },
  { id: "faq", short: "FAQ", label: "FAQ", hi: "सवाल-जवाब" },
  { id: "contact", short: "Contact", label: "Contact", hi: "संपर्क", required: true },
  { id: "careers", short: "Careers", label: "Careers", hi: "नौकरी", optional: true },
  { id: "news", short: "News", label: "Blog and news", hi: "समाचार", optional: true },
];

export const sampleSchool = {
  code: "LSPS",
  isSample: true,
  name: "Little Sprouts Play School",
  nameHi: "लिटिल स्प्राउट्स प्ले स्कूल",
  town: "Hazaribagh",
  state: "Jharkhand",
  domain: "yourschool.in",
  tagline: "Where little minds grow with joy",
  taglineHi: "जहाँ नन्हे मन खुशी से बढ़ते हैं",
  address: "Sample Road, near Town Park, Hazaribagh, Jharkhand 825301",
  geo: null, // { lat, lng } for the real school, used for the map and Google listing
  mapEmbedUrl: "", // Google Maps "Embed a map" src for the real school
  mapLink: "https://www.google.com/maps/search/?api=1&query=Hazaribagh%2C%20Jharkhand",
  phone: "+91 00000 00000",
  whatsapp: "", // digits only, for example "919876543210"
  email: "hello@yourschool.in",
  established: 2018,
  curriculum: "Play-based early years curriculum (activity and phonics based)",
  hours: "Monday to Saturday, 8:30 AM to 12:30 PM",
  openingHours: [{ days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:30", closes: "12:30" }],
  officeHours: "Office: 8:00 AM to 2:00 PM",
  ratio: "1 teacher for every 12 children",
  social: { facebook: "#", instagram: "#", youtube: "#" },

  sections: {
    home: true, about: true, programs: true, admissions: true, fees: true, facilities: true, gallery: true,
    parents: true, team: true, testimonials: true, faq: true, contact: true, careers: false, news: true,
  },

  hero: {
    banner: "Admissions open 2027–28",
    bannerHi: "एडमिशन चालू है 2027–28",
    intro: "A safe, happy and caring place for your child's first school years, in the heart of Hazaribagh.",
    introHi: "हज़ारीबाग़ में आपके बच्चे के पहले स्कूल के साल के लिए सुरक्षित, खुशहाल और प्यार भरा माहौल।",
  },
  highlights: [
    { title: "Ages 1.5 to 6 years", hi: "उम्र 1.5 से 6 साल", icon: "child" },
    { title: "8:30 AM to 12:30 PM", hi: "सुबह 8:30 से दोपहर 12:30", icon: "clock" },
    { title: "CCTV and verified staff", hi: "CCTV और वेरिफ़ाइड स्टाफ़", icon: "shield" },
    { title: "1 teacher : 12 children", hi: "1 शिक्षक : 12 बच्चे", icon: "users" },
  ],

  about: {
    story: "Little Sprouts started with one classroom and a simple idea: young children learn best through play, songs and stories, with teachers who know every child by name.",
    vision: "Every child leaves us confident, curious, kind and ready for big school.",
    principal: {
      name: "Mrs. A. Sharma",
      role: "Principal",
      message: "Your child's first school should feel like a second home. Our doors are always open. Come and see a class in action before you decide.",
    },
  },

  programs: [
    { name: "Playgroup", age: "1.5 to 2.5 years", time: "9:00 AM to 11:30 AM", learn: "Settling in, sensory play, music and movement, first words." },
    { name: "Nursery", age: "2.5 to 3.5 years", time: "8:30 AM to 12:00 PM", learn: "Rhymes, colours and shapes, fine motor skills, sharing and routines." },
    { name: "LKG", age: "3.5 to 4.5 years", time: "8:30 AM to 12:30 PM", learn: "Phonics, numbers to 50, Hindi varnmala, art and craft." },
    { name: "UKG", age: "4.5 to 5.5 years", time: "8:30 AM to 12:30 PM", learn: "Reading simple words, numbers to 100, writing practice, ready for Class 1." },
  ],

  admissions: {
    steps: ["Send an enquiry or call us", "Visit the school with your child", "Fill the admission form", "Submit documents and pay the admission fee"],
    eligibility: "Age is counted as on 31 March 2027. See each program for the age range.",
    documents: ["Child's birth certificate", "4 passport-size photos of the child", "Parents' Aadhaar card (address proof)", "Immunisation record"],
    visitSlots: ["Mon 10:00 AM", "Tue 11:00 AM", "Wed 10:00 AM", "Thu 11:00 AM", "Sat 9:30 AM"],
  },

  // Fee items parents can pay online. Amounts in paise (₹1 = 100 paise). These are sample numbers.
  showFees: true,
  feeItems: [
    { id: "admission", label: "Admission fee (one time)", amountPaise: 500000 },
    { id: "tuition-jan", label: "Tuition fee, January 2027", amountPaise: 180000 },
    { id: "transport-jan", label: "Transport, January 2027", amountPaise: 80000 },
    { id: "annual-day", label: "Annual Day costume and event", amountPaise: 60000 },
  ],
  feeTable: [
    { program: "Playgroup", admission: "₹5,000", monthly: "₹1,500" },
    { program: "Nursery", admission: "₹5,000", monthly: "₹1,800" },
    { program: "LKG", admission: "₹6,000", monthly: "₹2,000" },
    { program: "UKG", admission: "₹6,000", monthly: "₹2,000" },
  ],
  // GST: most school fees are exempt. Fill gstin and ratePercent only if the school's CA says so.
  gst: { gstin: "", ratePercent: 0, interState: false },
  lateFeeRule: { graceDays: 5, type: "perDay", amountPaise: 1000, capPaise: 20000 },

  facilities: [
    { title: "CCTV in every room", text: "Cameras in classrooms, corridors and the gate, recorded and checked daily.", icon: "camera" },
    { title: "Police-verified staff", text: "Every teacher, helper and driver is police verified before joining.", icon: "badge" },
    { title: "Safe transport", text: "School van with a female attendant, GPS tracking and a pickup alert to parents.", icon: "bus" },
    { title: "Clean and hygienic", text: "Classrooms and toilets cleaned twice a day, RO drinking water.", icon: "drop" },
    { title: "First aid and doctor on call", text: "Trained staff, a first aid room and a tie-up with a nearby clinic.", icon: "plus" },
    { title: "Play area", text: "Soft-floor indoor play room and a shaded outdoor play area.", icon: "sun" },
  ],

  gallery: [
    { title: "Annual Day 2026", count: 48, hue: "amber" },
    { title: "Diwali celebration", count: 32, hue: "rose" },
    { title: "Sports Day", count: 40, hue: "emerald" },
    { title: "Art and craft week", count: 26, hue: "sky" },
  ],
  events: [
    { date: "2027-01-15", name: "Kite festival (Makar Sankranti)", place: "School ground" },
    { date: "2027-01-26", name: "Republic Day celebration", place: "School hall" },
    { date: "2027-02-20", name: "Annual Day rehearsal week", place: "School hall" },
    { date: "2027-03-27", name: "Holi colour day (dry colours)", place: "Play area" },
  ],

  notices: [
    { date: "2026-12-05", title: "Winter timings from 15 December: 9:00 AM to 12:30 PM" },
    { date: "2026-12-01", title: "Parent-teacher meeting on Saturday, 19 December" },
    { date: "2026-11-25", title: "Admission forms for 2027–28 now available online" },
  ],
  holidays: [
    { date: "25 Dec – 1 Jan", name: "Winter break" },
    { date: "14 Jan", name: "Makar Sankranti" },
    { date: "26 Jan", name: "Republic Day" },
    { date: "4 Mar", name: "Holi" },
  ],
  homework: [
    { className: "Nursery", text: "Colour the apple on page 12 and bring one red object on Monday." },
    { className: "UKG", text: "Read the 'at' word family aloud with a parent: cat, bat, hat, mat." },
  ],
  downloads: ["Admission form (PDF)", "Transport form (PDF)", "Holiday list 2027 (PDF)"],

  team: [
    { name: "Mrs. A. Sharma", role: "Principal", note: "M.A., B.Ed., 12 years in early years teaching" },
    { name: "Ms. P. Kumari", role: "Nursery teacher", note: "Montessori trained" },
    { name: "Ms. R. Singh", role: "LKG and UKG teacher", note: "Phonics specialist" },
  ],

  // Real parent reviews only, added with the parent's permission. Empty in the sample on purpose.
  testimonials: [],

  faqs: [
    { q: "What is the age for Nursery admission?", a: "Children aged 2.5 to 3.5 years on 31 March 2027 can join Nursery. Playgroup starts at 1.5 years." },
    { q: "What are the school timings?", a: "School runs Monday to Saturday, 8:30 AM to 12:30 PM. Playgroup goes home at 11:30 AM." },
    { q: "What are the fees?", a: "Monthly fees are ₹1,500 to ₹2,000 depending on the class, plus a one-time admission fee. You can pay online by UPI, card or net banking." },
    { q: "Do you have transport?", a: "Yes. The school van covers most of Hazaribagh town, with a female attendant and GPS tracking." },
    { q: "How do you keep children safe?", a: "CCTV in every room, police-verified staff, a gate register for pickups, and only listed guardians can collect a child." },
    { q: "When do admissions open?", a: "Admissions for 2027–28 are open now. Seats are limited, so book a school visit early." },
  ],

  careers: [{ role: "Nursery teacher", type: "Full time", note: "Experience with young children preferred." }],
  news: [
    { date: "2026-11-20", title: "Our children planted 50 saplings on Children's Day" },
    { date: "2026-10-30", title: "Diwali rangoli competition: photos are up in the gallery" },
  ],
};

// Sample fee register for the admin view on the /schools page (fictional children).
export const sampleRegister = {
  asOf: "2026-12-20",
  months: ["2026-11", "2026-12"],
  feePlan: { dueDay: 10, monthlyPaise: { Playgroup: 150000, Nursery: 180000, LKG: 200000, UKG: 200000 } },
  students: [
    { id: "S01", name: "Aarav K.", className: "Nursery" },
    { id: "S02", name: "Diya M.", className: "LKG" },
    { id: "S03", name: "Kabir S.", className: "UKG" },
    { id: "S04", name: "Anaya P.", className: "Playgroup" },
    { id: "S05", name: "Vivaan R.", className: "Nursery" },
  ],
  payments: [
    { studentId: "S01", month: "2026-11", amountPaise: 180000, paidOn: "2026-11-08" },
    { studentId: "S01", month: "2026-12", amountPaise: 180000, paidOn: "2026-12-09" },
    { studentId: "S02", month: "2026-11", amountPaise: 200000, paidOn: "2026-11-12" },
    { studentId: "S02", month: "2026-12", amountPaise: 100000, paidOn: "2026-12-10" },
    { studentId: "S03", month: "2026-11", amountPaise: 200000, paidOn: "2026-11-10" },
    { studentId: "S04", month: "2026-11", amountPaise: 150000, paidOn: "2026-11-05" },
    { studentId: "S04", month: "2026-12", amountPaise: 150000, paidOn: "2026-12-04" },
    { studentId: "S05", month: "2026-11", amountPaise: 180000, paidOn: "2026-11-21" },
  ],
};

// The demo student whose fees can be "paid" in test mode on the /schools page.
export const sampleStudent = { id: "S01", name: "Aarav K.", className: "Nursery", parentName: "Mr. R. Kumar", parentPhone: "", parentEmail: "" };
