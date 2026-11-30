export const SITE = {
  name: "Dispenso Digital Agency",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://dispenso-digital.vercel.app",
  email: "Info.dispensodigital@gmail.com",
  phone: "+92 3134676025",
  tel: "+923134676025",
  wa: "https://wa.me/923134676025",
};

export const services = [
  {
    slug: "ecommerce",
    title: "E-commerce Solutions",
    short: "Practical solutions to help businesses establish and grow online.",
    body: "We help businesses build and manage their online presence with practical e-commerce solutions designed around their products and goals.",
    points: [
      "Online store planning and setup",
      "Product listing and organization",
      "E-commerce business support",
      "Online business growth guidance",
    ],
  },
  {
    slug: "import",
    title: "Import Services",
    short: "Support for businesses looking to source and import products.",
    body: "We support businesses with import planning and product sourcing to make the purchasing process easier and more organized.",
    points: [
      "Product sourcing assistance",
      "Supplier communication",
      "Import planning support",
      "Order coordination",
    ],
  },
  {
    slug: "export",
    title: "Export Services",
    short: "Business support for reaching international markets.",
    body: "We help businesses explore export opportunities and organize the steps involved in taking their products to international markets.",
    points: [
      "Export planning",
      "Product preparation guidance",
      "Market research support",
      "Export coordination",
    ],
  },
  {
    slug: "logistics",
    title: "Logistics Services",
    short: "Organized logistics and shipping support for businesses.",
    body: "We help businesses coordinate logistics and shipping requirements so products can move through the supply chain more smoothly.",
    points: [
      "Shipping coordination",
      "Delivery planning",
      "Cargo handling support",
      "Logistics guidance",
    ],
  },
  {
    slug:  "buyer-sourcing",
    title: "Sourcing Support",
    short: "Find suitable products and suppliers for your business needs.",
    body: "We assist businesses in finding products and suitable suppliers according to their requirements, quality expectations and budgets.",
    points: [
      "Product research",
      "Supplier identification",
      "Price and product comparison",
      "Sourcing coordination",
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    short: "Professional websites designed for modern businesses.",
    body: "We create professional and responsive websites that help businesses establish their online identity and connect with customers.",
    points: [
      "Business website development",
      "Responsive website design",
      "Website content organization",
      "Website improvements and support",
    ],
  },
];

export const benefits = [
  [
    "Practical Business Solutions",
    "We focus on solutions that support your actual business requirements.",
  ],
  [
    "Multiple Services Together",
    "Get support for e-commerce, sourcing, shipping and web development.",
  ],
  [
    "Clear Communication",
    "We keep you informed and explain each step of the process.",
  ],
  [
    "Customer-Focused Approach",
    "Your goals and requirements guide the way we work.",
  ],
];

export const steps = [
  [
    "Share Your Requirements",
    "Tell us about your goals, products or project.",
    [
      "Goals and requirements brief",
      "Review of your products or project",
      "Priorities noted",
    ],
  ],
  [
    "Agree on the Plan",
    "We discuss options and settle scope and timeline.",
    [
      "Options discussed",
      "Scope and timeline agreed",
      "Next steps confirmed",
    ],
     ],
  [
    "We Get to Work",
    "The agreed work begins, with regular updates.",
    [
      "Work starts as agreed",
      "Regular progress updates",
      "Questions answered quickly",
    ],
  ],
  [
    "Review and Build On It",
    "We check the results with you and stay available for what comes next.",
    [
      "Results reviewed together",
      "Adjustments if needed",
      "Ongoing support available",
    ],
  ],
];

export function waFor(serviceName) {
  const message = `Hello Dispenso Digital Agency, I would like to know more about ${serviceName}.`;

  return `${SITE.wa}?text=${encodeURIComponent(message)}`;
}