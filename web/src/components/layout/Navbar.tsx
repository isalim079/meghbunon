"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Container } from "@/components/ui/container";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { mainNavLinks } from "@/data/navigation";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { useAppDispatch } from "@/store/hooks";
import { closeAllOverlays, setMobileNavOpen } from "@/store/slices/uiSlice";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const lastYRef = React.useRef(0);

  React.useEffect(() => {
    dispatch(closeAllOverlays());
  }, [pathname, dispatch]);

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > 140 && y > lastYRef.current + 6) {
        setHidden(true);
      } else if (y < lastYRef.current - 6 || y < 80) {
        setHidden(false);
      }
      lastYRef.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm transition-transform duration-[var(--dur)] ease-[var(--ease-brand)]",
        scrolled ? "border-b border-line" : "border-b border-transparent",
        hidden && "-translate-y-full"
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-3 lg:h-20">
        {/* Mobile menu trigger */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => dispatch(setMobileNavOpen(true))}
            aria-label="Open navigation menu"
            className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] text-teal cursor-pointer transition-colors hover:bg-line-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>

        {/* Brand horizontal logo */}
        <Link
          href="/"
          aria-label="Meghbunon home"
          className="inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
        >
          <Image
            src="/brand/navbar-logo-light.svg"
            alt="Meghbunon"
            width={168}
            height={42}
            priority
            className="h-8 w-auto sm:h-9 lg:h-10"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {mainNavLinks.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "btn-link py-1 text-nav transition-colors",
                      active ? "text-teal" : "text-ink-2 hover:text-teal"
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right utility: Direct WhatsApp order button (Search, Wishlist, Profile hidden until enabled) */}
        <div className="flex items-center">
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order on WhatsApp"
            className="inline-flex h-10 items-center gap-2 rounded-[var(--radius)] border border-line bg-white px-3 text-body-sm font-medium text-teal transition-colors hover:border-teal hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal sm:px-4"
          >
            <WhatsAppIcon className="size-4 text-whatsapp" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </Container>
    </header>
  );
}
