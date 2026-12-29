import { buildMetadata } from "@/lib/seo";
import { LegalDocument } from "../_legal/LegalDocument";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "Terms governing browsing, product pricing in BDT, WhatsApp ordering, and delivery with Meghbunon in Bangladesh.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms of Service"
      eyebrow="Legal"
      updatedAt="28 December 2026"
      path="/terms"
      sections={[
        {
          heading: "1. Orders & confirmation",
          paragraphs: [
            "Meghbunon operates as a catalog storefront with direct WhatsApp ordering and enquiry confirmation. An order is confirmed once our Dhaka team verifies stock and sends your dispatch summary.",
            "All prices are listed in Bangladeshi Taka (BDT) and reflect the current edition price at the time of confirmation.",
          ],
        },
        {
          heading: "2. Handloom & artisanal character",
          paragraphs: [
            "Because our jamdani, muslin, and Tangail sharees are woven on handlooms and our cotton sets are hand-block-printed, subtle variations in weave texture or print alignment are natural characteristics of handmade textiles rather than defects.",
          ],
        },
        {
          heading: "3. Intellectual property",
          paragraphs: [
            "All Meghbunon brand marks, photography, product descriptions, and editorial lookbook articles belong to Meghbunon and may not be reproduced commercially without written permission.",
          ],
        },
      ]}
    />
  );
}
