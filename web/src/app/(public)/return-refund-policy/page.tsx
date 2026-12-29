import { buildMetadata } from "@/lib/seo";
import { LegalDocument } from "../_legal/LegalDocument";

export const metadata = buildMetadata({
  title: "Return & Refund Policy",
  description:
    "Meghbunon 7-day return and size exchange policy for handloom sharees and three-piece sets across Bangladesh.",
  path: "/return-refund-policy",
});

export default function ReturnRefundPage() {
  return (
    <LegalDocument
      title="Return & Refund Policy"
      eyebrow="Customer care"
      updatedAt="28 December 2026"
      path="/return-refund-policy"
      sections={[
        {
          heading: "1. 7-day exchange & return window",
          paragraphs: [
            "We accept size exchanges and returns within 7 calendar days of delivery for unworn, unwashed items with original tags and cotton storage packaging intact.",
            "To initiate an exchange or return, message us on WhatsApp with your SKU, order name, and a clear photograph of the item.",
          ],
        },
        {
          heading: "2. Damaged or incorrect items",
          paragraphs: [
            "If you receive a damaged piece or the wrong SKU, Meghbunon covers all return and replacement courier charges and dispatches a replacement or full refund immediately upon verification.",
          ],
        },
        {
          heading: "3. Refund timeline",
          paragraphs: [
            "Approved refunds are processed within 3 to 5 business days via bKash, Nagad, or local bank transfer.",
          ],
        },
      ]}
    />
  );
}
