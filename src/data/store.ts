export type CategorySlug = "men" | "women" | "children";

export interface CategoryPageStat {
  label: string;
  value: string;
}

export interface CategoryFeature {
  title: string;
  description: string;
  image: string;
}

export interface CategoryPageContent {
  slug: CategorySlug;
  name: "Men" | "Women" | "Children";
  kicker: string;
  title: string;
  description: string;
  heroImage: string;
  supportingImage: string;
  stats: CategoryPageStat[];
  storyHeading: string;
  storyCopy: string;
  features: CategoryFeature[];
  assistanceHeading: string;
  assistanceCopy: string;
}

export const homeCollections = [
  {
    slug: "men" as const,
    title: "Men",
    description:
      "Ceremony kurtas, polished shirts, and sharp layers built for festive hosting and dressed-up evenings.",
    image:
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=1400",
  },
  {
    slug: "women" as const,
    title: "Women",
    description:
      "Sarees, kurtis, and elegant sets styled for celebrations, gifting, and statement dressing.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1400",
  },
  {
    slug: "children" as const,
    title: "Children",
    description:
      "Festive outfits designed for comfort first, with easy fits and playful occasion-ready details.",
    image:
      "https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&q=80&w=1400",
  },
];

export const homeSellingPoints = [
  {
    title: "Brand-led landing page",
    description:
      "The homepage introduces the label, mood, and trust signals before pushing shoppers into the catalog.",
  },
  {
    title: "WhatsApp purchase flow",
    description:
      "Every product page turns selection details into a ready-to-send WhatsApp order message for faster conversion.",
  },
  {
    title: "Distinct category storytelling",
    description:
      "Men, Women, and Children collections each get their own sales angle, imagery, and supporting content.",
  },
];

export const orderingSteps = [
  {
    step: "01",
    title: "Browse the brand",
    description:
      "Shoppers land on a polished brand page and jump into the collection that matches their need.",
  },
  {
    step: "02",
    title: "Select product details",
    description:
      "Size, quantity, and notes are collected on the product page so the WhatsApp chat starts with useful context.",
  },
  {
    step: "03",
    title: "Confirm and close the order",
    description:
      "The seller continues the conversation on WhatsApp for payment, delivery, and follow-up service.",
  },
];

export const testimonials = [
  {
    quote:
      "The catalog feels premium, but the WhatsApp checkout keeps the buying process personal and fast.",
    author: "Riya Sharma",
    role: "Festivewear customer",
  },
  {
    quote:
      "This template makes the collections look editorial instead of generic, which helps justify premium pricing.",
    author: "Arindam Sen",
    role: "Boutique founder",
  },
];

