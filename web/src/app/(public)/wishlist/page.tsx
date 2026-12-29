import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { WishlistClient } from "./_components/WishlistClient";

export const metadata = buildMetadata({
  title: "Your Wishlist",
  description: "View your saved Meghbunon sharees and three-piece sets.",
  path: "/wishlist",
  noIndex: true,
});

export default function WishlistPage() {
  return (
    <>
      <Section variant="ivory" size="sm" className="border-b border-line">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]}
          />
          <div className="mt-6">
            <Eyebrow>Saved pieces</Eyebrow>
            <h1 className="text-h1 mt-3 text-teal">Your Wishlist</h1>
          </div>
        </Container>
      </Section>

      <Section variant="white" size="md">
        <Container>
          <WishlistClient />
        </Container>
      </Section>
    </>
  );
}
