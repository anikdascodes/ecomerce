export interface NavLink {
  href: string;
  label: string;
}

export interface PageHighlight {
  label: string;
  value: string;
}

export interface ContentSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SideCard {
  title: string;
  description: string;
}

export interface ContentPageData {
  eyebrow: string;
  title: string;
  description: string;
  highlights: PageHighlight[];
  sections: ContentSection[];
  sideTitle: string;
  sideDescription: string;
  sideCards: SideCard[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQGroup {
  title: string;
  description: string;
  items: FAQItem[];
}

export interface ContactMethod {
  title: string;
  value: string;
  description: string;
  href?: string;
}

export interface SizeGuide {
  title: string;
  description: string;
  headers: string[];
  rows: {
    label: string;
    values: string[];
  }[];
  notes: string[];
}

export const siteConfig = {
  brandName: "ClothVerse",
  brandMark: "CV",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://clothverse-template.example.com",
  navTagline: "Curated festive and contemporary wear",
  homepageKicker: "WhatsApp-first fashion commerce",
  homepageTitle:
    "A storefront template built to sell premium fashion with brand clarity.",
  homepageDescription:
    "ClothVerse blends editorial brand storytelling with a simple WhatsApp conversion flow so shoppers can discover collections, ask questions, and place orders without friction.",
  whatsappNumber: "919876543210",
  phoneDisplay: "+91 98765 43210",
  email: "hello@clothverse.in",
  supportEmail: "support@clothverse.in",
  address: "123 Heritage Road, Park Street Area, Kolkata, West Bengal 700016",
  hours: "Mon-Sat, 10:00 AM - 9:00 PM",
  responsePromise:
    "Sales support usually replies within 15 minutes on WhatsApp.",
  primaryWhatsAppMessage:
    "Hi ClothVerse, I want help choosing the right collection for my order.",
  copyrightLabel: "WhatsApp commerce storefront template.",
} as const;

export const primaryNavigation: NavLink[] = [
  { href: "/", label: "Brand" },
  { href: "/category/men", label: "Men" },
  { href: "/category/women", label: "Women" },
  { href: "/category/children", label: "Children" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const supportNavigation: NavLink[] = [
  { href: "/faq", label: "FAQ" },
  { href: "/shipping-returns", label: "Shipping & Returns" },
  { href: "/contact", label: "Contact" },
];

export const legalNavigation: NavLink[] = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
];

export const shippingReturnsPage: ContentPageData = {
  eyebrow: "Shipping and returns",
  title:
    "Policies that help shoppers trust the order before they start the chat.",
  description:
    "A sellable storefront template needs clear delivery, exchange, and resolution language. This page gives the buyer enough confidence to continue on WhatsApp without asking basic policy questions first.",
  highlights: [
    { value: "1-3 days", label: "Ready stock dispatch window" },
    { value: "3-7 days", label: "Typical domestic delivery" },
    { value: "5 days", label: "Exchange request window" },
  ],
  sections: [
    {
      title: "Order processing",
      paragraphs: [
        "Ready products are usually packed within one to three working days after the order is confirmed on WhatsApp.",
        "Made-to-order, altered, or curated multi-piece orders may need extra preparation time. The seller should confirm that timeline in chat before payment collection.",
      ],
      bullets: [
        "Orders are processed Monday through Saturday, excluding store holidays.",
        "Buyers receive shipping confirmation once the parcel is dispatched.",
      ],
    },
    {
      title: "Shipping coverage and delivery timing",
      paragraphs: [
        "The template assumes domestic delivery coverage across India with a standard shipping partner.",
        "Metro deliveries usually arrive sooner, while remote pin codes or peak festive periods can extend timelines.",
      ],
      bullets: [
        "Express delivery should be confirmed manually before accepting payment.",
        "Incorrect address or unreachable phone details can delay delivery.",
      ],
    },
    {
      title: "Exchange and return expectations",
      paragraphs: [
        "Because fashion sizing and fit vary by silhouette, the default policy is exchange-first rather than unconditional return.",
        "Eligible exchange requests should be raised within five days of delivery with the order name, issue details, and clear product photos if needed.",
      ],
      bullets: [
        "Items must be unused, unwashed, and returned with original tags.",
        "Customized, altered, intimate, or clearance items should be marked non-returnable.",
      ],
    },
    {
      title: "Damaged, defective, or incorrect items",
      paragraphs: [
        "If the buyer receives a damaged or wrong product, the seller should prioritize resolution quickly through WhatsApp support.",
        "The template assumes photo evidence can be requested before approving replacement, refund, or store-credit action.",
      ],
      bullets: [
        "Claims should be reported within forty-eight hours of delivery.",
        "Resolution should be confirmed only after internal quality review.",
      ],
    },
  ],
  sideTitle: "What this page should do in a client handoff",
  sideDescription:
    "This is not filler copy. A complete template needs policies a merchant can edit quickly without rewriting the entire support flow.",
  sideCards: [
    {
      title: "Reduce repetitive questions",
      description:
        "Shipping windows, exchange rules, and damage reporting are stated clearly before the chat starts.",
    },
    {
      title: "Set merchant expectations",
      description:
        "The page makes it obvious where the merchant should customize dispatch timing and non-returnable categories.",
    },
    {
      title: "Improve conversion trust",
      description:
        "Clear policy wording lowers hesitation for first-time buyers and gift purchasers.",
    },
  ],
};

export const privacyPolicyPage: ContentPageData = {
  eyebrow: "Privacy policy",
  title: "A template privacy page the merchant can customize before launch.",
  description:
    "This page gives a small brand a usable privacy baseline covering inquiries, orders, analytics, and support messages. It should be reviewed and updated for the merchant’s exact tools before going live.",
  highlights: [
    {
      value: "Contact data",
      label: "Collected during WhatsApp or email support",
    },
    { value: "Order data", label: "Used to fulfil and service purchases" },
    {
      value: "Analytics",
      label: "Can be connected later if tracking is enabled",
    },
  ],
  sections: [
    {
      title: "Information the store may collect",
      paragraphs: [
        "The storefront may collect the customer’s name, phone number, shipping address, email address, size preferences, and order notes when the buyer contacts the merchant or places an order.",
        "If analytics or advertising tools are installed later, device and browsing information may also be collected according to those providers’ policies.",
      ],
    },
    {
      title: "How the information is used",
      paragraphs: [
        "Customer information is primarily used to answer inquiries, confirm availability, process orders, coordinate delivery, and provide after-sales support.",
        "The same information may also be used for fraud prevention, service improvement, and record keeping where commercially necessary.",
      ],
      bullets: [
        "Do not use customer data for unrelated marketing without consent.",
        "Merchants should disclose any third-party payment or logistics tools they actually use.",
      ],
    },
    {
      title: "Sharing and storage",
      paragraphs: [
        "Customer data may be shared only with service providers required to complete the order, such as delivery partners, payment processors, or support tools.",
        "The merchant should store only the data needed to fulfil and support the order and remove outdated records where practical.",
      ],
    },
    {
      title: "Customer rights and questions",
      paragraphs: [
        "Customers should be able to request updates or corrections to their contact and order information by using the store’s support channel.",
        "If the merchant serves buyers in jurisdictions with stricter privacy requirements, this template page should be extended accordingly before launch.",
      ],
    },
  ],
  sideTitle: "Before a client uses this page",
  sideDescription:
    "Privacy pages are high-friction legal content, so the template should make customization obvious rather than burying it in code.",
  sideCards: [
    {
      title: "Replace placeholders",
      description:
        "Confirm the merchant’s real support email, payment processor, courier, and any analytics tools in use.",
    },
    {
      title: "Match the business workflow",
      description:
        "If the seller stores orders in Google Sheets, a CRM, or an OMS, that should be documented here.",
    },
    {
      title: "Keep it jurisdiction-aware",
      description:
        "This template copy is a baseline, not legal advice. Merchants should adjust it for local compliance.",
    },
  ],
};

export const termsPage: ContentPageData = {
  eyebrow: "Terms of service",
  title:
    "Commercial terms that make the storefront feel launch-ready instead of demo-only.",
  description:
    "The template terms page covers core commercial expectations for pricing, orders, product display, and store usage. It should still be reviewed and edited to reflect the merchant’s real operations.",
  highlights: [
    {
      value: "Catalog",
      label: "Product details are shown as accurately as practical",
    },
    { value: "Orders", label: "Confirmed manually through WhatsApp support" },
    {
      value: "Policies",
      label: "Shipping and exchange rules apply alongside these terms",
    },
  ],
  sections: [
    {
      title: "Product information and availability",
      paragraphs: [
        "The merchant should aim to present product descriptions, colors, fabrics, and sizing guidance as accurately as possible, but minor variation may occur due to photography, screens, and handcrafted production.",
        "Availability can change quickly during festive periods, so order confirmation should always happen through the seller conversation before the order is treated as final.",
      ],
    },
    {
      title: "Pricing and order confirmation",
      paragraphs: [
        "Listed prices are presented in Indian rupees unless otherwise stated and may be updated without prior notice.",
        "An order is only confirmed after the merchant explicitly accepts it through WhatsApp or another support channel and confirms applicable shipping, customization, or payment terms.",
      ],
      bullets: [
        "Payment links or manual transfer instructions should come only from the merchant.",
        "The merchant may refuse or cancel suspicious or unserviceable orders.",
      ],
    },
    {
      title: "Cancellations, exchanges, and support",
      paragraphs: [
        "Order changes or cancellations should be handled according to production status and dispatch timing.",
        "Shipping, exchange, and damaged-item handling should follow the store’s published support policy.",
      ],
    },
    {
      title: "Website usage and intellectual property",
      paragraphs: [
        "All storefront copy, layouts, branding, graphics, and original merchandising content belong to the merchant or template owner unless otherwise stated.",
        "Visitors may not reproduce, scrape, resell, or misuse the site’s design, content, or assets without permission.",
      ],
    },
  ],
  sideTitle: "Why this matters in a template",
  sideDescription:
    "Terms pages signal completeness. Without them, even a strong storefront still feels like a prototype.",
  sideCards: [
    {
      title: "Supports professional handoff",
      description:
        "Merchants expect the standard policy pages to exist before they customize the store.",
    },
    {
      title: "Clarifies order flow",
      description:
        "The page reinforces that WhatsApp is part of the checkout workflow, not a casual support add-on.",
    },
    {
      title: "Reduces edge-case confusion",
      description:
        "Cancellation, availability, and content-ownership language prevents avoidable disputes later.",
    },
  ],
};

export const faqGroups: FAQGroup[] = [
  {
    title: "Ordering and support",
    description:
      "These questions explain the WhatsApp-first buying flow used by the template.",
    items: [
      {
        question: "How do customers place an order?",
        answer:
          "Customers browse the catalog, select product details on the product page, and then continue into WhatsApp with a pre-filled order message containing the item, size, quantity, and notes.",
      },
      {
        question: "Can the merchant confirm stock before payment?",
        answer:
          "Yes. The intended workflow is to confirm stock, shipping cost, delivery timing, and any customization on WhatsApp before payment is collected.",
      },
      {
        question: "Does the template include a traditional cart checkout?",
        answer:
          "No. This version is positioned as a WhatsApp-commerce storefront for brands that sell better through assisted conversations rather than full cart infrastructure.",
      },
    ],
  },
  {
    title: "Shipping and product guidance",
    description:
      "These questions reduce hesitation around fit, timing, and support.",
    items: [
      {
        question: "How quickly are ready products dispatched?",
        answer:
          "The demo policy assumes dispatch within one to three working days for ready stock, with the exact timing confirmed by the seller after inquiry.",
      },
      {
        question: "Can buyers ask for fit or styling help?",
        answer:
          "Yes. Each collection and product page is designed to encourage direct fit, styling, and urgency questions through WhatsApp.",
      },
      {
        question: "Are all items returnable?",
        answer:
          "Not by default. The template assumes exchange-first handling for eligible products and recommends marking altered, intimate, and clearance items as non-returnable.",
      },
    ],
  },
  {
    title: "Template setup",
    description:
      "These questions help a buyer understand how quickly the template can be rebranded.",
    items: [
      {
        question: "Where should a client update the store details?",
        answer:
          "The brand, contact, navigation, and support/legal content are centralized in the site data layer so the store can be rebranded without rewriting page components.",
      },
      {
        question: "Can the demo content be replaced easily?",
        answer:
          "Yes. Collections, products, policies, and support copy are all structured data, which makes it much easier to swap out than hardcoded JSX.",
      },
      {
        question: "Can analytics or a payment link flow be added later?",
        answer:
          "Yes. This template is a strong first commerce layer, and tracking, lead capture, or payment-link follow-up can be added without reworking the whole storefront.",
      },
    ],
  },
];

export const contactMethods: ContactMethod[] = [
  {
    title: "WhatsApp sales",
    value: siteConfig.phoneDisplay,
    description:
      "Use for product recommendations, order confirmation, and urgent delivery checks.",
    href: `https://wa.me/${siteConfig.whatsappNumber}`,
  },
  {
    title: "Email support",
    value: siteConfig.supportEmail,
    description:
      "Use for policy questions, delivery follow-up, and order issue documentation.",
    href: `mailto:${siteConfig.supportEmail}`,
  },
  {
    title: "Studio address",
    value: siteConfig.address,
    description:
      "Use for showroom visits, local pickup coordination, or business correspondence.",
  },
  {
    title: "Working hours",
    value: siteConfig.hours,
    description:
      "Messages outside this window can still be received, but support may respond later.",
  },
];

export const contactHelpTopics: SideCard[] = [
  {
    title: "Fit and sizing support",
    description:
      "Guide shoppers toward the right size before they commit to an order.",
  },
  {
    title: "Urgent festive deliveries",
    description:
      "Confirm dispatch timing and shipping feasibility before payment is collected.",
  },
  {
    title: "Post-order resolution",
    description:
      "Give buyers one clear place to report delivery issues, exchange requests, or damaged items.",
  },
];

export const sizeGuides: Record<"Men" | "Women" | "Children", SizeGuide> = {
  Men: {
    title: "Menswear size guide",
    description:
      "Use the chest and shoulder measurements as the primary reference when recommending kurtas, shirts, and jackets.",
    headers: ["S", "M", "L", "XL", "XXL"],
    rows: [
      { label: "Chest", values: ["38", "40", "42", "44", "46"] },
      { label: "Shoulder", values: ["16.5", "17", "17.5", "18", "18.5"] },
      { label: "Length", values: ["41", "42", "43", "44", "45"] },
    ],
    notes: [
      "Measurements are in inches and may vary slightly by silhouette.",
      "Structured jackets may fit slimmer than regular kurtas.",
    ],
  },
  Women: {
    title: "Womenswear size guide",
    description:
      "Use bust and waist first for kurtis and sets. Sarees are typically free size unless otherwise noted on the product.",
    headers: ["XS", "S", "M", "L", "XL"],
    rows: [
      { label: "Bust", values: ["34", "36", "38", "40", "42"] },
      { label: "Waist", values: ["28", "30", "32", "34", "36"] },
      { label: "Hip", values: ["38", "40", "42", "44", "46"] },
    ],
    notes: [
      "Free-size sarees include blouse fabric where mentioned in the product details.",
      "For fitted festive sets, recommend choosing the larger size if between measurements.",
    ],
  },
  Children: {
    title: "Children's size guide",
    description:
      "Use age band as the starting point, then confirm height or chest if the buyer wants extra confidence before ordering.",
    headers: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "9-10Y"],
    rows: [
      { label: "Chest", values: ["22", "24", "26", "28", "29"] },
      { label: "Height", values: ["34", "40", "46", "50", "53"] },
      { label: "Waist", values: ["20", "21", "22", "23", "24"] },
    ],
    notes: [
      "Children's festive fits are intentionally more relaxed for movement and comfort.",
      "If a child is between age bands, confirm height and choose the larger option for longer wear.",
    ],
  },
};
