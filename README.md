# SBA Website 2.0

## Current Project Structure

```text
SBA-Website-2.0/
|-- frontend/
|   |-- src/
|   |-- public/
|   |-- scripts/
|   |-- package.json
|   |-- package-lock.json
|   |-- index.html
|   |-- vite.config.js
|   |-- eslint.config.mjs
|   |-- tsconfig.json
|-- backend/
|   |-- config/
|   |-- middleware/
|   |-- routes/
|   |-- services/
|   |-- scripts/
|   |-- tests/
|   |-- server.js
|   |-- package.json
|   |-- package-lock.json
|   |-- eslint.config.mjs
|   |-- .env.example
|-- README.md
|-- testing.md
|-- .gitignore
```

## Technology Stack

- Frontend: React, Vite, Tailwind CSS, React Router,
  Framer Motion, Swiper and Lucide React.
- Backend: Node.js, Express and SQLite3.
- Testing: Vitest, React Testing Library and Node.js.
- Code quality: ESLint.

## Installation

From the repository root:

```bash
npm --prefix frontend ci
npm --prefix backend ci
```

Create backend/.env using backend/.env.example.
Configure a unique SESSION_SECRET and the required
environment settings before starting the backend.

## Running the Application

Backend terminal:

```bash
cd backend
npm start
```

Frontend terminal:

```bash
cd frontend
npm run dev
```

- Website: http://localhost:5173
- Admin Portal: http://localhost:5173/admin
- Backend: http://127.0.0.1:5000

Administrator credentials must be configured locally
using the authorized administrator creation script.

## Database Architecture

Two separate SQLite3 databases are used:

| Database | Purpose |
|---|---|
| backend/data/sba.db | Contact enquiries, applications, administrators and sessions |
| backend/data/sba_jobs.db | Job vacancies and source synchronization snapshots |

Contact enquiries and job applications expire after
90 days. Scheduled cleanup removes expired records
while administrative queries exclude expired records.

Job vacancies do not follow the 90-day expiry policy.

Both databases are excluded from Git.

## Admin Portal

- Protected administrator authentication.
- Contact enquiry management.
- Job application management.
- Manual record deletion with confirmation.
- Administrator credential management.
- HR Posts and vacancy management.
- Session protection and CSRF validation.

## HR Posts Management

Administrators can create, edit, close and reopen
vacancies and manage available openings.

Existing applications are preserved when a vacancy
is closed.

Public Careers listings, Job Detail pages and website
search retrieve current vacancies from the backend.

Job applications are validated against the current
vacancy database before storage.

## Careers Source Synchronization

Source file:

frontend/src/data/careers/jobs.js

Source synchronization runs during backend startup
and automatically after source changes in development.

Unchanged source fields preserve HR modifications.
Conflicting changes are rejected rather than silently
overwriting vacancy information.

HR changes are stored in SQLite3 and do not rewrite
the JavaScript source file.

Production source changes synchronize on backend
startup. Development file watching is disabled
in production.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/contact | Submit contact enquiry |
| POST | /api/jobs/apply | Submit job application |
| GET | /api/jobs | List active vacancies |
| GET | /api/jobs/:slug | Retrieve active vacancy |
| GET | /api/admin/jobs | Protected vacancy listing |
| POST | /api/admin/jobs | Create vacancy |
| PATCH | /api/admin/jobs/:id | Update vacancy |
| DELETE | /api/admin/contacts/:id | Delete contact record |
| DELETE | /api/admin/applications/:id | Delete application |

Administrative operations require authentication.
Administrative mutations require CSRF validation.

## Current Testing Commands

Run from the repository root:

```bash
npm --prefix frontend run lint
npm --prefix backend run lint
npm --prefix frontend run test -- --run
npm --prefix frontend run build
npm --prefix backend run test
npm --prefix backend run test:jobs
```

Backend linting currently uses the ESLint installation
in frontend/node_modules. Install both packages
before running the lint commands.

Backend API tests require a running local backend
and authorized administrator credentials.

## Manual Job Synchronization

```bash
npm --prefix backend run jobs:sync
```

## Sitemap Generation

With the backend running:

