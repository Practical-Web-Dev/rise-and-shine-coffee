# Rise and Shine Coffee Landing Page

A responsive, single-page HTML/CSS/JavaScript landing page for a fictional premium Guatemalan coffee product.

## Project Structure

```text
rise-and-shine-coffee/
├── index.html
├── style.css
├── app.js
├── README.md
└── img/
    ├── double-caffeine.svg
    ├── favicon.png
    ├── gallery-morning-cup.jpg
    ├── gallery-roasted-beans.jpg
    ├── gallery-signature-bag.jpg
    ├── hero-coffee.jpg
    ├── highland-origin.svg
    ├── newsletter-background.jpg
    ├── product-bag-detail.jpg
    ├── product-essentials.jpg
    ├── quality-check.svg
    ├── rise-and-shine-logo-white.png
    └── rise-and-shine-logo.png
```

## Open the Project

Open `index.html` directly in a browser, or run a basic local server from the project folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Replace Before Publishing

1. Replace every `https://www.amazon.com/dp/REPLACE_WITH_ASIN` URL with the real Amazon listing.
2. Connect the newsletter form to an email provider and add a privacy policy.
3. Verify the exact Guatemalan origin, producer, importer, roast, grind, package weight, and brew instructions.
4. Verify the caffeine amount with lab testing and define the comparison serving used for the “double caffeine” claim.
5. Document the third-party testing organization, process, standards, and scope.
6. Replace all sample testimonials with real, permissioned reviews.
7. Confirm all packaging text and generated product imagery match the manufactured product.
8. Add final legal pages, analytics, consent tools, and fulfillment details as required.

## Notes

The page deliberately labels claims and proof that require verification. It includes accessible mobile navigation, keyboard-friendly FAQ controls, visible focus states, lead form validation, responsive layouts, semantic HTML, and no JavaScript framework.

## Version 2 tablet gallery update

The 1024px tablet breakpoint now uses a cleaner gallery sequence:

- The gallery heading and CTA stack vertically.
- The first branded product image spans the full gallery width.
- The two supporting images sit evenly side by side.
- The final product presentation spans the full width.
- Aspect ratios replace rigid tablet row heights, preventing empty grid space and awkward image stacking.
- Mobile gallery cards reset to a single-column layout.
