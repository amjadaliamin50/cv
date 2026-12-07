# Amjad Ali Amin — Multilingual Portfolio

Static Europass-style professional portfolio for GitHub Pages.

## Deploy
Extract the ZIP into the root of the existing GitHub Pages repository (not into an extra nested folder). Commit the files, keeping `css/` and `js/` intact. `index.html` is the live entry point; `index(1).html` is an identical copy retained to match the supplied filename.

## Features
- Ten locally translated languages: English, Turkish, German, French, Spanish, Italian, Persian/Dari, Urdu, Pashto and Arabic.
- RTL layout, browser-language detection, remembered selection and shareable `?lang=tr` (or other supported code) URLs.
- Responsive Europass layout, animated background, desktop tilt, accessible controls, reduced-motion support and print stylesheet.
- Download PDF opens the browser print dialog; choose **Save as PDF** (A4) to save the selected language.
- No backend, translation API or build process. Bootstrap, icons, Google Fonts and Three.js are external CDN enhancements; the local CSS and JS provide the core site and background fallback.

## Edit
`index.html`: English CV and static metadata. Keep `index(1).html` synchronized if using that copy. `js/translations.js`: all localized strings. `js/main.js`: interactions. `css/style.css`: visual presentation. `profile.webp`: supplied photograph.

## Source and reconstruction notes
The uploaded Turkish CV is the source for education, work experience, certifications, contact information, language levels and self-reported skill scores. The date of birth is not included on this public page. The previous portfolio's social links were retained, but its unsupported job claims, project list and achievements were removed. Verify the public email, phone number, social links and translated professional wording before publishing. The original referenced `css/style.css` and `js/main.js` were not uploaded, so they were recreated from `SPEC.md`; the original visual implementation cannot be guaranteed pixel-identical. The new canonical `index.html` is supplied in addition to the uploaded `index(1).html` name.
