export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Orders & Delivery" | "Products & Sizing" | "Fabric Care" | "Returns & Policy" | "About Meghbunon";
}

export const faqItems: FaqItem[] = [
  {
    id: "faq-how-to-order",
    category: "Orders & Delivery",
    question: "How do I order a sharee or three-piece from Meghbunon?",
    answer:
      "You can order directly on WhatsApp by clicking the 'Order on WhatsApp' button on any product page. The button pre-fills the product name, SKU, your selected size or colour, price, and link. Our Dhaka team confirms stock within minutes and arranges cash-on-delivery or bKash/bank payment. You can also submit an order enquiry through our Contact page.",
  },
  {
    id: "faq-price-range",
    category: "Orders & Delivery",
    question: "How much does a Meghbunon sharee or three-piece cost?",
    answer:
      "Meghbunon handloom sharees range from ৳4,650 for Tangail taant cotton to ৳13,800 for fine sheer muslin and cotton-silk jamdani with gold zari. Stitched three-piece sets range from ৳3,450 for hand-block-printed cotton to ৳8,950 for festive silk-muslin. All listed prices are in Bangladeshi Taka (BDT) with no hidden VAT.",
  },
  {
    id: "faq-delivery-areas",
    category: "Orders & Delivery",
    question: "Where in Bangladesh does Meghbunon deliver?",
    answer:
      "Meghbunon delivers nationwide across all 64 districts of Bangladesh, including Dhaka, Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur, and Mymensingh. Inside Dhaka Metro, parcels arrive via our trusted local courier; outside Dhaka, we ship through Steadfast and Pathao Courier with full parcel tracking.",
  },
  {
    id: "faq-delivery-time-charges",
    category: "Orders & Delivery",
    question: "What are the delivery times and shipping charges?",
    answer:
      "Inside Dhaka Metro, delivery takes 2 to 3 business days and costs ৳80. Outside Dhaka across Bangladesh, delivery takes 3 to 5 business days and costs ৳150. Orders of ৳8,000 or more qualify for complimentary free delivery anywhere in Bangladesh.",
  },
  {
    id: "faq-cod",
    category: "Orders & Delivery",
    question: "Do you offer Cash on Delivery (COD)?",
    answer:
      "Yes, Meghbunon offers Cash on Delivery inside Dhaka Metro with zero advance payment required. For deliveries outside Dhaka, we request only the ৳150 delivery charge in advance via bKash or Nagad to confirm dispatch, with the full product amount payable in cash upon delivery.",
  },
  {
    id: "faq-blouse-included",
    category: "Products & Sizing",
    question: "Do Meghbunon sharees come with a matching blouse piece?",
    answer:
      "Yes, every Meghbunon jamdani, muslin, Tangail cotton, and Rajshahi silk sharee includes a matching unstitched blouse piece measuring 0.8 to 0.85 metres. The exact blouse piece length and fabric are listed clearly in the specifications table on each product page.",
  },
  {
    id: "faq-stitched-sizes",
    category: "Products & Sizing",
    question: "Are Meghbunon three-piece sets stitched, and what sizes are available?",
    answer:
      "All Meghbunon three-piece sets are ready-to-wear stitched in four standard sizes: S (36 in chest), M (38 in chest), L (40 in chest), and XL (42 in chest). Each kameez has a standard length of 43 to 44 inches with generous inner seam allowance for minor tailoring adjustments.",
  },
  {
    id: "faq-fabrics",
    category: "Products & Sizing",
    question: "What fabrics does Meghbunon use?",
    answer:
      "Meghbunon works primarily with natural, breathable Bangladeshi textiles: 80- and 84-count handloom cotton jamdani, cotton-silk jamdani, sheer muslin, Tangail taant cotton, pure Rajshahi mulberry silk, combed block-print cotton, handloom linen-cotton, and cotton-voile-lined festive georgette.",
  },
  {
    id: "faq-colour-accuracy",
    category: "Products & Sizing",
    question: "Will the colour of my sharee or three-piece match the photos?",
    answer:
      "We photograph every Meghbunon piece in natural studio daylight without heavy colour filters so the tones stay true to life. Slight variations can occur across different phone screens, and minor artisanal differences in handloom weave or hand block print are natural marks of handmade cloth.",
  },
  {
    id: "faq-care-jamdani",
    category: "Fabric Care",
    question: "How should I wash and store a handloom jamdani or silk sharee?",
    answer:
      "Dry clean is recommended for all silk, muslin, and cotton-silk jamdani sharees, and for the first wash of pure cotton jamdani. Store folded inside a breathable cotton wrap away from direct sunlight and humidity, and refold along alternate creases every few months to keep zari threads supple.",
  },
  {
    id: "faq-care-cotton",
    category: "Fabric Care",
    question: "How do I care for Meghbunon cotton and linen three-piece sets?",
    answer:
      "Hand wash cotton and handloom linen-cotton sets separately in cold water using a mild liquid detergent. Never bleach or wring forcefully. Dry inside-out in the shade to preserve natural dye depth, and steam iron on medium heat while slightly damp.",
  },
  {
    id: "faq-returns-exchanges",
    category: "Returns & Policy",
    question: "What is Meghbunon's return and exchange policy?",
    answer:
      "Meghbunon accepts returns and size exchanges within 7 days of delivery for unworn, unwashed items with original tags intact. If you receive a damaged or incorrect item, we replace it or issue a full refund at zero extra shipping cost. Message us on WhatsApp with your order SKU to initiate an exchange.",
  },
  {
    id: "faq-where-made",
    category: "About Meghbunon",
    question: "Who is Meghbunon and where are your pieces woven?",
    answer:
      "Meghbunon (মেঘবুনন, meaning 'cloud weaving') is a Bangladeshi clothing brand founded in Dhaka in 2026. Our jamdani and muslin sharees are woven by partner artisans in Rupganj and Sonargaon (Narayanganj), our taant cotton in Pathrail (Tangail), our silk in Rajshahi, and our three-piece sets are tailored in Dhaka.",
  },
  {
    id: "faq-contact-store",
    category: "About Meghbunon",
    question: "Does Meghbunon have a physical showroom or how can I contact you?",
    answer:
      "Meghbunon operates online from Kalampur, Dhamrai, Dhaka, Bangladesh with nationwide courier delivery across all 64 districts. Customer visits and in-person pickup are not available yet. You can reach our order and styling team Saturday through Thursday, 10:00 AM to 8:00 PM BST on WhatsApp at +880 1517-804568 or +880 1997-725108, or by email at hello@meghbunon.com.",
  },
];
