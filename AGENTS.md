# Portfolio maintenance instructions

This repository is a static GitHub Pages portfolio. Keep the existing layout, typography, colors, section order, and interaction behavior unless the user explicitly asks for a design change.

## Content updates

- Add achievements and professional recognition to `data/achievements.json`.
- Add and update project descriptions and case studies in `data/projects.json`.
- Update roles, responsibilities, and professional experience in `data/experience.json`.
- Update technologies and proficiency descriptions in `data/skills.json`.
- Update education, certifications, and supporting documents in `data/certifications.json`.
- Keep new prose professional and in English. Preserve existing Russian content unless the user asks for translation or a language change; do not silently remove or translate it.
- Preserve all existing content. Never remove or materially rewrite existing content without explicit permission.
- Never invent facts, qualifications, achievements, dates, results, or performance metrics. Use only information supplied by the user or already present in the portfolio.
- Keep external document links and profile links accurate. Do not add private files such as the source resume PDF to the public site without explicit instruction.

## Implementation and validation

- Keep the site static. Do not add a backend, database, or build tool unless explicitly requested.
- Validate every edited JSON file with a JSON parser and validate JavaScript syntax before committing.
- Check that section rendering still matches the existing design and that keyboard-accessible navigation and external links work.
- Check desktop and mobile layouts after content or styling changes.
- Verify project-relative paths, including data fetches, CSS, JavaScript, and the favicon, under `/my-portfolio/`.
- Check browser console output for failed assets, JSON, and JavaScript errors.
- Report every modified, added, and removed file, along with validation performed and any deployment status.
- Do not publish secrets or personal documents that are not part of the existing public-facing portfolio.