```bash
npm --prefix frontend run sitemap -- https://www.sbainfo.in
```

The sitemap includes active vacancies when regenerated.

## Latest Local Verification

- Frontend regression: 24/24 tests passed.
- Source synchronization: 15/15 checks passed.
- HR Posts API: 25/25 checks passed.
- Application validation: 18/18 checks passed.
- Concurrent vacancy operations: 12/12 checks passed.
- Backend ESLint: No reported errors.
- Production build: Successful in 3.58 seconds.
- Sitemap: 30 URLs generated.
- Admin Portal and HR Posts: Verified after restructuring.
- Automatic source synchronization: Verified.
- Original five job roles and eight openings restored.

HR backend suites were tested individually.
The combined test:jobs command is configured.

## Git Security

The following are excluded from version control:

- node_modules directories
- Generated dist directories
- Private environment files
- SQLite3 databases
- Logs and temporary backups

## Production Requirements

Production deployment requires HTTPS, reverse proxy
configuration, persistent database storage, secure
sessions, backups, monitoring and production testing.

The frontend Careers source file must be available
to the backend synchronization service.

Automatic production sitemap regeneration remains
to be configured.

Resume delivery is handled separately through email.
Talent Pool backend integration remains separate.

Local verification does not constitute production
readiness certification.

---

# Historical Project Documentation

The following documentation is retained for reference.
Older folder paths and commands are superseded by
the current instructions above.


# SBA Info Solutions — Website 2.0

> **Engineering the modern, secure, and intelligent enterprise.**

A modern, responsive enterprise website for **SBA Info Solutions**, built with React 19, Vite 8, and Tailwind CSS v4. The website features an animated video hero, interactive visualizations, enterprise solutions, industry-specific pages, insights, case studies, career opportunities, and contact interfaces — all following SBA's **red / white / black** brand identity.

---

## ✦ Live Preview

```
npm run dev   →   http://localhost:5173
```

---

## ✦ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Backend Runtime | Node.js |
| Backend Framework | Express 5 |
| Database | SQLite3 |
| Authentication | Express Session and SQLite Session Store |
| Password Security | Salted scrypt Password Hashing |
| API Security | Helmet, CORS, Rate Limiting and CSRF Protection |
| Code Quality | ESLint |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 (CSS-first config) |
| Animations | Framer Motion 13 |
| Icons | Lucide React |
| Carousel | Swiper 14 |
| Routing | React Router DOM 7 |
| Animated Statistics | Custom React Components |
| Testing | Vitest · React Testing Library · jsdom |

---

## ✦ Project Structure

