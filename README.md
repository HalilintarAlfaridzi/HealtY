# HealtY

HealtY is a frontend-only React website for a healthy catering business. The site is built around monthly package sales and WhatsApp-based ordering, with no backend, no cart, no checkout, and no on-site payment flow.

## Stack

- React 19
- Vite 7
- React Router 7
- Tailwind CSS v4
- Lucide React

## Current Product Scope

- Monthly plans only
- Two package tiers: `Basic Package` and `Premium Package`
- WhatsApp-only order flow
- Static local content stored in `src/data`
- Public menu removed
- Dedicated testimonials page removed

The catering company determines the food based on the selected plan and schedule. The website does not expose a public menu list.

## Pages

- `/` Home
- `/about` About
- `/packages` Packages
- `/pricing` Pricing
- `/service-areas` Service Areas
- `/contact` Contact / Order

Routing uses `HashRouter`, and Vite is configured with `base: "/HealtY/"` for deployment under that path.

## Project Structure

```txt
src/
  components/
    cards/
    common/
    forms/
    layout/
    sections/
  data/
  helpers/
  pages/
  routes/
  App.jsx
  main.jsx
  index.css
```

## Development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Deploy the built site:

```bash
npm run deploy
```

## Data-Driven Content

The main business content is managed through:

- `src/data/packagesData.js`
- `src/data/pricingData.js`
- `src/data/serviceAreasData.js`
- `src/data/testimonialsData.js`
- `src/data/faqData.js`
- `src/data/siteData.js`

If you change package structure, pricing model, service area coverage, or WhatsApp messaging, update those files first.

## Important Constraints

- No backend API
- No authentication
- No database
- No cart
- No checkout
- No online payment
- No delivery tracking
- No admin dashboard
- No event booking

All order-related actions should continue to route users to WhatsApp.

## Notes

- The hero food image is currently loaded from an external Unsplash URL in `src/data/siteData.js`.
- The site uses static routes with `HashRouter`, which helps when deploying to GitHub Pages or other static hosting under `/HealtY/`.
