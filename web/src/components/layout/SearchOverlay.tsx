"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Search, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setSearchOpen } from "@/store/slices/uiSlice";
import { Container } from "@/components/ui/container";
import { Chip } from "@/components/ui/chip";

const POPULAR_TERMS = [
  "Jamdani",
  "Midnight Teal",
  "Muslin",
  "Cotton Three-Piece",
  "Tangail",
  "Rajshahi Silk",
];

export function SearchOverlay() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const open = useAppSelector((state) => state.ui.searchOpen);
  const [query, setQuery] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    dispatch(setSearchOpen(false));
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  };

  const handleQuickTerm = (term: string) => {
    dispatch(setSearchOpen(false));
    router.push(`/shop?q=${encodeURIComponent(term)}`);
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(val) => dispatch(setSearchOpen(val))}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-teal-900/40 backdrop-blur-xs" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white py-8 shadow-[var(--shadow-lg)] focus:outline-none"
        >
          <Container size="content">
            <div className="flex items-center justify-between">
              <Dialog.Title className="text-eyebrow text-gold-700">
                Search Meghbunon
              </Dialog.Title>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close search"
                  className="inline-flex size-10 items-center justify-center text-teal cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </Dialog.Close>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 flex items-center gap-3 border-b border-teal pb-3">
              <Search className="size-5 shrink-0 text-gold-700" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jamdani, muslin, cotton three-piece, SKU..."
                autoFocus
                className="w-full bg-transparent text-h4 text-teal placeholder:text-ink-4 focus:outline-none"
              />
              <button
                type="submit"
                className="text-btn shrink-0 text-teal cursor-pointer hover:text-gold-700"
              >
                Search
              </button>
            </form>

            <div className="mt-6">
              <p className="text-body-sm text-ink-3">Popular searches</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {POPULAR_TERMS.map((term) => (
                  <Chip key={term} onClick={() => handleQuickTerm(term)}>
                    {term}
                  </Chip>
                ))}
              </div>
            </div>
          </Container>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