```
SBA Website 2.0/
├── public/                              # Static images, videos and badges
│   ├── images/
│   │   └── sba-logo.png                 # Default social sharing image
│   ├── robots.txt                       # Crawler configuration
│   └── sitemap.xml                      # Production XML sitemap
├── scripts/
│   └── generate-sitemap.js              # XML sitemap generation script
├── src/
│   ├── assets/
│   │   ├── capabilities/                # Capability images and optimized assets
│   │   ├── images/
│   │   │   ├── careers/                 # Careers and workplace images
│   │   │   ├── insights/                # Insights and case study images
│   │   │   └── solutions/               # Solution hero images
│   │   ├── sba-logo.png
│   │   └── sba-logo.webp
│   │
│   ├── components/
│   │   ├── about/
│   │   │   ├── AboutHero.jsx            # About page hero
│   │   │   ├── AboutWhoWeAre.jsx        # Company introduction
│   │   │   ├── AboutPromise.jsx         # SBA's enterprise promise
│   │   │   ├── AboutCapabilities.jsx    # Enterprise capabilities
│   │   │   ├── AboutValues.jsx          # Organizational values
│   │   │   ├── AboutLeadership.jsx      # Interactive leadership profiles
│   │   │   └── ArchitectureVisuals.jsx  # Engineering model visualizations
│   │   │
│   │   ├── careers/
│   │   │   ├── JobApplicationForm.jsx   # Job application interface
│   │   │   └── LifeAtSbaCarousel.jsx    # Workplace image carousel
│   │   │
│   │   ├── contact/
│   │   │   ├── ContactHero.jsx          # Contact page hero
│   │   │   ├── ContactEnquiryForm.jsx   # Enquiry form interface
│   │   │   └── ContactMotionPanel.jsx   # Animated contact process
│   │   │
│   │   ├── home/
│   │   │   ├── VideoHero.jsx            # Animated video hero
│   │   │   ├── AnimatedBackground.jsx   # CSS animated backgrounds
│   │   │   ├── CapabilitiesShowcase.jsx # Enterprise capabilities showcase
│   │   │   ├── CapabilityCarousel.jsx  # Interactive capabilities carousel
│   │   │   ├── CapabilityDiagram.jsx   # SVG capability visualization
│   │   │   ├── TrustMetrics.jsx         # Animated enterprise statistics
│   │   │   ├── PartnerLogos.jsx         # Ecosystem partner logos
│   │   │   ├── InsightsCarousel.jsx    # Insights carousel
│   │   │   ├── CareersBanner.jsx       # Careers call-to-action
│   │   │   └── ContactSection.jsx      # Contact form and information
│   │   │
│   │   ├── industry/
│   │   │   ├── IndustryHero.jsx             # Industry page hero
│   │   │   ├── IndustryHeroVisual.jsx       # Industry visualizations
│   │   │   ├── IndustryChallengeSection.jsx # Industry challenges
│   │   │   ├── IndustrySolutionAreas.jsx    # Industry-specific solutions
│   │   │   ├── IndustryOperationsPillars.jsx # Operational pillars
│   │   │   ├── IndustryUseCaseGrid.jsx      # Enterprise use cases
│   │   │   ├── IndustryWhySBA.jsx           # SBA's industry expertise
│   │   │   └── IndustryPageNavigation.jsx  # Related industry navigation
│   │   │
│   │   ├── insights/
│   │   │   ├── InsightCard.jsx          # Interactive insight cards
│   │   │   ├── CaseStudyCard.jsx        # Case study cards
│   │   │   └── FilterChip.jsx           # Content filtering controls
│   │   │
│   │   ├── layout/
│   │   │   ├── Header.jsx               # Responsive navigation header
│   │   │   └── Footer.jsx               # Footer and navigation links
│   │   │
│   │   ├── shared/
│   │   │   ├── AbstractArchGraphic.jsx  # Architecture graphics
│   │   │   ├── BrandMotto.jsx           # SBA brand statement
│   │   │   ├── ProofStats.jsx           # Enterprise statistics
│   │   │   └── SolutionsOrbitPanel.jsx  # Interactive solution visualization
│   │   │
│   │   ├── solutions/
│   │   │   ├── SolutionHero.jsx              # Solution page hero
│   │   │   ├── SolutionOverview.jsx          # Solution overview
│   │   │   ├── SolutionPillars.jsx           # Solution pillars
│   │   │   ├── SolutionEngineeringBlueprint.jsx # Engineering visualization
│   │   │   ├── SolutionJourney.jsx           # Solution journey
│   │   │   ├── SolutionProof.jsx             # Proven expertise
│   │   │   └── SolutionArchitectCta.jsx      # Solution call-to-action
│   │   │
│   │   └── ErrorBoundary.jsx            # React error handling
│   │
│   ├── data/
│   │   ├── aboutContent.js              # About page content
│   │   ├── capabilities.js              # Enterprise capability data
│   │   ├── capabilityDetails.js         # Detailed capability content
│   │   ├── industriesContent.js         # Industry-specific content
│   │   ├── contactContent.js            # Contact page content
│   │   ├── careers/                     # Job and workplace data
│   │   ├── insights/                    # Insights and case study content
│   │   └── solutions/                   # Solution-specific content
│   │
│   ├── hooks/
│   │   └── usePageMeta.js               # SEO metadata and JSON-LD structured data
│   │
│   ├── pages/
│   │   ├── HomeV2.jsx                   # Homepage composition
│   │   ├── AboutPage.jsx                # About SBA
│   │   ├── SolutionsOverviewPage.jsx    # Solutions overview
│   │   ├── SolutionDetailPage.jsx       # Individual solution pages
│   │   ├── IndustriesOverviewPage.jsx   # Industries overview
│   │   ├── IndustryPage.jsx             # Individual industry pages
│   │   ├── CareersPage.jsx              # Career opportunities
│   │   ├── JobDetailPage.jsx            # Individual job descriptions
│   │   ├── InsightsPage.jsx             # Insights listing
│   │   ├── InsightDetailPage.jsx        # Individual content details
│   │   ├── CaseStudiesPage.jsx          # Case studies listing
│   │   ├── ContactPage.jsx              # Contact page
│   │   ├── SearchPage.jsx               # Website search
│   │   └── NotFoundPage.jsx             # Invalid route handling
│   │
│   ├── services/
│   │   └── submitJobApplication.js     # Job application service
│   │
│   ├── styles/
│   │   └── brand-tokens.css             # Brand design tokens
│   │
│   ├── test/                            # Automated test files
│   │   └── setup.js                     # Test environment setup
│   │
│   ├── utils/
│   │   ├── scrollToContactForm.js       # Contact form scroll navigation
│   │   └── siteSearch.js                # Website search utilities
│   │
│   ├── App.jsx                          # Router configuration
│   ├── index.css                        # Global styles and animations
│   └── main.jsx                         # React entry point
│
├── .gitignore
├── index.html
├── vite.config.js
├── tsconfig.json
├── package.json
├── package-lock.json
├── README.md
└── testing.md
```

