# Meghbunon SEO Tasks

## Confirmed business decisions

- Brand name is Meghbunon (মেঘবুনন). The storefront focuses on sharees and three-piece sets.
- Meghbunon operates online from Kalampur, Dhamrai, Dhaka, Bangladesh (কালামপুর, ধামরাই, ঢাকা, বাংলাদেশ). Customers order through WhatsApp and receive their purchases by courier. Customer visits and pickup are unavailable today.
- The two WhatsApp contacts are +880 1517-804568 and +880 1997-725108.
- Keep the existing English URLs and publish dedicated Bangla pages under `/bn`. Both languages share inventory, prices and contact information.
- Treat all 16 existing catalogue records as samples until individually verified. Facebook and a physical shop are planned for later.
- Prioritize Google and AI search visibility for Meghbunon and মেঘবুনন first. Build category visibility for sharee, saree, three-piece and Bangla equivalents. Track WhatsApp enquiries and confirmed orders separately.

## Task register

Use **Pending**, **In progress**, **Blocked**, **Ready to verify**, **Done** or **Future**. Update the affected rows when work advances and link verification or blockers to the [Agent Tracker](Agent%20Tracker.md).

| ID | Priority | Status | Task and completion check |
|---|---|---|---|
| SEO-001 | P0 | Done | Create this task register and the agent work log. |
| SEO-002 | P0 | Done | Centralize the bilingual location and both WhatsApp contacts. Replace the Dhanmondi business address and verify both WhatsApp links. Hide unverified profiles. |
| SEO-003 | P0 | Pending | Protect sample products and assets on public routes, APIs, search, recommendations, structured data, sitemaps and AI catalogues. Use access-controlled previews and show an accurate public coming-soon state while the catalogue is empty. |
| SEO-004 | P0 | Done | Add optional physical shop and social profile settings to the existing site configuration. Verify the online-only state and test the future shop state using test data. |
| SEO-005 | P0 | Pending | Make WhatsApp the reliable ordering and support path. Replace the simulated enquiry success with a working delivery flow or remove the form. |
| SEO-006 | P1 | Pending | Improve metadata, canonicals, server-rendered content, crawlable pagination, sitemap and robots rules. Verify real 404s and exclude utility pages and duplicate filters from indexing. |
| SEO-007 | P1 | Pending | Update organization and product structured data. Verify that published prices and availability match the visible catalogue. Remove unsupported expiry dates and physical store claims. |
| SEO-008 | P1 | Pending | Publish dedicated Bangla pages with human-reviewed content, localized metadata, a language switcher, self-canonicals and reciprocal language alternates for completed translations. |
| SEO-009 | P1 | Pending | Verify access for search crawlers, including Googlebot, Bingbot and OAI-SearchBot. Generate supplementary AI text endpoints from approved content. Treat training permissions as a separate decision. |
| SEO-010 | P1 | Pending | Check rendered mobile and desktop pages, measure Core Web Vitals, and verify analytics and WhatsApp click tracking without collecting message contents or customer phone numbers. |
| SEO-011 | P0 | Blocked | Publish products after verifying photos, price, availability, fabric, sizing, claims and applicable policies. |
| SEO-012 | P1 | Blocked | Verify Search Console and Bing Webmaster Tools and submit the sitemap once the public deployment and account access are available. |
| SEO-013 | P2 | Future | Publish original Lookbook guides and monitor branded, category and Bangla queries, AI referrals and organic enquiries. |
| SEO-014 | P2 | Future | Add the official Facebook URL once available. Verify links and organization markup. |
| SEO-015 | P2 | Future | Activate the physical shop once it opens. Verify the public address, directions, hours and pickup policy. Set up Google Business Profile and Maps once eligible. |

## Future shop and Facebook handoff

Use `web/src/data/site.ts` to hold the shared business settings. Keep the public base in Kalampur separate from optional visitor details. Store customer support hours separately from shop hours.

- **Before the shop opens:** Show the online ordering and courier information. Keep visiting directions, shop hours, pickup and physical-shop structured data hidden.
- **When the shop opens:** Add the verified address, opening hours and Maps link to the shop settings. Enable pickup only if offered. Check the contact page, footer, FAQ, structured data and AI text in both languages. Google Business Profile creation and verification are separate from enabling the website settings.
- **When Facebook launches:** Add the verified page URL in the social settings. Check that the public links and organization `sameAs` match the official page.

The [existing SEO checklist](../../doc/SEO_CHECKLIST.md) describes the original implementation. Follow the confirmed business decisions and task statuses above where it differs. Reconcile that checklist during SEO implementation.
