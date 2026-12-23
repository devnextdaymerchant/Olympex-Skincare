# Card payments for other shops

This site's `/pay` page is a hosted Stripe checkout that other shops you own can redirect their
customers to, instead of each site holding its own Stripe keys. One Stripe account, one place to
reconcile payments. The pattern: a shop opens a payment here (server to server), sends its
customer to `/pay?pi=<reference>` to enter a card, and this site pings the shop's webhook once
Stripe settles it.

## How a payment flows

1. The shop's server calls `POST /api/payments/create` here with the order's amount, currency,
   a return address, and (optionally) the customer's email — authenticated with its own secret.
   It gets back a `paymentIntentId`.
2. The shop redirects the customer's browser to `/pay?pi=<paymentIntentId>`.
3. The customer pays. Stripe redirects them to `/pay/return`, which (without ever putting the
   shop's real address on the Stripe payment) sends them back to the address the shop gave in
   step 1.
4. Independently of the browser, Stripe's webhook hits `/api/webhooks/stripe` here. On
   `payment_intent.succeeded` this site pings the shop's own webhook address with the settled
   amount and a reference, authenticated the same way. The shop should treat this ping, not the
   browser's return, as what actually marks an order paid.

## Registering a shop

Add an entry to `PAY_MERCHANTS` (a JSON array on one line) in this site's environment variables:

```json
[
  {
    "id": "shop",
    "name": "Example Shop",
    "origin": "https://shop.example.com",
    "altOrigins": ["https://www.shop.example.com"],
    "secret": "<64 random hex characters, unique to this shop>",
    "supportEmail": "support@shop.example.com",
    "webhookUrl": "https://shop.example.com/api/webhooks/payments/card"
  }
]
```

Only one shop today? `PAY_SHOP_*` plain variables work instead of JSON — see `.env.example`.
Once `PAY_MERCHANTS` is set, though, it is used and the `PAY_SHOP_*` variables are ignored, so
list every shop there, not just the new one.

- `origin` must be exactly the shop's public address (with or without `www`); customers are only
  ever returned to an address in `origin` or `altOrigins`.
- `secret` must match the value the shop itself sends as `Authorization: Bearer <secret>` — on
  the shop's side that's its own `CARD_PAY_SECRET`.
- `webhookUrl` defaults to `{origin}/api/webhooks/payments/card`, the path a shop
  built the same way exposes; override it if a shop's webhook lives
  somewhere else.

See `docs/CARD-PAYMENTS.md` in the shop's own repo for its side of the setup.