The structure above highlights the primary application files and directories.

---

## ✦ Brand Tokens

The website follows SBA's primary **red / white / black** brand palette, maintained through shared CSS design tokens.

```css
--color-primary-red:  #E7000B;
--color-white:        #FFFFFF;
--color-black:        #000000;
--font-heading:       Arial, Helvetica, sans-serif;
--font-body:          Arial, Helvetica, sans-serif;
```

---

## ✦ Key Features

### Animated Video Hero

- Full-width animated video background on the homepage.
- Smooth zoom and visual transition effects.
- Fallback poster image for smaller screens.
- Responsive hero content and call-to-action buttons.

### Interactive Visualizations

- Built using React, Framer Motion, SVG, and CSS.
- Interactive enterprise architecture and network graphics.
- Animated solution and industry visualizations.
- SVG-based diagrams and motion graphics.
- Reduced-motion support in applicable components.

### Section Animated Backgrounds

- CSS-based animated backgrounds across applicable sections.
- Red-accent visual patterns and ambient graphics.
- Consistent visual styling across enterprise pages.

### Scroll-Triggered Animations

- Framer Motion animations for cards, content, and statistics.
- Staggered entrance animations.
- Animated numerical statistics using custom React components.
- Scroll progress indicators and smooth section transitions.

### Enterprise Solutions

Six dedicated solution areas:

- Modernize the Core.
- Protect and Recover.
- Make Data Actionable.
- Build and Connect.
- Operate with Assurance.
- Accelerate Business AI.

Each solution page presents an overview, solution pillars, proven capabilities, enterprise expertise, and relevant calls-to-action.

### Industry-Specific Pages

Dedicated pages for four industry segments:

- Banking, Financial Services and Insurance (BFSI).
- Manufacturing.
- Information Technology and IT Enabled Services (IT/ITES).
- Diversified Enterprises.

Each industry page includes industry challenges, solution areas, operational pillars, enterprise use cases, and related capabilities.

### About SBA

- Company overview and enterprise expertise.
- Connected engineering model.
- Organizational values and capabilities.
- Interactive leadership profiles.
- Ecosystem information.

### Careers

- Career opportunities and individual job descriptions.
- Job application interface with SQLite3 database integration and separate resume submission by email.
- Life at SBA image carousel.
- Talent pool and career-related calls-to-action.

### Insights and Case Studies

- Enterprise technology insights and case studies.
- Interactive content cards.
- Content filtering controls.
- Individual content detail pages.
- Navigation between related content.

### Contact and Search

- Contact enquiry interface with frontend and backend validation and SQLite3 database storage.
- Animated contact process visualization.
- Website search functionality.
- Search result navigation.

Contact and footer enquiries and individual job applications are integrated with the SQLite3 backend and verified locally. Production deployment and live verification remain pending.

### Fully Responsive

