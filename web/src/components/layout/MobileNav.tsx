"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronRight, Phone, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setMobileNavOpen } from "@/store/slices/uiSlice";
import { mainNavLinks } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const open = useAppSelector((state) => state.ui.mobileNavOpen);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(val) => dispatch(setMobileNavOpen(val))}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="drawer-overlay fixed inset-0 z-50 bg-teal-900/45 backdrop-blur-xs" />
        <Dialog.Content
          aria-describedby={undefined}
          className="drawer-panel fixed inset-y-0 right-0 z-50 flex w-[82vw] max-w-[310px] flex-col bg-white shadow-[var(--shadow-lg)] focus:outline-none"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Dialog.Title className="sr-only">Navigation menu</Dialog.Title>
            <Image
              src="/brand/navbar-logo-light.svg"
              alt="Meghbunon"
              width={132}
              height={32}
              className="h-7 w-auto"
            />
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close navigation menu"
                className="inline-flex size-9 items-center justify-center rounded-[var(--radius)] text-ink-2 cursor-pointer transition-colors hover:bg-line-soft hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {/* Compact refined navigation list */}
          <nav
            aria-label="Mobile navigation"
            className="flex-1 overflow-y-auto px-5 py-4"
          >
            <p className="mb-2 text-eyebrow text-gold-700">Menu</p>
            <ul className="divide-y divide-line-soft">
              {[...mainNavLinks, { label: "Contact", href: "/contact" }].map(
                (item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(`${item.href}/`));
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => dispatch(setMobileNavOpen(false))}
                        className={cn(
                          "flex min-h-11 items-center justify-between py-2.5 text-body-sm font-medium tracking-wide transition-colors",
                          active
                            ? "text-teal"
                            : "text-ink-2 hover:text-teal"
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronRight
                          className={cn(
                            "size-3.5 transition-transform",
                            active ? "text-gold-700" : "text-ink-4"
                          )}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                }
              )}
            </ul>

            {/* Direct WhatsApp numbers */}
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-eyebrow text-gold-700">WhatsApp & Phone</p>
              <div className="mt-3 space-y-2">
                {siteConfig.whatsappNumbers.map((num) => (
                  <a
                    key={num.raw}
                    href={buildGeneralWhatsAppUrl(undefined, num.raw)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-body-sm text-ink-2 transition-colors hover:text-teal"
                  >
                    <Phone className="size-3.5 text-gold-700" aria-hidden="true" />
                    <span className="tabular-nums">{num.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </nav>

          {/* Sticky drawer footer CTA */}
          <div className="border-t border-line bg-ivory px-5 py-4">
            <Button variant="whatsapp" size="sm" fullWidth asChild>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-4" />
                <span>Order on WhatsApp</span>
              </a>
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
