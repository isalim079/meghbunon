import { buildMetadata } from "@/lib/seo";
import { LegalDocument } from "../_legal/LegalDocument";
import { siteConfig } from "@/data/site";
import { formatBDT } from "@/lib/format";

export const metadata = buildMetadata({
  title: "Shipping & Delivery",
  description:
    "Delivery timelines, shipping charges inside Dhaka and across all 64 districts of Bangladesh, and Cash on Delivery details for Meghbunon.",
  path: "/shipping-delivery",
});

export default function ShippingDeliveryPage() {
  return (
    <LegalDocument
      title="Shipping & Delivery"
      eyebrow="Customer care"
      updatedAt="28 December 2026"
      path="/shipping-delivery"
      sections={[
        {
          heading: "1. Delivery timelines & charges",
          paragraphs: [
            `Inside Dhaka Metro: ${siteConfig.delivery.dhaka}.`,
            `Outside Dhaka (all 64 districts of Bangladesh): ${siteConfig.delivery.outsideDhaka}.`,
            `Orders of ${formatBDT(siteConfig.delivery.freeThreshold)} or more qualify for complimentary free delivery nationwide.`,
          ],
        },
        {
          heading: "2. Cash on Delivery (COD)",
          paragraphs: [
            "Cash on Delivery is available inside Dhaka Metro with no advance payment required. For orders outside Dhaka, we request the ৳150 delivery fee in advance via bKash or Nagad to confirm courier booking, and the full garment price is payable in cash upon delivery.",
          ],
        },
        {
          heading: "3. Packaging",
          paragraphs: [
            "Every Meghbunon jamdani and silk sharee is folded in a breathable unbleached cotton storage pouch inside a protective moisture-resistant outer parcel.",
          ],
        },
      ]}
    />
  );
}
