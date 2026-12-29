export interface NavLink {
  label: string;
  href: string;
}

export const mainNavLinks: NavLink[] = [
  { label: "Shop", href: "/shop" },
  { label: "Sharee", href: "/shop/sharee" },
  { label: "Three-Piece", href: "/shop/three-piece" },
  { label: "Nokshi Katha", href: "/shop/nokshi-katha" },
  { label: "Churi", href: "/shop/churi" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "About", href: "/about" },
];

export const footerColumns = {
  shop: [
    { label: "Shop All", href: "/shop" },
    { label: "Sharee Collection", href: "/shop/sharee" },
    { label: "Three-Piece Collection", href: "/shop/three-piece" },
    { label: "Nokshi Katha", href: "/shop/nokshi-katha" },
    { label: "Churi & Bangles", href: "/shop/churi" },
    { label: "Lookbook", href: "/lookbook" },
    { label: "Wishlist", href: "/wishlist" },
  ],
  company: [
    { label: "About Meghbunon", href: "/about" },
    { label: "Our Craft", href: "/lookbook/inside-rupganj-how-a-meghbunon-jamdani-is-woven" },
    { label: "Contact Us", href: "/contact" },
    { label: "Account", href: "/login" },
  ],
  help: [
    { label: "FAQ", href: "/faq" },
    { label: "Shipping & Delivery", href: "/shipping-delivery" },
    { label: "Return & Refund Policy", href: "/return-refund-policy" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};
