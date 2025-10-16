# Content guidelines for GUE Group website

Purpose
- Keep company descriptions short (1-2 lines) and outcome-focused.
- Use consistent naming: 'GUE Group' for the parent, and full legal names for subsidiaries on first mention.

Tone and voice
- Professional, direct, and outcome-oriented.
- Avoid jargon; when technical terms are necessary, add a short benefit sentence.

Where to edit
- Company data (names, short descriptions, logos) lives in `src/data/companies.js`.
- Executive bios live in `src/data/team.js`.
- Page copy lives in `src/pages/*.jsx`.

Assets
- Logos: keep under `public/img/` and prefer SVG for logos and WebP for photos.
- Image sizes: hero/background images under 300KB; thumbnails under 80KB.

Workflow
- For content-only changes, create a PR against `ui-update` and request review from the marketing lead.
- For design changes, include screenshots and device-size notes in the PR description.

SEO
- Keep meta descriptions concise (120-160 chars) and unique per page.
- Add JSON-LD entries for new subsidiaries in `index.html` or per company page for improved discovery.

Accessibility
- Provide meaningful alt text for all images.
- Ensure buttons and links have `aria-label` where the label is not the visible text.

Contact
- For content ownership, DM the Group CEO or the Marketing lead listed in the executive team file.
