import Link from "next/link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/data/site";
import { formatBDT } from "@/lib/format";

export function AnnouncementBar() {
  return (
    <div className="bg-teal-900 text-ivory">
      <Container className="flex min-h-9 items-center justify-center py-2 text-center">
        <p className="text-body-sm text-teal-200">
          Complimentary delivery across Bangladesh on orders over{" "}
          <span className="font-medium text-gold">
            {formatBDT(siteConfig.delivery.freeThreshold)}
          </span>
          <span className="mx-2 text-gold/50" aria-hidden="true">
            ·
          </span>
          <Link
            href="/shop"
            className="underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold"
          >
            Order directly on WhatsApp
          </Link>
        </p>
      </Container>
    </div>
  );
}
