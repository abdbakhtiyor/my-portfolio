# Portfolio maintenance instructions

This repository is a static GitHub Pages portfolio. Keep the existing layout, typography, colors, section order, and interaction behavior unless the user explicitly asks for a design change.

## Content updates

All page content, styles and scripts live in `index.html`. It is the only file to edit for content. There are no JSON data files.

- Professional summary: `<section id="about">`.
- Roles, responsibilities, and professional experience: `<section id="experience">`.
- Project descriptions and case studies: `<section id="projects">`.
- Technologies, skill levels, and spoken languages: `<section id="skills">`.
- Achievements and professional recognition: `<section id="recognition">`.
- Education and courses: `<section id="education">`.
- Certificates and supporting documents: `<section id="documents">`.
- Contact details: `<section id="contact">`.
- Name, headline, introduction, and key figures: `<header id="top">`.
- Page title and description: the `META` object in the script at the end of the file, plus the `<title>` and `<meta>` tags in the `<head>` (English).
- Downloadable CV: `Abdurashidov_Bakhtiyor_CV.pdf`. Replace it only when the user supplies a new version.

## Languages

- The page is published in English, Russian, and Uzbek. Write every visible text three times, in elements marked `data-l="en"`, `data-l="ru"`, and `data-l="uz"`, in that order.
- Text that is the same in every language, such as product names, needs no `data-l` attribute.
- When a text changes in one language, update the other two in the same change, and tell the user which translations to review.
- Keep prose professional in all three languages.

## Content rules

- Preserve all existing content. Never remove or materially rewrite existing content without explicit permission.
- Never invent facts, qualifications, achievements, dates, results, or performance metrics. Use only information supplied by the user or already present in the portfolio.
- Keep external document links and profile links accurate. The CV PDF is public. Do not add any other personal file to the public site without explicit instruction.

## Implementation and validation

- The deploy workflow publishes only the files it names. Add any new public file to the copy step in `.github/workflows/deploy.yml`.
- Keep the site static. Do not add a backend, database, or build tool unless explicitly requested.
- Validate JavaScript syntax before committing when the script changes.
- Switch the page to English, Russian, and Uzbek and check that every edited text appears in each language.
- Check that section rendering still matches the existing design and that keyboard-accessible navigation and external links work.
- Check desktop and mobile layouts after content or styling changes.
- Verify project-relative paths, including the favicon and the CV PDF, under `/my-portfolio/`.
- Check browser console output for failed assets and JavaScript errors.
- Report every modified, added, and removed file, along with validation performed and any deployment status.
- Do not publish secrets or personal documents that are not part of the existing public-facing portfolio.
