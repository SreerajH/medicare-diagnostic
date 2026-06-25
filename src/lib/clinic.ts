export const clinic = {
  name: "Medicare Diagnostic Centre",
  nameDev: "मेडिकेअर डायग्नोस्टिक सेंटर",
  shortName: "Medicare",
  shortNameDev: "मेडिकेअर",
  url: "https://medicare-diagnostic.vercel.app",
  tagline: "Mumbai's neighbourhood heart and imaging centre, for over a decade.",
  phone: "+91 93262 61466",
  phoneRaw: "919326261466",
  whatsapp:
    "https://wa.me/919326261466?text=Hi%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Medicare%20Diagnostic%20Centre",
  rating: "4.9",
  reviews: 446,
  area: "Girgaon, Mumbai",
  turnaround: "20–25 min",
  address: {
    line1: "Prabhat Building, Ground Floor, Bharat Kunj, Building No. 5",
    line2: "9th Khetwadi Lane, near Jain Mandir, Khetwadi, Girgaon",
    city: "Mumbai",
    state: "Maharashtra",
    zip: "400004",
    full: "Prabhat Building, Ground Floor, Bharat Kunj, Building No. 5, 9th Khetwadi Lane, near Jain Mandir, Khetwadi, Girgaon, Mumbai, Maharashtra 400004",
  },
  geo: { lat: 18.9558, lng: 72.8171 },
  hours: [
    { day: "Mon", value: "7:30 am – 8:00 pm" },
    { day: "Tue", value: "7:30 am – 8:00 pm" },
    { day: "Wed", value: "7:30 am – 8:00 pm" },
    { day: "Thu", value: "7:30 am – 8:00 pm" },
    { day: "Fri", value: "7:30 am – 8:00 pm" },
    { day: "Sat", value: "7:30 am – 8:00 pm" },
    { day: "Sun", value: "Closed", closed: true },
  ],
  payments: ["Debit cards", "Credit cards", "NFC mobile payments"],
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7419980.778321505!2d69.52501724999999!3d24.75990372427844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9754d4a72d3%3A0xa7a40084c4fcf1e!2sMedicare%20Diagnostic%20Centre!5e0!3m2!1sen!2sin!4v1782239164491!5m2!1sen!2sin",
  mapsLink:
    "https://maps.google.com/?q=Medicare+Diagnostic+Centre+Khetwadi+Girgaon+Mumbai",
} as const;

export const services = [
  {
    name: "2D Echocardiography",
    dev: "टू-डी एको",
    line: "Ultrasound imaging of the heart's chambers and valves, seen in motion.",
  },
  {
    name: "Colour Doppler",
    dev: "कलर डॉप्लर",
    line: "Blood flow studied in colour, for veins, arteries and the heart.",
  },
  {
    name: "Ultrasonography (USG)",
    dev: "सोनोग्राफी",
    line: "Abdomen, pelvic and routine scans, read carefully on site.",
  },
  {
    name: "Digital X-Ray",
    dev: "डिजिटल एक्स-रे",
    line: "Low-dose digital imaging with clear films the same visit.",
  },
  {
    name: "Sonomammography",
    dev: "सोनोमॅमोग्राफी",
    line: "Radiation-free breast ultrasound for routine screening.",
  },
  {
    name: "ECG",
    dev: "ईसीजी",
    line: "Resting heart trace, recorded and reviewed within minutes.",
  },
] as const;

export const whyUs = [
  {
    title: "Same-visit reports",
    stat: "20–25 min",
    note: "From arrival to final report, most visits wrap in under half an hour.",
  },
  {
    title: "Spotless, professional setup",
    stat: "4.9 ★",
    note: "Clean and well-organised, noted in review after review.",
  },
  {
    title: "A doctor who explains",
    stat: "446",
    note: "Polite, patient answers to every question you bring.",
  },
  {
    title: "Trusted for years",
    stat: "6+ yrs",
    note: "Families return here for routine checks, year after year.",
  },
] as const;

export const reviews = [
  {
    quote:
      "From arrival to final report, about 20 to 25 minutes. The doctor was polite and patiently answered all my questions.",
    name: "Rohan",
  },
  {
    quote:
      "Spotless and well-organized. A highly professional setup with quick turnaround and caring staff.",
    name: "Sneha",
  },
  {
    quote:
      "We've done routine checks here for 6 years. The team is helpful and guides with patience.",
    name: "Mahesh",
  },
] as const;
