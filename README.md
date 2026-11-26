# Crazy Cars
https://crazy-cars.harshshinx777.workers.dev
A used-car dealership website built with React and Vite.

## Run it

```bash
npm install
npm run dev      # opens at http://localhost:5173
npm run build    # production build in dist/
```

Needs Node.js 18 or newer.

## Where things are

```
src/
  App.jsx                    page layout
  data/cars.js               car stock and filter options (edit this)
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

## Next steps

- Move the car list into a MySQL table and serve it from a Flask endpoint (`GET /api/cars`).
- Save sell-form submissions with `POST /api/sell-requests`.
- Add a car detail page with React Router.
