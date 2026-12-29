import * as React from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { MobileNav } from "@/components/layout/MobileNav";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { BackToTop } from "@/components/layout/BackToTop";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-white">
      <Preloader />
      <ScrollProgress />
      <AnnouncementBar />
      <Navbar />
      <MobileNav />
      <SearchOverlay />
      <main id="content" className="flex-1 overflow-x-clip">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
