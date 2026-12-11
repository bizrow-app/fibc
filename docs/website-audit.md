# Finacc Business Consulting — Website Recovery Audit

Source: https://finaccbc.com/ | 11 December 2026

## Public page inventory

| Page | Original URL | Recovered sections |
|---|---|---|
| Home | / | Navigation; animated leading-services headline; Who we are / experience and active-user counters; company values and image; four service labels; animated money tree; three testimonials; footer |
| Financial Service | /financial%20service (linked as Financial service.html) | Navigation; background hero / breadcrumb; introduction; About Us; Financial, Taxation, BPO, Advisory tabs; footer |
| Contact Us | /contact | Navigation; hero / breadcrumb; address, phone, email; Send Message form; footer |

Three unique public pages were discovered via the navigation and crawl. The four service tabs are sections of the same page, not separate pages. The sitemap and robots.txt requests both returned 404; additional unlinked pages cannot be ruled out. Alternate HTML URLs resolve to the same content.

## Service-tab details

| Service | Original subsections |
|---|---|
| Financial | Expert Financial Guidance; Financial Analysis; Strategic Decision-Making; Resource Optimization; Risk Management |
| Taxation | Tax Planning; Compliance Services; Tax Resources; Customer Support Outsourcing |
| BPO | Simplified Processes; Cost Efficiency; Data Security and Compliance; Customer Support Outsourcing; Customized Solutions |
| Advisory | Strategic Business Advisory; Risk Assessment; Business Planning for Growth; Market Expansion Strategies; Collaborative Consulting Process |

## Downloaded original images

13 distinct raster image files, 24 inline SVG instances (some repeated), and 2 bespoke fonts. Original files are preserved byte-for-byte.

| File under public/asserts/ | Pixels | Usage |
|---|---:|---|
| 7000961.jpg | 2000 × 2000 | Advisory service tab photograph |
| Server_data_security_lock.jpg | 8107 × 6756 | BPO service tab security image |
| banks.webp | 500 × 369 | Financial service tab bank/logo graphic |
| business.jpg | 4896 × 3264 | Home company/values photograph |
| cowork_new_3.jpg | 7087 × 4724 | Advisory service tab photograph |
| financialservice.png | 322 × 157 | Financial service tab graphic |
| gst.png | 739 × 415 | Taxation service tab GST graphic |
| images/bpo.png | 5000 × 4000 | BPO service tab graphic |
| images/contact1.png | 1920 × 493 | Contact page hero background |
| images/finance-bg.png | 4502 × 2001 | Services page hero background |
| logo.png | 300 × 119 | Header logo and favicon (all pages) |
| logo_footer.png | 300 × 119 | Footer logo (all pages) |
| taxationservice.png | 344 × 235 | Taxation service tab graphic |

## Typography and UI

- Custom fonts: Aileron-Heavy.otf and Sketch_Block.ttf.
- Original Bootstrap 5.3.2, Bootstrap Icons 1.11.3 and Font Awesome 4.6.0 resources.
- Original dark navy #000d27, bright cyan #00abe9 and footer blue #004a91.
- GSAP 3.12.5/ScrollTrigger for the SVG money tree and water drops; Typed.js 2.1.0 for the rotating home headline.

## Rebuild and testing

- React 19.2.3 and Next.js 16.5.1 Pages Router.
- Original HTML converted to JSX; original CSS and assets stored locally.
- Verified production build, all three page routes (HTTP 200), all four service tabs, all page image requests, mobile menu on each page (390 px), required form fields, and no browser errors during these checks.
- Inspected desktop screenshots of all three pages.

## Limitations and decisions

- Public files do not contain private repository history, server code, databases or credentials.
- Original contact form had no configured backend; email-draft fallback implemented. No real enquiry sent during testing.
- Actual social profile URLs were absent, so placeholder links are retained.
- Legacy URL handling, duplicate advisory tab ID and incorrect footer email/phone targets were fixed while retaining the same appearance.
- Source claims and copy are recovered as published, not fact-checked. Exact pixel parity across all devices has not been proven.
- Original site was not modified or redeployed.
