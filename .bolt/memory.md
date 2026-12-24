# Project memory

## Product intent & audience

- Personal portfolio website (Vite + React) showcasing work experience and self-developed applications; audience likely recruiters/employers.
- User owns and hosts 2 applications featured as portfolio projects, each with a live demo link:
  - Clinic Management System — https://clinic.msswebcenter.com
  - Rent Room Management System — https://rentroom.msswebcenter.com
- User's LinkedIn: https://www.linkedin.com/in/socheatha-tey-b85891b0 (linked in navbar and hero).
- Banking work at ALLWEB is tied to Cegid Exabanque: https://www.cegid.com/global/products/cegid-exabanque/

## Brand personality & voice

- Not yet established.

## Visual design & UX direction

- Work experience and project entries use structured formatting: bullet lists per entry plus technology tag-style chips for scannability; responsive spacing for mobile and desktop.
- Project cards include external live links opening in a new tab.
- Avoid violet-toned gradient cards in the projects section (removed for consistency).
- Hero section includes the user's actual portrait photo (uploaded): responsive circular profile image with accent ring, subtle glow effect, clean crop, and accessible alt text. Photo placement resolved — hero, not About.
- Navbar is minimal: no personal name/logo label, no "Let's Talk" CTA button; contains a LinkedIn link instead.
- Contact section is a clean personal-info panel — **no contact form**; email and phone rendered as clickable links.

## Decisions, constraints & rationale

- Contact section: form removed per user request; displays personal info directly (build verified):
  - Name: Socheatha Tey
  - DOB: 1996
  - Email: teysocheatha@gmail.com
  - Tel: 0962 195 196
  - Location: Phnom Penh, Cambodia (assistant-added; confirm with user)
- Work experience descriptions converted into structured project lists + technology tags per role (user-requested format).
- Both self-hosted applications added as portfolio projects with structured feature lists plus live links.
- Experience entries:
  - **ANT Training Center**: teaching HTML, CSS, Bootstrap, JavaScript, jQuery, PHP, MySQL, basic Laravel; built student management and student survey systems. Dates still missing.
  - **Newdays Opensource**: January 2018 – June 2019. POS systems; stock/ingredient management; employee, attendance, salary, finance, HR systems; logistics; school management systems. Stack: PHP, MySQL.
  - **Flexible Solution**: January 2019 – December 2019. Real-estate evaluation; road map project; Web APIs; data scraping; internal projects. Stack: TypeScript, React.js, React Native, PHP, Laravel, Node.js, PostgreSQL. Tools: Git, GitHub, Redmine, Slack.
  - **ALLWEB**: January 2020 – Present. Banking project (Cegid Exabanque, linked); new features; maintenance, restructuring, performance optimization. Stack: HTML, CSS, JavaScript, jQuery, jQuery UI, AJAX, PHP (custom MVC), PostgreSQL. Security/quality: OWASP, PHPStan, Snyk, SOLID, PSR. Tooling: Composer, Docker, Pest, SVN, Git, Bitbucket, Azure, Jira, Linux, Compute Engine, VPN, SSH.
- Newdays/Flexible Solution overlap (Jan–Jun 2019) retained as provided; not a blocker.
- Personal photo integrated into hero after user upload; no stock photos for the portrait.

## Open questions & assumptions

- Overall styling details and About section unconfirmed.
- Job titles for all roles not yet specified; ANT Training Center dates still missing.
- Newdays/Flexible Solution overlap possibly concurrent/part-time; confirm if display format matters.
- Tech stacks for the two self-hosted applications not yet specified; confirm if they should be displayed.
- Demo apps may require login for reviewers; consider documenting demo access instructions (never store credentials in memory or code).
- Confirm location ("Phnom Penh, Cambodia") and exact age display (year vs computed age) are desired in the contact panel.