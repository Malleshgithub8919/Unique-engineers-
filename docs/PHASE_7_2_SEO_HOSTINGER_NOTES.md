# Phase 7.2 SEO and Hostinger Notes

## Inspection

- The project directory is not a Git repository, so Git status and a Git diff are unavailable.
- No `.htaccess`, Hostinger deployment instructions, or deployment-provider configuration was found.
- `vite.config.js` has no `base` setting; the build currently assumes deployment at the domain root.
- The hosting provider is stated to be Hostinger, but the hPanel plan, server type, document root, and live site were not available for verification.
- The value `http://www.uniqueengineersrjy.com/` in `src/data/company.js` remains unconfirmed and is not used as a canonical or social URL.

## Files changed

- `index.html`
- `src/App.jsx`
- `src/styles.css`
- `public/robots.txt`
- `public/images/unique-engineers-profile.webp`
- `public/images/equipment-catalogue-01.webp`
- `public/images/equipment-catalogue-02.webp`
- `public/images/equipment-catalogue-03.webp`
- `public/images/equipment-catalogue-04.webp`
- `public/images/company-overview-clients.webp`
- `docs/PHASE_7_2_SEO_HOSTINGER_NOTES.md`

## SEO changes

Route-specific titles, descriptions, robots directives, Open Graph title/description/type, and Twitter summary-card title/description are updated by React when the route changes. Existing tags are updated rather than duplicated. Public routes use `index,follow`; unmatched routes and unknown blog slugs use `noindex,follow`.

| Route | Title | Description | Robots |
|---|---|---|---|
| `/` | Unique Engineers \| Dairy Farm Equipment Supplier | Unique Engineers is a dairy farm equipment supplier in Rajamahendravaram, Andhra Pradesh. Contact the team to discuss your equipment enquiry. | `index,follow` |
| `/about` | About Unique Engineers \| Rajamahendravaram | Learn about Unique Engineers, a dairy farm equipment supplier based in Rajamahendravaram, Andhra Pradesh. | `index,follow` |
| `/products` | Proposed Dairy Equipment Categories \| Unique Engineers | Explore proposed dairy equipment categories from Unique Engineers in Rajamahendravaram. Categories and current availability require confirmation. | `index,follow` |
| `/services` | Proposed Dairy Equipment Services \| Unique Engineers | Explore proposed equipment service areas from Unique Engineers. Contact the team to confirm which services are offered and their scope. | `index,follow` |
| `/gallery` | Dairy Equipment Gallery \| Unique Engineers | View illustrative dairy equipment and farm imagery. Images are not presented as Unique Engineers installations or customer projects. | `index,follow` |
| `/blog` | Dairy Equipment Insights \| Unique Engineers | Browse proposed topics on dairy equipment and milking workflow planning. Drafts are subject to review before publication. | `index,follow` |
| `/blog/dairy-equipment-planning` | Planning Dairy Equipment \| Unique Engineers | Proposed checklist of questions to consider before comparing dairy equipment. This draft is not confirmed company guidance. | `index,follow` |
| `/blog/milking-workflow-planning` | Planning a Milking Workflow \| Unique Engineers | Proposed prompts for mapping a milking workflow before a supplier discussion. This draft is not a confirmed company installation. | `index,follow` |
| `/contact` | Contact Unique Engineers \| Rajamahendravaram | Contact Unique Engineers in Rajamahendravaram, Andhra Pradesh, for dairy farm equipment enquiries by phone or WhatsApp. | `index,follow` |

### Canonical and social URL limits

- The official production domain is **NOT CONFIRMED**. No absolute canonical, `og:url`, `og:image`, `twitter:image`, or production URL was added.
- The owner approved the contact details and other printed brochure content for display as supplied imagery. This does not establish the official HTTPS origin or `www` redirect policy, so the printed website value is still not used as a canonical or social URL.
- The metadata includes social titles and descriptions only. Add URL and image metadata after the owner confirms the domain and an approved image.
- Metadata is client-rendered. `index.html` supplies the homepage fallback metadata; React updates the head after hydration. This does not guarantee that non-JavaScript crawlers or social preview bots will receive route-specific metadata. Consider prerendering or server rendering if reliable previews are required.
- No structured data was added. Do not add unverified hours, email, ratings, reviews, social profiles, services, or an unconfirmed domain to schema.

## Robots and sitemap

- Added `public/robots.txt` with `User-agent: *` and `Allow: /`. It does not block public pages and contains no sitemap URL.
- No sitemap was created because the official domain is unknown.
- After domain confirmation, generate a sitemap using only the verified HTTPS canonical URLs, then add its absolute URL to `robots.txt`.

## Hostinger configuration

- No active `.htaccess` was created or changed. The actual Hostinger server type and existing redirect rules are unknown.
- The following is an **optional example only, not active configuration**. Use it only after confirming Apache/LiteSpeed-compatible `.htaccess`, the deployment root, existing redirects, and any API or special paths in hPanel. Preserve and review existing rules; do not replace a live `.htaccess` blindly.

