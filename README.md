# Finacc Business Consulting — reconstructed Next.js website

Reconstructed from the public website https://finaccbc.com/ on 11 December 2026.
This is a new Next.js project based on the recovered public HTML, styling,
imagery, SVGs and client-side animation behavior, not a recovery of any lost
private source repository.

## Run locally
Requirements: Node.js 20.9+ and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000 in your browser.

For a production build:

```bash
npm run build
npm start
```

## Pages
- `/` — Home
- `/financial%20service` — original service URL, internally rewrites to `/services`.
- `/services` — clean alias for the same services page, not an additional page.
- `/contact` — Contact Us.

The legacy `/Financial%20service.html`, `/contact.html`, and `/index.html`
addresses redirect to their matching pages.

## Source structure
- `pages/`: Next.js Pages Router entries.
- `components/Home.jsx`, `Services.jsx`, `Contact.jsx`: recovered page markup converted to JSX.
- `components/Header.jsx`, `Footer.jsx`: shared navigational and footer layouts.
- `components/PageHead.jsx`: per-page stylesheets in the original cascade order.
- `components/siteBehavior.js`: local JS loaders, animations, scroll navigation and contact submission fallback.
- `public/asserts/`: the original website's image assets and bespoke fonts; the original directory spelling is retained.
- `public/vendor/`: local copies of the public third-party CSS/JS and icon fonts.
- `public/*.css`: recovered original stylesheets and extracted page-specific inline CSS.
- `original-public-source/`: archived public HTML, CSS and site JavaScript as recovered; the HTML references assets in public, and is not used to serve Next.js.
- `docs/`: audit and verification logs.
- `asset-manifest.json`: remote-to-local asset download records.

## Important implementation notes
- The original contact form had an empty action and no submit handler or field names. The restored form validates name, email and message, then opens the visitor's configured email client with an email draft. It does not send messages from a server. Configure a secure email API or CRM backend for automatic enquiry delivery.
- Footer phone and mailto targets were corrected to use the original visible contact details. Social icons still have placeholder `#` URLs because no actual profile URLs were published in the retrieved HTML.
- The duplicate Advisory tab ID was corrected. The original layout and wording (including existing spelling/grammar) were retained.
- The original money-tree SVG is inline in Home.jsx to support animations.
- Publicly visible claim text is retained as-is from the original website, not independently verified.
- No original server code, credentials, database, hosting settings, or unlinked pages could be recovered from public HTML.
- No changes were deployed to the original website.
- Verify your rights to redistribute third-party photos, fonts, logos and libraries before redeploying.

## Verification
A production build completed successfully. Local Chromium tests confirmed all
three content pages return HTTP 200, all four service tabs activate, all page
images load, all three mobile menus open at 390px and the contact fields are
required. Browser test reported no console errors or failed HTTP responses.
No real enquiry was submitted. Visual layouts were inspected using desktop render screenshots;
matching public HTML/CSS/assets provides high fidelity, but exact cross-device pixel parity is not guaranteed.
