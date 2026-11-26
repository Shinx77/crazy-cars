# Crazy Cars
https://crazy-cars.shinx7.workers.dev
A used-car dealership website built with React and Vite.

## Run it

```bash
npm install
npm run dev      # opens at http://localhost:5173
npm run build    # production build in dist/
```

Needs Node.js 18 or newer.

## Cloudflare D1 database

Create and configure the database once:

```bash
npm install
npm run db:create
npm run db:migrate:local
npm run build
npm run dev:worker
```

Put the database ID printed by `npm run db:create` into `database_id` in `wrangler.jsonc`.
For production:

```bash
npm run db:migrate
npm run deploy
```

## Where things are

```
src/
  App.jsx                    page layout
  data/cars.js               filter labels and price logic
  utils/money.js             rupee formatting and EMI maths
  hooks/useActiveSection.js  highlights the current section in the header
  components/
    Header.jsx               sticky header, phone menu
    Hero.jsx                 headline, car that drives in and slides behind the text on scroll
    TrustStrip.jsx
    Listings.jsx             brand and budget filters
    CarCard.jsx
    HowItWorks.jsx
    EmiCalculator.jsx
    SellForm.jsx             validates; send to your API at the marked TODO
    Footer.jsx               replace the [PLACEHOLDER] contact details
  styles.css                 all styling, colours defined at the top
```

## API

- `GET /api/cars` returns current stock from D1.
- `POST /api/sell-requests` saves vehicle valuation requests in D1.
