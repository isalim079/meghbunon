import { buildMetadata } from "@/lib/seo";
import { LegalDocument } from "../_legal/LegalDocument";
import { siteConfig } from "@/data/site";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Meghbunon collects, uses, and protects your contact and delivery information when you enquire or order on WhatsApp.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      eyebrow="Legal"
      updatedAt="28 December 2026"
      path="/privacy-policy"
      sections={[
        {
          heading: "1. Information we collect",
          paragraphs: [
            "When you place an order via WhatsApp or submit an enquiry on meghbunon.com, we collect only the details required to confirm and deliver your parcel: your name, phone or WhatsApp number, delivery address, and optional email address.",
            "Your Wishlist selections are stored locally in your own browser (localStorage) and are not transmitted to our servers.",
          ],
        },
        {
          heading: "2. How we use your information",
          paragraphs: [
            "We use your contact and delivery details solely to confirm product availability, dispatch parcels through our Bangladeshi courier partners, and assist with exchanges or customer support.",
            "We never sell, rent, or trade your personal details to third-party advertisers.",
          ],
        },
        {
          heading: "3. Data security & contact",
          paragraphs: [
            `If you would like us to update or delete your enquiry records, email us at ${siteConfig.email} or message our Dhaka studio on WhatsApp.`,
          ],
        },
      ]}
    />
  );
}