- Responsive layouts for desktop, mobile, and tablet viewports.
- Sticky navigation header with mobile hamburger menu.
- Responsive grids, cards, typography, and images.
- Adaptive carousels and horizontal scrolling.
- Consistent spacing and alignment across screen sizes.
- Red hover and active states for interactive elements.
- Mobile and tablet touch interaction feedback.

---

## ✦ Website Navigation

| Page | Route |
|---|---|
| Home | `/` |
| About SBA | `/about` |
| Solutions | `/solutions` |
| Modernize the Core | `/solutions/modernize-the-core` |
| Protect and Recover | `/solutions/protect-and-recover` |
| Make Data Actionable | `/solutions/make-data-actionable` |
| Build and Connect | `/solutions/build-and-connect` |
| Operate with Assurance | `/solutions/operate-with-assurance` |
| Accelerate Business AI | `/solutions/accelerate-business-ai` |
| Industries | `/industries` |
| BFSI | `/industries/bfsi` |
| Manufacturing | `/industries/manufacturing` |
| IT/ITES | `/industries/it-ites` |
| Diversified Enterprises | `/industries/diversified-enterprises` |
| Careers | `/careers` |
| Insights | `/insights` |
| Case Studies | `/case-studies` |
| Contact | `/contact` |
| Search | `/search` |
| Administrator Portal | `/admin` |

Individual job, insight, and case study detail pages are also supported.

---

## ✦ Performance Optimization

- Optimized image assets using WebP format.
- Reduced solution and industry hero image sizes.
- Optimized careers and insights images.
- Provided fallback imagery for the homepage video.
- Retained existing layouts and animations.
- Evaluated website performance using Google Lighthouse.

| Asset Category | Approximate Size Reduction |
|---|---:|
| Solution Hero Images | 91% |
| Industry Hero Images | 91% |
| Careers Images | 94% |
| Insights Hero Images | 92% |

### Recorded Lighthouse Performance

| Device | Performance Score Range |
|---|---|
| Desktop | 95–99 |
| Mobile | 72–84 |

Mobile loading performance remains an area for further optimization.

---

## ✦ SEO, AEO and GEO Optimization

The website includes Search Engine Optimization (SEO), Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) improvements to support search visibility, content discovery, and machine-readable website information.

### Search Engine Optimization (SEO)

- Page-specific titles and meta descriptions.
- Dynamic canonical URL configuration.
- Open Graph and Twitter Card metadata.
- Default social sharing image.
- Robots meta directives for search and invalid pages.
- Semantic heading structure.
- XML sitemap containing 30 URLs.
- robots.txt configuration with the official sitemap reference.

### Answer Engine Optimization (AEO)

- Semantic content structure.
- Organization and WebSite structured data.
- Service structured data for solution detail pages.
- Article structured data for insight detail pages.
- BreadcrumbList structured data.
- Consistent structured data entity relationships.

### Generative Engine Optimization (GEO)

- Consistent organization identity and identifiers.
- Organization logo, postal address, and official LinkedIn reference.
- Website publisher and service provider relationships.
- Article author and publisher information.
- Website and article language declarations.
- Crawler configuration reviewed in accordance with company guidance.

### Production Domain

**Official Domain:** https://www.sbainfo.in/

**Sitemap:** https://www.sbainfo.in/sitemap.xml

**Robots Configuration:** https://www.sbainfo.in/robots.txt

### Sitemap Generation

```bash
npm run sitemap -- https://www.sbainfo.in
```

The sitemap is generated in `public/sitemap.xml` and included in the production build.

### Optimization Testing Results

| Testing Category | Result |
|---|---|
| Initial Lighthouse SEO Testing | 20/20 Passed |
| Final Lighthouse SEO Regression Testing | 10/10 Passed |
| Lighthouse SEO Scores | 100/100 on all tested page-device combinations |
| Structured Data Types Validated | 5/5 |
| External Structured Data Validation | 3/3 representative pages passed |
| Structured Data Errors | 0 |
| Structured Data Warnings | 0 |
| Production Domain and Sitemap Verification | 10/10 Passed |
| Automated Regression Tests | 23/23 Passed |
| Production Build | Successful |

