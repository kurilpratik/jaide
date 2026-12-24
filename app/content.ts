// Used by metadata, the sitemap and the structured data Google reads. Keep the name, address,
// phone and hours identical to the Google Business Profile.
export const site = {
  // With www: the bare domain redirects here, so canonicals and the sitemap must match.
  url: "https://www.jaideecotech.com",
  // Serves /brand-kit at its root. Keep in step with brandHost in next.config.ts.
  brandUrl: "https://brand.jaideecotech.com",
  name: "Jaide Ecotech",
  legalName: "Jaide Ecotech Pvt Ltd",
  title: "Jaide Ecotech | Web, Software & AI Agency in Lucknow, India",
  description:
    "Jaide Ecotech is a design and technology studio in Lucknow building websites, custom software, CRM and ERP, branding, digital marketing and WhatsApp and AI automation.",
  founder: "Devansh Saha",
  googleBusiness: "https://share.google/NiFzXkyF73SJr0G7m",
  hours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "19:00" },
  address: {
    street: "5/99 Vikas Khand, Gomti Nagar",
    locality: "Lucknow",
    region: "Uttar Pradesh",
    postalCode: "226010",
    country: "IN",
  },
};

export const contact = {
  phone: "+91-9695660637",
  phoneHref: "tel:+919695660637",
  email: "jaideecotech@gmail.com",
  address: "5/99 Vikas Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010",
  whatsapp: "https://wa.me/919695660637",
  instagram: "https://www.instagram.com/jaideecotech",
};

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Who we are", href: "/#about" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Process", href: "/#process" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  lines: ["A studio for design", "and technology"],
  tagline: "Website design, software and AI automation company in Lucknow. We also design brands and run their marketing.",
  tags: ["Websites", "Digital Marketing", "AI Automation", "Custom Software"],
};

export const clients = {
  title: ["Brands that", "count on Jaide."],
  names: [
    "AEGIS Financial Services",
    "Envisage Communique",
    "Lucknow Golf Club",
    "Uttar Pradesh Tourism",
    "Nestory Real Estate",
    "Travways Tours",
    "Heat Wave Solutions",
    "Color Vibes",
  ],
  registrations: [
    { label: "GSTIN", value: "09AAGCJ8753Q1ZK" },
    { label: "MSME Udyam Registration", value: "UDYAM-UP-50-0208413" },
  ],
};

export const services = {
  label: "What we do",
  items: [
    {
      title: "Marketing",
      body: "Give people a brand they recognise and a reason to get in touch.",
      includes: ["Branding", "Design", "Social media", "Performance marketing", "Campaigns"],
    },
    {
      title: "Tech",
      body: "The websites and systems your customers and team use every day.",
      includes: ["Websites", "E-commerce", "Custom software", "CRM", "ERP"],
    },
    {
      title: "Business",
      body: "Bring in more enquiries and reply while they are still interested.",
      includes: ["Lead generation", "WhatsApp automation", "AI assistants", "Voice bots", "Ready-made industry software"],
    },
  ],
  note: "One in-house team handles all three, so your brand, website and follow-up are planned together.",
  cta: "Tell us what you need",
};

