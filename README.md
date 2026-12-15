# Ramberg website prototype (Kilowott)

A clickable, multi-page prototype of a new ramberg.no, made as a presales pitch. It is plain HTML, CSS and JavaScript with no build step: open `index.html` in a browser.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: audience routes, services, network line with delivery checker, process, proof, tender pack, FAQ |
| `speditorer.html` | Forwarders and foreign carriers (the flagship page) |
| `vareeiere.html` | Shippers: part-load, full loads, cross-docking, containers |
| `nettbutikk.html` | E-commerce and 3PL: fit check, integrations, portal demo, returns |
| `bli-kunde.html` | Qualifying "become a customer" form |
| `leveringstid.html` | Delivery-time checker |
| `sporing.html` | Tracking, with a sales prompt for receivers |
| `driftsmeldinger.html` | Service notices with email alerts by region |
| `partner.html` | Haulage partner sign-up, jobs and apprenticeships |

## Features included

1. Qualifying "become a customer" form (6 steps, routes the lead to the right team, shows a CRM-ready payload in the browser console)
2. Separate routes for shippers, forwarders and online stores, with a dedicated forwarder page (neutrality, terminals, customs warehouse, system connection, 4-step partner sign-up and form)
3. Delivery-time checker (postcode to postcode, working days, rail option, animated network line)
4. 3PL fit check for online stores (orders, SKUs, pallets, special goods)
5. Integrations section (Shopify, WooCommerce, Mystore, nShift, Visma, Finago, Noventus) with onboarding steps
6. Clickable customer portal demo (shipments, pickup booking, stock, invoices)
7. Proof section (95% on plan, 75,000 bins, 25,000 pallet places, ISO 9001, Miljøfyrtårn, Miljøprisen 2025)
8. Sustainability and tender pack download (no CO₂ calculator, see below)
9. Tracking page with a "send with Ramberg" prompt
10. Haulage partner recruitment and careers page
11. NO/EN language toggle in the header, on every page
12. Service notices page with filters and regional email alerts

## Left out on purpose

- **Per-shipment CO₂ calculator:** needs Ramberg's own emission factors to be credible. Replaced by the tender pack for now.
- **Case studies and testimonials:** not invented. Add 2 to 3 real ones from Ramberg before launch.
- **Online booking or instant freight prices:** Ramberg only works on contract, so the site qualifies leads instead.

## Prototype notes

- Photos load directly from ramberg.no, so they need an internet connection.
- Delivery times, tracking events, portal figures, fit-check thresholds and service notices are sample data and are labelled as such on the page.
- Design system follows the Galvoria logistics template (rounded photo hero, pill navigation, diamond eyebrows, dark service columns, dotted map, stepped process, plan cards, proof wall, news cards, giant wordmark footer), recoloured in Ramberg red.
- Typefaces: Stack Sans Text for headings and Sarabun for body text, as in the reference (both SIL Open Font License), self-hosted in `assets/fonts`.
- Signature motion: a scroll-driven diagonal wipe from light to dark with a top-down Ramberg truck, standing in for the template's aeroplane.
- Brand red `#A90533` is taken from the current ramberg.no.
- Motion respects `prefers-reduced-motion`.
