# Olympex Skincare (olympexskincare.store)

A storefront for six skincare products, built with Next.js and Tailwind CSS.

## Run it

```bash
npm install
npm run dev        # http://localhost:3002
```

For a production run: `npm run build`, then `npm start` (same port). Checks: `npm run typecheck` and `npm run lint`.

## Where things live

| What | File |
| --- | --- |
| Name, domain, support email, shipping rates, announcements, menus, the search-engine switch | `src/config/site.ts` |
| Products, prices, ingredients, directions | `src/data/products.ts` |
| Ingredient guide | `src/data/ingredients.ts` |
| Morning and evening routines | `src/data/routines.ts` |
| Questions and answers | `src/data/faqs.ts` |
| Customer reviews (empty; the section stays hidden until it has entries) | `src/data/reviews.ts` |
| Colours, type and shared styles | `src/app/globals.css` |
| Images, with sizes and where each is used | `public/images/README.md` |

## Card payments for other shops

`/pay` is a hosted Stripe checkout page that other shops you own can
redirect their own customers to, so every charge settles to one Stripe account. See
`docs/CARD-PAYMENTS.md` for how it works and how to register a shop.

## What is not connected

- **This storefront's own checkout.** There is no payment provider wired to it yet. "Checkout" in the bag explains this and offers to email the bag to support. (It could use `/pay` too, the same way another shop does — that's a separate change from the `/pay` page itself.)
- **Email sign-up.** The footer form opens a ready-written message in the visitor's email app.
- **Accounts, stock and orders.** The bag is saved in the visitor's browser only.

## Before launch

- [ ] Confirm each ingredient list, direction, size and price against the real formulas and packs. The lists on the site are marked provisional.
- [ ] Confirm the sunscreen. SPF and "broad-spectrum" claims need testing, and in the U.S. sunscreen is regulated as an over-the-counter drug with its own labelling rules.
- [ ] Confirm the shipping rates, delivery times and returns policy.
- [ ] Have the privacy policy and terms reviewed, and add the business's legal name and postal address.
- [ ] Point `olympexskincare.store` at the hosting and create the `support@olympexskincare.store` mailbox. Both are set in `src/config/site.ts`.
- [ ] To use `/pay`, copy `.env.example` to `.env.local` and add this site's own Stripe keys.
- [ ] Connect checkout and, if wanted, an email list service; update the privacy policy to match.
- [ ] Replace the product photographs with photographs of the real packaging.
- [ ] Set `indexable: true` in `src/config/site.ts` so search engines can list the site.