The local SEO, AEO and GEO implementation has been completed and validated. Live metadata verification, crawler accessibility, sitemap submission, search engine indexing, and AI search visibility verification remain subject to production deployment.

---


## ✦ Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ on a supported release line.
- npm.
- Git.

### Installation

```bash
# Clone the repository
git clone https://github.com/harir2002/SBA-Website-2.0.git
cd SBA-Website-2.0

# Install dependencies
npm install --legacy-peer-deps

# Start the development server
npm run dev
```

The legacy peer dependency option is used to accommodate the project's existing dependency compatibility requirements.

### Build for Production

```bash
npm run build
npm run preview
```

The production build is generated in the `dist/` directory.

Default production preview URL:

```
http://localhost:4173
```

---

## ✦ Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server at localhost:5173 |
| `npm run build` | Generate production build in `/dist` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Validate frontend and backend source code |
| `npm run test` | Start automated test runner |
| `npm run test -- --run` | Execute automated tests once |
| `npm run sitemap -- https://www.sbainfo.in` | Generate the production XML sitemap |

Vite automatically selects another available port if the default port is occupied.

---

## ✦ Testing

The following frontend testing results represent the historical frontend baseline. Refer to the latest backend integration and regression testing section for current results.

- Unit Testing.
- Component Testing.
- Functional Testing.
- Responsive Testing.
- Performance Testing.
- Regression Testing.
- Smoke Testing.

### Automated Test Execution

Automated tests are implemented using Vitest, React Testing Library, and jsdom. All 15 automated test files and the test environment setup are organized within the `src/test/` directory.

```bash
npm run test -- --run
```

| Metric | Result |
|---|---|
| Total Test Files | 15 |
| Test Files Passed | 15/15 |
| Total Automated Tests | 23 |
| Passed | 23 |
| Failed | 0 |
| Pass Percentage | 100% |
| Test Execution Time | 22.09 seconds |
| Production Build | Successful |
| Production Build Duration | 4.31 seconds |
| Modules Transformed | 2,208 |
| Final Smoke Tests | 7/7 Passed |

All automated tests passed successfully after consolidating the test files into a common directory, updating relative import paths, and removing duplicate files and old backups.

Non-failing `window.scrollTo()` warnings were observed due to limitations of the jsdom testing environment.

Responsive testing was performed using Chrome DevTools across desktop, mobile, and tablet viewports.

For detailed testing procedures, results, performance metrics, and identified issue resolutions, refer to **[Testing Report](./testing.md)**.

---

## ✦ Accessibility

- Semantic navigation elements with descriptive labels.
- Labelled form fields.
- Keyboard focus styles for interactive elements.
- Reduced-motion support in applicable animations.
- Responsive text and content presentation.
- Decorative visual elements excluded from assistive technology where applicable.
- Consistent visual feedback for buttons, cards, and navigation.

---

## ✦ License

© 2026 SBA Info Solutions. All rights reserved.


---

## Backend and Administrator Portal

**Last updated:** 10 December 2026

### Backend Overview

The website includes a Node.js and Express backend using SQLite3 for contact enquiries, individual job applications and administrator authentication.

- Contact page and footer enquiry submissions.
- Individual job application submissions.
- Frontend and server-side input validation.
- Database-backed submission confirmation.
- Error handling when the backend is unavailable.
- Automatic 90-day retention management.
- Protected administrator dashboard.
- Administrator username and password management.
- Authorized command-line password reset.
- Multiple administrator accounts through authorized command-line account creation.

### Backend Project Structure

```text
backend/
  config/
    database.js
    session.js
  middleware/
    requireAdmin.js
  routes/
    contactRoutes.js
    jobRoutes.js
    adminRoutes.js
  services/
    passwordService.js
    retentionService.js
    sessionStore.js
  scripts/
    createAdmin.js
    resetAdminPassword.js
  tests/
    retention.test.js
    sessionStore.test.js
    adminAuth.test.js
    adminData.test.js
    adminAccount.test.js
  data/
    sba.db
  .env
  .env.example
  package.json
  package-lock.json
  server.js

src/
  components/
    admin/
      AdminLogin.jsx
      AdminHeader.jsx
      AdminDashboard.jsx
      AdminAccountSettings.jsx
  pages/
    AdminPage.jsx
  services/
    api.js
    adminApi.js
    submitJobApplication.js
```

