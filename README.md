# Brocode Ecommerce

Static men's clothing storefront (HTML, CSS, and JavaScript). Cart, wishlist, login, register, and checkout run in the browser with `localStorage`. There is no backend.

## Run locally with Docker

From this folder:

```bash
docker compose up -d
```

Open [http://127.0.0.1:3330](http://127.0.0.1:3330).

The container publishes only on localhost port 3330.

Stop it with:

```bash
docker compose down
```

## Demo account

Made-up local values for this browser demo:

- Email: `demo@brocode.local`
- Password: `DemoLocal123`

You can also register a new local account on the Register page. Nothing is sent to a server.

## Core pages

- Home: `/` or `/index.html`
- Collections and filters: `/collections.html`
- Product overview: `/overview.html?id=dbz-pullover`
- Cart: `/cart.html`
- Wishlist: `/wishlist.html`
- Checkout: `/checkout.html`
- Login / Register: `/login.html`, `/signup.html`
