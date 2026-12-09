# Homepage ZIP migration

Source: Hotsite-main.zip (336 files, excluding ZIP directory entries).

The seven homepage sections and Portuguese copy are based on the source package. The migration
keeps the existing Astro routing, four locales, analytics consent, public environment settings,
security headers and deployment workflow. The new English, Spanish and Portuguese (Portugal)
strings are translations of the imported copy. The old content modules remain for legacy
specification tests; the new homepage reads the dedicated typed catalogue.

## Before merging

- Import the 12 original resources to `public/` and `public/assets/`. The asset tests verify
  the exact SHA-256 digests of the source files in both public and dist.
- Confirm the professional credentials and health wording (the source marks the copy needs-review).
- Retain the deployment environment variables; verify the source WhatsApp contact and domain are
  configured in production. Do not hard-code unverified contacts or change the hosting target.
- Run formatting, lint, type check, all tests and the production multilingual SEO check.
- Inspect desktop/mobile layouts and all localized routes before merging.

The hero's real dimensions are 1050 × 1050, not the 1050 × 1312 in the source markup.
The mobile hero image is given more vertical space than the source's 8.5rem crop.
The source archive includes acolhimento.webp although its homepage does not render it.