The database and actual environment configuration are generated locally and excluded from Git.

### Local Installation

The combined frontend and backend were tested using Node.js v26.13.1 and npm 11.20.0. A supported production Node.js version and SQLite3 native dependency compatibility must be verified before deployment.

From the project root:

```cmd
npm install --legacy-peer-deps
cd backend
npm ci
```

Create the local environment configuration:

```cmd
copy .env.example .env
```

For a new installation, generate a cryptographically random session secret:

```cmd
node -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
```

Replace the placeholder SESSION_SECRET in backend/.env with the generated value. Do not overwrite an existing configured environment file or commit the generated secret.

Create an authorized administrator account:

```cmd
node scripts/createAdmin.js
```

Enter the requested username and password interactively. Passwords are not stored in plaintext.

### Running the Application

Terminal 1 - Backend, from the project root:

```cmd
cd backend
npm start
```

Backend URL: http://127.0.0.1:5000

Terminal 2 - Frontend, from the project root:

```cmd
npm run dev
```

Frontend URL: http://localhost:5173

Administrator portal: http://localhost:5173/admin

Backend health check: http://localhost:5173/api/health

Vite proxies API requests to the backend during local development and production preview. The backend must remain running for database-dependent functionality.

### Database Tables

| Table | Purpose |
|---|---|
| contact_enquiries | Contact and footer enquiry records |
| job_applications | Individual job application details |
| admins | Administrator identities and password hashes |
| admin_sessions | SQLite-backed administrator sessions |

The SQLite database is initialized automatically when the backend starts.

### Data Retention

Contact enquiries and job applications receive a creation timestamp and an expiry timestamp 90 days later.

- Expired records are excluded from administrator data queries.
- Expired records are deleted during startup and periodic cleanup.
- SQLite secure_delete is enabled.
- Retention behaviour has been verified locally.
- Administrator accounts are not subject to the enquiry and application retention period.
- Production backups, logs and separately emailed resumes require their own approved retention controls.

The backend must be operational for scheduled physical deletion to occur.

### Job Application Processing

Individual job applications store basic applicant information, job details, LinkedIn profile, optional cover note and consent.

Resume files are not uploaded to or stored in SQLite3. Applicants are instructed to email their resumes separately to hr@sbainfo.in with the relevant job title.

Automatic email delivery and resume mailbox retention are not implemented by this backend.

### API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| GET | /api/health | Public |
| POST | /api/contact | Public |
| POST | /api/jobs/apply | Public |
| POST | /api/admin/login | Public authentication endpoint |
| GET | /api/admin/me | Authenticated |
| GET | /api/admin/stats | Authenticated |
| GET | /api/admin/contacts | Authenticated |
| GET | /api/admin/applications | Authenticated |
| POST | /api/admin/account | Authenticated and CSRF protected |
| POST | /api/admin/logout | Authenticated and CSRF protected |

### Administrator Portal

The administrator portal follows the SBA red, white and black brand identity.

Authorized administrators can:

- Sign in and sign out.
- View contact enquiries and individual job applications.
- Filter enquiries by submission source.
- Expand records to view submitted details.
- View database statistics and the retention period.
- Refresh dashboard information.
- Change their username or password after verifying existing credentials.

Account settings are accessible from the administrator login interface.

The Forgot Password interface directs administrators to authorized SBA IT or server personnel. Public registration and automated email-based password recovery are not implemented.

Authorized password reset, from the backend directory:

```cmd
node scripts/resetAdminPassword.js
```

Credential changes invalidate previous authenticated sessions.

### Security Controls

- Salted scrypt password hashing.
- SQLite-backed administrator sessions.
- HttpOnly and SameSite Strict session cookies.
- Secure cookies when configured for production.
- CSRF protection for sensitive authenticated operations.
- Session invalidation following credential changes.
- Login and account-change rate limiting.
- Parameterized SQL queries.
- Restricted CORS origins.
- Helmet security middleware.
- Generic server error responses.
- Protected administrator data endpoints.
- No-store API cache directives.
- Environment secrets and database files excluded from Git.