export const categoryPages: Record<CategorySlug, CategoryPageContent> = {
  men: {
    slug: "men",
    name: "Men",
    kicker: "Refined menswear",
    title:
      "Structured looks for ceremonies, hosting, and elevated everyday dressing.",
    description:
      "The Men collection is positioned for shoppers who want polish without overthinking the styling. The edit balances occasion kurtas, breathable shirts, and layer-friendly separates.",
    heroImage:
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=1800",
    supportingImage:
      "https://images.unsplash.com/photo-1602810316693-3667c854239a?auto=format&fit=crop&q=80&w=1200",
    stats: [
      { value: "3-day", label: "Average dispatch for ready pieces" },
      { value: "S-XXL", label: "Core size range" },
      { value: "1:1", label: "WhatsApp styling support" },
    ],
    storyHeading:
      "Built for the host, the groom’s crew, and the last-minute dresser.",
    storyCopy:
      "Menswear shoppers care about confidence, fit, and delivery certainty. This page leans into those concerns with occasion-based storytelling and quick seller access.",
    features: [
      {
        title: "Ceremony-ready kurtas",
        description:
          "Statement pieces with enough structure for wedding events, pujas, and family gatherings.",
        image:
          "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&q=80&w=1000",
      },
      {
        title: "Smart casual shirts",
        description:
          "Breathable fabrics and easy colors that work from dinners to destination weekends.",
        image:
          "https://images.unsplash.com/photo-1602810316693-3667c854239a?auto=format&fit=crop&q=80&w=1000",
      },
      {
        title: "Layered festive styling",
        description:
          "Waistcoats and jackets that let shoppers upgrade a simple look without buying a full outfit.",
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=1000",
      },
    ],
    assistanceHeading: "Need help with fit or occasion styling?",
    assistanceCopy:
      "The WhatsApp CTA on each product is tuned for quick fit questions, delivery checks, and outfit recommendations.",
  },
  women: {
    slug: "women",
    name: "Women",
    kicker: "Occasion-led womenswear",
    title:
      "Elegant drapes, elevated sets, and statement pieces made for memorable entrances.",
    description:
      "The Women collection needs a softer, more luxurious sales story. This page emphasizes fabric richness, gifting occasions, and consultation-led support for premium buys.",
    heroImage:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1800",
    supportingImage:
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1200",
    stats: [
      { value: "4 edits", label: "Wedding and festive styling moods" },
      { value: "Video", label: "WhatsApp drape and detail walkthroughs" },
      { value: "Top picks", label: "Curated premium silhouettes" },
    ],
    storyHeading:
      "Merchandised for shoppers buying for an event, not just browsing a SKU.",
    storyCopy:
      "Womenswear converts better when the page feels aspirational. The structure here uses richer imagery, product context, and direct consultation prompts for higher-consideration purchases.",
    features: [
      {
        title: "Statement sarees",
        description:
          "Hero products designed to anchor festive wardrobes, gifting, and celebratory occasions.",
        image:
          "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000",
      },
      {
        title: "Easy festive kurtis",
        description:
          "Polished everyday options for office festivities, dinners, and lighter family events.",
        image:
          "https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?auto=format&fit=crop&q=80&w=1000",
      },
      {
        title: "Event styling support",
        description:
          "Built-in WhatsApp consultation prompts help close premium orders with more confidence.",
        image:
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000",
      },
    ],
    assistanceHeading:
      "Planning for a wedding, gifting moment, or festive event?",
    assistanceCopy:
      "Each product page makes it easy to start a richer WhatsApp conversation about drape, blouse options, and delivery timing.",
  },
  children: {
    slug: "children",
    name: "Children",
    kicker: "Comfort-first festivewear",
    title:
      "Playful occasion outfits designed to look good in photos and feel easy on active kids.",
    description:
      "Parents shop differently. This page sells comfort, breathable fabrics, easy sizing, and practical ordering support instead of pure editorial mood.",
    heroImage:
      "https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&q=80&w=1800",
    supportingImage:
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&q=80&w=1200",
    stats: [
      { value: "Soft", label: "Skin-friendly fabrics" },
      { value: "2-10Y", label: "Age-led size spread" },
      { value: "Fast", label: "WhatsApp size confirmation" },
    ],
    storyHeading:
      "This page is designed to answer the parent’s real questions quickly.",
    storyCopy:
      "Instead of selling only on aesthetics, the Children edit highlights comfort, movement, easy closures, and quick size confirmation through WhatsApp before purchase.",
    features: [
      {
        title: "Easy festive sets",
        description:
          "Coordinated looks that reduce decision fatigue for parents buying close to an event.",
        image:
          "https://images.unsplash.com/photo-1594938328870-9623159c8c99?auto=format&fit=crop&q=80&w=1000",
      },
      {
        title: "Soft-touch fabrics",
        description:
          "Breathable materials selected to stay comfortable through long family functions and school events.",
        image:
          "https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&q=80&w=1000",
      },
      {
        title: "Parent-friendly support",
        description:
          "WhatsApp ordering captures size, urgency, and notes in one message so follow-up is faster.",
        image:
          "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&q=80&w=1000",
      },
    ],
    assistanceHeading: "Unsure about age sizing or event delivery timing?",
    assistanceCopy:
      "The order form and quick-action buttons are set up to start the conversation with the details a parent usually asks first.",
  },
};
