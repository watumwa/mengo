# Board presentation readiness — first pass

Source review against main commit 657d3e14e8b5e78edaa739b02b0210cad4b61577. This is not a browser-rendered audit or final approval.

## Implemented in this change
- Shared editorial navy, ivory, contrast, type scale, spacing, card treatment and mobile safeguards.
- Restore persistent current-page navigation indicator.
- Improve descriptive accessible names for shared editorial links; remove repetitive CTA copy.
- Prevent feature-image overlap with membership application invitation.
- Align Board leadership styling with institutional branding; remove decorative connectors that could imply an unconfirmed reporting relationship; preserve all names, roles and genuine portraits.

## Required before production approval
- Visually check home, Kingdom, leadership, governance, strategy, membership, economy, directory, investment, news, events, contact and detail pages at 360, 768, 1024 and 1440 CSS pixels. Check keyboard navigation, overflow and actual colour contrast.
- Obtain approved portraits for Ritah Namyalo Waggwa, Robert Nsereko and Francis Asisi Kimbowa; verify all names, titles and official hierarchy with the Chamber. Do not invent portraits or biographies.
- Confirm membership categories, eligibility and fees; test submission and status workflow, privacy approval and consent. No collection of payments until approved.
- Confirm official contact channels before adding them; verify real directory, news, events and investment data against the backend; keep truthful availability messages until verified.
- Review source-level placeholder detail routes and remove them from public navigation only after stakeholder approval or replace them with approved copy.
- Run repository CI, review preview and obtain approval before merging. This change does not alter APIs, authentication, database or photo sources.