These controls have been tested locally and do not constitute a complete production security audit.

### Latest Regression Results

| Verification | Result |
|---|---|
| Frontend test files | 15/15 passed |
| Frontend automated tests | 24/24 passed |
| Backend retention checks | 4/4 passed |
| Backend session store checks | 6/6 passed |
| Administrator authentication checks | 9/9 passed |
| Administrator data access checks | 11/11 passed |
| Administrator account security checks | 11/11 passed |
| Total backend checks | 41/41 passed |
| Combined automated checks | 65/65 passed |
| ESLint | 0 errors and 0 warnings |
| Frontend production build | Successful |
| Modules transformed | 2,215 |
| Build duration | 4.10 seconds |
| Administrator page JS bundle | 25.91 kB |
| Administrator page gzipped bundle | 6.83 kB |
| Temporary test data cleanup | Completed |
| Temporary development file cleanup | Completed |

See testing.md for detailed regression results and limitations.

### Production Deployment Requirements

The local implementation has been completed and tested. Production deployment remains pending.

Before public deployment:

- Configure HTTPS and the production reverse proxy.
- Route /api requests to the Express backend.
- Configure SPA route fallback, including /admin.
- Configure production environment variables and trusted proxy handling.
- Use persistent, access-restricted SQLite database storage.
- Configure backend process supervision and restart behaviour.
- Verify production session cookies and authentication.
- Verify automatic deletion, backup retention and restore procedures.
- Configure monitoring, logging and migration rollback procedures.
- Verify server-side job catalogue validation.
- Review duplicate submission prevention.
- Complete approved privacy and cookie policies.
- Verify admin mobile responsiveness and accessibility.
- Perform live submission and administrator smoke tests.
- Verify clean dependency installation and native SQLite3 compatibility, including the tar dependency override.

The separate Join Talent Pool interface is outside the current backend integration scope. A separate Home contact form is not rendered; the Home page uses the shared footer contact form.

Administrator records already displayed in the browser are refreshed manually; automatic dashboard expiry refresh remains an improvement opportunity.


---

## Administrator Manual Record Deletion

Updated: 10 December 2026

The Admin Portal supports manual deletion of contact enquiries
and job applications in addition to automatic 90-day retention.

### Features

- Delete individual contact enquiries.
- Delete individual job applications.
- Confirmation required before deletion.
- Cancel deletion without modifying records.
- Success and error feedback.
- Automatic dashboard refresh after successful deletion.
- Updated record counts after deletion.
- Administrator authentication required.
- CSRF protection for deletion requests.
- Server-side record ID validation.
- Parameterized SQLite3 deletion queries.
- Automatic 90-day retention remains functional.

### Deletion API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| DELETE | /api/admin/contacts/:id | Authenticated administrator with CSRF token |
| DELETE | /api/admin/applications/:id | Authenticated administrator with CSRF token |

### API Response Status Codes

| Status | Description |
|---|---|
| 200 | Record deleted successfully |
| 400 | Invalid record ID |
| 401 | Authentication required |
| 403 | Missing or invalid CSRF token |
| 404 | Record not found |
| 500 | Internal server error |

### Automated Deletion Testing

From the backend directory, with the local backend running:

```bash
node tests/adminDelete.test.js
```

Run the complete backend test suite:

```bash
npm test
```

Administrator credentials are requested interactively.

### Latest Testing Results

| Testing Category | Passed |
|---|---:|
| Manual deletion functionality | 16/16 |
| Deletion API security | 14/14 |
| Frontend regression | 24/24 |
| Automatic retention regression | 4/4 |
| Session regression | 6/6 |
| Authentication regression | 9/9 |
| Admin data regression | 11/11 |
| Account management regression | 11/11 |
| Automated deletion testing | 26/26 |
| Total | 121/121 |

All planned local checks passed after retesting.
The six backend test scripts passed individually.

### Limitations and Production Requirements

- Deleted records cannot be restored through the Admin Portal.
- A dedicated deletion audit log is not implemented.
- Separate administrator permission levels are not implemented.
- Database deletion does not remove copies in external backups
  or email systems.
- Production deployment and live verification remain pending.
