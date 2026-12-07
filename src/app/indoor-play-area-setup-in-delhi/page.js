import IndoorPlayAreaInfoSection, { IndoorPlayAreaIntro } from "../components/IndoorPlayAreaInfoSection";
import PageBanner from "../components/PageBanner";
import ProductGrid from "../components/ProductGrid";

const PAGE_URL = "https://www.playareamanufacturer.com/indoor-play-area-setup-in-delhi";

export const metadata = {
  title: "Best Indoor Play Area Setup in Delhi - Maskeen Toys",
  description:
    "Maskeen Toys offers premium Indoor Play Area Setup in Delhi with safe, durable, and customized designs for schools, malls, cafés, and homes. Contact us now!",
  keywords: [
    "Indoor Play Area Setup",
    "Indoor Kids Play Zone Setup",
    "Best Indoor Play Area Setup in Delhi NCR",
    "soft play zone contractor India",
    "softplay zone contractor in india",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
};

// Products category-wise — har category ek alag line me dikhegi
const p = (n, title) => ({ image: `/products/product${n}.webp`, title });

const categories = [
  {
    title: "Slider Sets",
    products: [
      p(1, "SLIDER-7 PCS"),
      p(13, "SLIDER-4 PCS"),
      p(5, "4 STEP SLIDER"),
      p(22, "STEP SLIDE SET-5 PCS"),
      p(9, "TUBE SIDE SET"),
      ...[35, 37, 39, 41, 43, 44, 46, 48, 50, 52, 54, 56].map((n) => p(n, "SLIDER-7 PCS")),
    ],
  },
  {
    title: "Roll Sets",
    products: [
      p(2, "ROLL SET-7 PCS"),
      p(12, "ROLL SET-6 PCS"),
      ...[36, 38, 40, 42, 45, 47, 49, 51, 53, 55, 57].map((n) => p(n, "ROLL SET-7 PCS")),
    ],
  },
  {
    title: "Climbers & Beam Sets",
    products: [
      p(10, "CLIMBER SET"),
      p(24, "MULTI CLIMBER"),
      p(3, "HURDLE CLIMBER"),
      p(4, "BEAM SET-6 PCS"),
    ],
  },
  {
    title: "Ball Pools",
    products: [p(14, "BALL POOL SET"), p(17, "BALL POOL COMBO")],
  },
  {
    title: "Soft Rockers & Carousels",
    products: [p(7, "SOFT ROCKER"), p(23, "SOFT COROUSEL"), p(25, "SOFT COROUSEL")],
  },
  {
    title: "Soft Shape & Toddler Sets",
    products: [
      p(11, "TODDLER SET"),
      p(6, "HEXAGON SET"),
      p(8, "ROUND SET-6 PCS"),
      p(18, "CURVE SET-9 PCS"),
      p(19, "CENTER SET"),
      p(20, "SOFT CRESCENT"),
    ],
  },
  {
    title: "Foam Huts, Tunnels & Theme Sets",
    products: [
      p(15, "FOAM HUT-14 PCS"),
      p(21, "HOUSE SET"),
      p(58, "TUNNEL SET"),
      p(16, "NAVY SHIP PLAY SET"),
    ],
  },
  {
    title: "Complete Play Area Setups",
    products: [
      ...[26, 27, 28, 29, 30, 31, 32, 33, 34].map((n, i) => p(n, `PLAYAREA ${i + 1}`)),
      p(59, "PLAYAREA 10"),
    ],
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Indoor Play Area Setup in Delhi",
      serviceType: "Indoor play area and soft play zone setup",
      description: metadata.description,
      url: PAGE_URL,
      provider: {
        "@type": "Organization",
        name: "Maskeen Toys",
        url: "https://www.playareamanufacturer.com/",
        telephone: "+91-98116-44688",
      },
      areaServed: [
        { "@type": "City", name: "Delhi" },
        { "@type": "Country", name: "India" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Indoor Play Area Equipment",
        itemListElement: categories.map((category) => ({
          "@type": "OfferCatalog",
          name: category.title,
          itemListElement: [...new Set(category.products.map((item) => item.title))].map((title) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Product", name: title },
          })),
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.playareamanufacturer.com/" },
        { "@type": "ListItem", position: 2, name: "Indoor Play Area Setup in Delhi", item: PAGE_URL },
      ],
    },
  ],
};

export default function IndoorPlayAreaSetupPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <PageBanner
        title="Indoor Play Area Setup in Delhi"
        bgImage="/products/step-slide-set-5-pcs.webp"
        titleTag="p"
      />

      <IndoorPlayAreaIntro />

      <ProductGrid categories={categories} enableProductActions />

      <IndoorPlayAreaInfoSection />
    </>
  );
}