export const caseStudies = {
  eyebrow: "Flagship case studies",
  title: "Real work for real businesses.",
  items: [
    {
      slug: "travways",
      client: "Travways Tours",
      meta: "India",
      tags: ["Brand Management", "LinkedIn"],
      body: "Brand management for a corporate travel and MICE company, running its founder's LinkedIn with regular posts on incentive travel, sales meets and corporate events.",
      href: "https://www.linkedin.com/in/gaurav-arora-0589bb14/",
    },
    {
      slug: "sbac-law",
      client: "SBAC Law",
      meta: "India",
      tags: ["Law Firm Website", "Responsive Design"],
      body: "A website for a boutique law firm in New Delhi working in disputes, special situations and insolvency, presenting its practice areas, team and published writing.",
      href: "https://sbaclaw.com/",
    },
    {
      slug: "someofriti",
      client: "someofriti",
      meta: "",
      tags: ["Portfolio Website", "Responsive Design"],
      body: "A portfolio website for a designer working across identity, systems and brand storytelling, with a project gallery and detailed case-study pages.",
      href: "https://someofriti.com/",
    },
    {
      slug: "up-open-golf",
      client: "UP Open Golf Tournament",
      meta: "India",
      tags: ["Event Branding", "Website", "Social Media", "Print"],
      body: "Branding and a website for a three-day golf tournament at Lucknow Golf Club with Uttar Pradesh Tourism: social posts, posters, the prize night invitation, venue signage and the event brochure.",
      href: "https://upopengolf.com/",
    },
    {
      slug: "eastbound-group",
      client: "Eastbound Group",
      meta: "India",
      tags: ["Travel Website", "Responsive Design"],
      body: "A website for a travel company with 20 years behind it, presenting its destinations, signature experiences and services to tour operators, travel agents and wholesalers.",
      href: "https://eastboundgroup.com/",
    },
    {
      slug: "nestory",
      client: "Nestory Real Estate & Investment",
      meta: "India",
      tags: ["Real Estate Website", "Social Media"],
      body: "Built a distinct real estate website focused on investment, and manage Nestory's social media so the brand stays visible and credible.",
      href: "https://thenestoryrealestate.com/",
    },
    {
      slug: "training-world",
      client: "Training World",
      meta: "India",
      tags: ["Fitness Website", "Responsive Design"],
      body: "A website for a bespoke fitness studio and official Hyrox training club in New Delhi, presenting its space, training programmes and gallery, with WhatsApp as the way to enquire.",
      href: "https://trainingworld.co.in/",
    },
  ],
};

export const pricing = {
  eyebrow: "Services & pricing",
  title: "Clear ranges. Clear boundaries.",
  body: "Every project is scoped before anything is billed. Taxes apply.",
  // USD is set separately, roughly 40% above a straight conversion. Update both when prices change.
  items: [
    {
      name: "Branding & marketing",
      price: { inr: "₹25,000 – 1,00,000", usd: "$400 – 1,500" },
      unit: "per month",
      notes: [
        "Creative, Growth and Performance packages",
        "Ad spend is not part of the fee",
      ],
    },
    {
      name: "Website & e-commerce",
      price: { inr: "₹40,000 – 5,00,000", usd: "$600 – 7,500" },
      unit: "per project",
      notes: [
        "Fixed fee after scoping",
        "Pages, integrations, languages and catalogue size move the price",
      ],
    },
    {
      name: "WhatsApp & AI automation",
      price: { inr: "₹60,000 – 2,00,000", usd: "$900 – 3,000" },
      unit: "per project",
      notes: [
        "Channels, languages and integrations set the fee",
        "WhatsApp platform charges are extra",
      ],
    },
    {
      name: "Custom software, ERP & CRM",
      price: { inr: "₹1,00,000 – 10,00,000", usd: "$1,500 – 15,000" },
      unit: "per project",
      notes: [
        "Modules, user roles and integrations set the fee",
        "Data migration and custom approvals are scoped separately",
      ],
    },
  ],
};

// Product demos are hidden for now. Set to true to bring the section back.
// Until then the footer product links go to the services section.
export const showProducts: boolean = false;

export const products = {
  eyebrow: "Product demos",
  title: "See it working before you commit.",
  items: [
    {
      name: "CRM software",
      body: "Lead capture, pipelines, follow-ups and sales reporting for growing teams.",
    },
    {
      name: "WhatsApp automation",
      body: "A live demo of a bot built for your use case: instant replies, lead capture and human handover.",
    },
    {
      name: "Industry software",
      body: "School, Hospital, Hotel, Real Estate, Retail, Restaurant, Logistics and Law Firm products.",
    },
  ],
};

export const process = {
  eyebrow: "Delivery process",
  title: "From first call to ongoing support.",
  steps: [
    { name: "Discovery", body: "We learn your goals, users and constraints." },
    { name: "Proposal", body: "Scope, fixed fee and timeline agreed in writing." },
    { name: "Build", body: "Design and development with regular check-ins." },
    { name: "Launch", body: "Testing, go-live and handover." },
    { name: "Support", body: "Ongoing help, fixes and improvements." },
  ],
};

type TeamMember = { name: string; title: string; photo: "devansh" | "pratik" | "deepak" | "roopali"; linkedin?: string };

export const teamIntro = "The senior advisors who guide Jaide, and the people who lead its design and engineering.";