```apache
# OPTIONAL EXAMPLE ONLY — root-deployed Vite SPA after Hostinger verification.
<IfModule mod_rewrite.c>
  RewriteEngine On

  # Preserve existing files and directories.
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]

  # Keep missing asset-like paths as 404s instead of returning index.html.
  RewriteRule \.(avif|bmp|css|eot|gif|ico|jpe?g|js|mjs|json|map|mp4|pdf|png|svg|ttf|txt|wasm|webm|webmanifest|webp|woff2?|xml)$ - [L,NC]

  # Add confirmed API and provider-specific exclusions before this fallback.
  RewriteRule ^ index.html [L]
</IfModule>
```

This example has not been installed or tested on Hostinger. Confirm redirect ordering, API paths, HTTPS behavior, and whether the domain is deployed at the root or a subdirectory before using it. A subdirectory deployment also needs a matching Vite `base` and router configuration.

## Image and heading adjustments

- Added intrinsic `width` and `height` attributes for the four existing JPEG assets and six new brochure assets using their inspected dimensions. Existing lazy loading remains in place for content images; the hero is a CSS background and is not lazy-loaded.
- Added the six owner-approved brochure/catalogue pages to the Gallery only. The existing three illustrative tiles remain, and the homepage gallery preview still shows those same three tiles.
- Converted the six supplied 768 × 1086 PNG snapshots to WebP at quality 96. Combined image size decreased from 5.44 MB to 1.06 MB; the Gallery preserves the portrait page ratio and opens each page in the existing accessible viewer.
- Product and Services catalogue headings now follow H1 → H2 while keeping their existing card typography and layout.

## Validation results

| Check | Result | Evidence |
|---|---|---|
| `npm ls --depth=0` | PASS | Top-level dependencies resolved. |
| `npm audit` | PASS | 0 vulnerabilities reported. |
| `npm run build` | PASS | Vite 6.4.6; JS 319.11 kB (96.17 kB gzip), CSS 38.78 kB (7.80 kB gzip). |
| Nine required routes and four viewport widths | PASS | 36 production-preview route/viewport checks; one H1 per page and no horizontal overflow. |
| Unique titles and descriptions | PASS | All nine routes had distinct values; each had one description and `index,follow`. |
| Client-side route metadata update | PASS | Navigating Home → Products updated the title, description, robots, Open Graph, and Twitter metadata. |
| Canonical/domain safety | PASS | No canonical or guessed domain in the rendered head; no `og:url` or image URL. |
| Unknown route/blog slug | PASS | Both render not-found content with `noindex,follow`; prototype-like slug also tested. |
| Nested route refresh | PASS | Blog article route remained valid after refresh on local Vite preview. |
| Images and local asset requests | PASS | All tested content images had alt text and dimensions; normal route loads had no broken images or failed requests. |
| Gallery additions | PASS | Gallery contains the three existing illustrative tiles plus six supplied pages; document grid adapts to 1/2/3 columns at 390/768/1024–1440 px. Homepage preview remains at three tiles. |
| Image fallback | PASS | Blocking all nine Gallery image requests showed nine fallback states; normal images loaded after restoring requests. The nine blocked requests logged expected errors. |
| Navigation and interactions | PASS | Mobile menu opened and closed after navigation; product category filter, product dialog, and brochure-page dialog worked. Dialogs closed with Escape and returned focus. |
| Contact links | PASS | Phone, WhatsApp, and Google Maps hrefs matched the configured details. External calls/messages were not initiated. |
| Browser console/runtime | PASS | No console or runtime errors during normal production-preview route checks. Expected errors occurred only while deliberately blocking images. |
| `robots.txt` | PASS | Local production preview returned HTTP 200 with the generic allow-all rule. |
| Hostinger/live deployment behavior | NOT TESTED | No hPanel or live deployment access; `.htaccess` remains inactive. |
| Lighthouse/Core Web Vitals | NOT TESTED | No Lighthouse run was available; no performance score is claimed. |

## PENDING OWNER CONFIRMATION

- Official HTTPS domain.
- Whether the canonical host redirects to `www` or non-`www`.
- Hostinger deployment directory (domain root or subdirectory).
- Hostinger server compatibility and existing redirects/API/special paths.
- Confirmation of any unverified business details before adding them to structured data.
- Approved social preview image and official favicon/brand asset, if desired.

## Remaining production checklist

1. Confirm domain, `www` policy, Hostinger document root, and server capabilities in hPanel.
2. Verify the Hostinger rewrite/fallback behavior on the live site; configure only after reviewing existing rules.
3. Add canonical URLs, `og:url`, approved social image metadata, and a sitemap using the confirmed domain.
4. Decide whether prerendering/server rendering is needed for reliable route-specific crawler and social previews.
5. Re-run direct-route refresh, asset 404/content-type, HTTPS redirect, and browser checks on the live Hostinger site.
6. Run Lighthouse and accessibility/contrast checks before making any production-readiness claim.