// The LinkedIn link only shows for people who have one here.
export const team: TeamMember[] = [
  { name: "Deepak Kumar Saha", title: "Senior Advisor & Mentor", photo: "deepak" },
  { name: "Roopali Saha", title: "Non-Executive Director (PR & Brand Advisory)", photo: "roopali" },
  { name: "Devansh Saha", title: "Founder and CEO", photo: "devansh" },
  { name: "Pratik Kuril", title: "CTO", photo: "pratik", linkedin: "https://www.linkedin.com/in/kurilpratik" },
];

export const faq = {
  eyebrow: "FAQs",
  title: "Straight answers on pricing, ownership and support.",
  items: [
    {
      q: "How fast will you reply?",
      a: "We reply within one business day. For a quicker answer, message us on WhatsApp.",
    },
    {
      q: "Who owns the website, software and accounts?",
      a: "Ownership of deliverables, domains and accounts is written into your proposal before work starts, so you know exactly what you own at handover.",
    },
    {
      q: "Can you work with us remotely?",
      a: "Yes. We are remote-first, work across time zones and bill in INR or USD.",
    },
    {
      q: "What support do I get after launch?",
      a: "Every project plan ends with launch and support. Support hours and scope are agreed in your proposal, and retainers are available for ongoing work.",
    },
    {
      q: "Are there costs beyond your fee?",
      a: "Ad spend and third-party platform charges, such as WhatsApp usage, are paid separately. We list them in your proposal so there are no surprises.",
    },
    {
      q: "How much will it cost?",
      a: "Websites run ₹40,000 – 5,00,000 per project, WhatsApp and AI automation ₹60,000 – 2,00,000, and custom software ₹1,00,000 – 10,00,000, plus taxes. Branding and marketing retainers run ₹25,000 – 1,00,000 a month. The fee is fixed after scoping, before anything is billed.",
    },
  ],
};

export const getStarted = {
  eyebrow: "Get started",
  title: "Tell us what you need. We will take it from there.",
  body: "No obligation. Let’s understand your requirements first.",
  services: [
    "Branding & Digital Marketing",
    "Website & E-commerce Development",
    "Custom Software, ERP & CRM",
    "AI Automation, WhatsApp & Voice Bots",
    "Integrated Branding + Development",
    "Ready-made IT Product (School, Hospital, Hotel, CRM…)",
    "Not sure yet, help me choose",
  ],
};

export const about = {
  title: "One team. Two disciplines. Zero seams.",
  promise:
    "We lead with design, put engineering first and plan for growth, so your digital systems are beautiful to use, solid underneath and ready to scale.",
};

export const global = {
  eyebrow: "Serving globally",
  title: { muted: "Based in India.", strong: "Built for the world." },
  regions: ["India", "Middle East", "Europe & UK", "North America", "Asia-Pacific"],
  points: [
    { name: "Remote-first", body: "Our engineering and creative teams are set up to deliver remotely." },
    { name: "Across time zones", body: "We work with founders and organisations around the world." },
    { name: "INR or USD", body: "Clients in India pay in INR. Everyone else pays in USD." },
  ],
};

export const footer = {
  offerings: [
    "Branding & Digital Marketing",
    "Website & E-commerce Development",
    "Custom Software, ERP & CRM",
    "AI Automation, WhatsApp Bots & Voice Bots",
    "Integrated Branding & Development",
  ],
  company: [
    { label: "Our work", href: "/#work" },
    { label: "Who we are", href: "/#about" },
    { label: "Pricing", href: "/#pricing" },
    { label: "How we work", href: "/#process" },
    { label: "Blog", href: "/blog" },
    { label: "Brand kit", href: site.brandUrl },
    { label: "FAQ", href: "/#faq" },
  ],
  products: [
    { label: "CRM software", href: showProducts ? "#products" : "#services" },
    { label: "WhatsApp automation", href: showProducts ? "#products" : "#services" },
    { label: "Industry software", href: showProducts ? "#products" : "#services" },
  ],
  // These live on the current site; update them when this site replaces it.
  legal: [
    { label: "Privacy Policy", href: "https://jaideecotech.com/#privacy" },
    { label: "Terms of Use", href: "https://jaideecotech.com/#terms" },
  ],
};
