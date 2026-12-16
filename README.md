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
└── README.md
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

For detailed testing procedures, results, performance metrics, and identified issue resolutions, see the archived testing report later in this file.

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

See the archived testing report later in this file for detailed regression results and limitations.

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


---

# Archived document: README-old.md

# SBA Info Solutions — Website 2.0

> **Engineering the modern, secure, and intelligent enterprise.**

A production-grade marketing website for **SBA Info Solutions**, built with React 19, Vite 8, Tailwind CSS v4, and Three.js. Features a fully animated 3D hero background, scroll-triggered section animations, a capabilities grid, insights carousel, and a contact form — all in a strict **red / white / black** brand palette.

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
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 (CSS-first config) |
| 3D Background | Three.js · @react-three/fiber · @react-three/drei · @react-three/postprocessing |
| Animations | Framer Motion 13 |
| Icons | Lucide React |
| Carousel | Swiper 14 |
| Routing | React Router DOM 7 |

---

## ✦ Project Structure

```
SBA Website 2.0/
├── public/
├── src/
│   ├── assets/
│   │   ├── sba-logo.png
│   │   └── hero.png
│   ├── components/
│   │   ├── home/
│   │   │   ├── AnimatedBackground.jsx   # CSS-only animated backgrounds (non-hero sections)
│   │   │   ├── Background3D.jsx         # Three.js 3D line network (Hero only)
│   │   │   ├── CapabilitiesGrid.jsx     # 6-card capability showcase
│   │   │   ├── CapabilityDiagram.jsx    # SVG node diagram (Hero right column)
│   │   │   ├── CareersBanner.jsx        # Careers CTA section
│   │   │   ├── ContactSection.jsx       # Contact form + address
│   │   │   ├── Hero.jsx                 # Full-viewport hero with 3D background
│   │   │   ├── InsightsCarousel.jsx     # Swiper-powered insights carousel
│   │   │   ├── PartnerLogos.jsx         # Ecosystem partner logos strip
│   │   │   └── TrustMetrics.jsx         # Animated count-up stats
│   │   └── layout/
│   │       ├── Header.jsx               # Sticky nav with mobile drawer
│   │       └── Footer.jsx               # Footer with nav links
│   ├── pages/
│   │   └── HomeV2.jsx                   # Homepage composition
│   ├── styles/
│   │   └── brand-tokens.css             # CSS design tokens (@theme + :root)
│   ├── App.jsx                          # Router setup
│   ├── index.css                        # Global styles + animation keyframes
│   └── main.jsx                         # React entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## ✦ Brand Tokens

The entire site uses **only three colours** — enforced via CSS custom properties:

```css
--color-primary-red:  #E7000B
--color-white:        #FFFFFF
--color-black:        #000000
--font-heading:       Arial, Helvetica, sans-serif
--font-body:          Arial, Helvetica, sans-serif
```

---

## ✦ Key Features

### 3D Animated Hero Background
- Built with **Three.js + React Three Fiber**
- A field of glowing red line segments connecting floating 3D nodes, slowly drifting and responding to mouse parallax
- **Bloom postprocessing** via `@react-three/postprocessing` for a luminous glow effect
- Mobile-optimised: node count reduced by ~50% on screens ≤ 768px
- Fully respects `prefers-reduced-motion` — animation pauses for accessibility

### Section Animated Backgrounds
- CSS-only animated backgrounds on Trust Metrics, Capabilities Grid, Careers Banner, and Contact sections
- Variants: drifting grid, floating orbs, red-accent cross pattern
- All animations use `prefers-reduced-motion` media query

### Scroll-Triggered Animations
- Framer Motion `whileInView` on capability cards and trust metric stats
- Count-up animation on numeric stats (30+, 300+)
- Staggered entrance delays

### Fully Responsive
- Mobile-first layout, tested at 390px, 768px, and 1440px
- Sticky header with hamburger drawer on mobile
- Swiper carousel adapts from 1 → 2 → 3 columns

---

## ✦ Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/harir2002/SBA-Website-2.0.git
cd SBA-Website-2.0

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## ✦ Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server at localhost:5173 |
| `npm run build` | Production build to `/dist` |
| `npm run preview` | Preview production build locally |

---

## ✦ Accessibility

- All decorative background layers use `aria-hidden="true"` and `pointer-events: none`
- Navigation uses semantic `<nav>` with `aria-label`
- Motion respects `prefers-reduced-motion: reduce`
- Form fields are properly labelled with `<label for>`

---

## ✦ License

© 2026 SBA Info Solutions. All rights reserved.
this ian old readme i want this like this as a basein project structure


---

# Archived document: testing.md


# SBA Info Solutions — Website 2.0

> **Software Testing and Quality Assurance**

This document provides a comprehensive overview of the testing activities performed on the **SBA Info Solutions Website 2.0** to evaluate functionality, component behaviour, responsiveness, performance, stability, and user experience.

The website was tested through automated and manual testing methods using React Testing Library, Vitest, Google Chrome DevTools, and Google Lighthouse.


> Historical testing record: The original frontend assessment was conducted on 2 December 2026, followed by SEO, AEO and GEO testing on 5 December 2026. Earlier results and limitations are retained for traceability. The latest backend integration and regression results appear in the section appended below.
---

## ✦ Testing Objectives

- Verify individual component functionality.
- Validate website navigation and routing.
- Verify interactive elements, buttons, dropdowns, and forms.
- Ensure consistent layouts across desktop, mobile, and tablet viewports.
- Identify and resolve user interface issues.
- Evaluate website loading performance.
- Verify existing functionality after code modifications.
- Ensure successful production builds.

---

## ✦ Testing Environment

| Category | Technology / Tool |
|---|---|
| Framework | React 19 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 |
| Routing | React Router DOM 7 |
| Animations | Framer Motion |
| Code Editor | Visual Studio Code |
| Operating System | Windows |
| Browser | Google Chrome |
| Testing Framework | Vitest |
| Testing Library | React Testing Library |
| DOM Environment | jsdom |
| Performance Testing | Google Lighthouse |
| Responsive Testing | Chrome DevTools |
| Version Control | Git and GitHub |

---

## ✦ Types of Testing

| Testing Type | Status |
|---|---|
| Unit Testing | Completed |
| Component Testing | Completed |
| Functional Testing | Completed for tested scenarios |
| Responsive Testing | Completed using browser emulation |
| Performance Testing | Completed |
| Regression Testing | Completed |
| Smoke Testing | Completed |
| Backend Testing | Pending during original frontend assessment; subsequently tested locally |

---

## ✦ Unit Testing

Unit testing was performed using **Vitest** and **React Testing Library** to verify individual frontend components and their expected behaviour.

### Execute Unit Tests

```bash
npm run test -- --run
```

### Test Results

| Metric | Result |
|---|---|
| Total Tests | 23 |
| Passed | 23 |
| Failed | 0 |
| Execution Time | 24.58 seconds |
| Pass Percentage | 100% |
| Overall Status | Passed |

All 23 automated tests passed successfully in the recorded test execution.

---

## ✦ Component Testing

Component testing was performed to validate individual website components, navigation elements, and user interactions.

| Component | Test Scenario | Result |
|---|---|---|
| Header | Main navigation functionality | Passed |
| Header Logo | Navigation to homepage | Passed |
| Solutions Dropdown | Dropdown opening and navigation | Passed |
| Industries Dropdown | Dropdown opening and navigation | Passed |
| Mobile Navigation | Hamburger menu functionality | Passed |
| Mobile Dropdown | Submenu opening and closing | Passed |
| CTA Buttons | Navigation to respective pages | Passed |
| Solution Cards | Navigation to solution detail pages | Passed |
| Industry Cards | Navigation to industry detail pages | Passed |
| Careers Buttons | Navigation to open roles | Passed |
| Job Details | Apply Now button interaction | Passed |
| Insights Cards | Navigation to insight details | Passed |
| Case Study Cards | Navigation to case study details | Passed |
| Contact Form | Empty field validation | Passed |

---

## ✦ Functional Testing

Functional testing was performed to verify website navigation, page loading, routing, and interactive elements.

### Pages Covered

| No. | Webpage | Route |
|---:|---|---|
| 1 | Home | `/` |
| 2 | About SBA | `/about` |
| 3 | Industries Overview | `/industries` |
| 4 | BFSI | `/industries/bfsi` |
| 5 | Manufacturing | `/industries/manufacturing` |
| 6 | IT/ITES | `/industries/it-ites` |
| 7 | Diversified Enterprises | `/industries/diversified-enterprises` |
| 8 | Solutions Overview | `/solutions` |
| 9 | Modernize the Core | `/solutions/modernize-the-core` |
| 10 | Protect and Recover | `/solutions/protect-and-recover` |
| 11 | Make Data Actionable | `/solutions/make-data-actionable` |
| 12 | Build and Connect | `/solutions/build-and-connect` |
| 13 | Operate with Assurance | `/solutions/operate-with-assurance` |
| 14 | Accelerate Business AI | `/solutions/accelerate-business-ai` |
| 15 | Careers | `/careers` |
| 16 | Job Details | `/careers/technical-support-engineer-security-av` |
| 17 | Insights | `/insights` |
| 18 | Insight Details | `/insights/shadow-ai-invisible-risk` |
| 19 | Case Studies | `/case-studies` |
| 20 | Case Study Details | `/insights/air-gapped-openshift-for-ai` |
| 21 | Contact | `/contact` |
| 22 | Search | `/search?q=cloud` |

### Functional Test Results

| Test Scenario | Expected Result | Status |
|---|---|---|
| Page Loading | Website pages load correctly | Passed |
| Header Navigation | Correct page is displayed | Passed |
| Logo Navigation | Redirects to homepage | Passed |
| Solutions Navigation | Correct solution page opens | Passed |
| Industries Navigation | Correct industry page opens | Passed |
| CTA Navigation | Corresponding page opens | Passed |
| Careers Navigation | Open roles are displayed | Passed |
| Insights Navigation | Selected insight opens | Passed |
| Case Studies Navigation | Selected case study opens | Passed |
| Mobile Menu | Opens and closes correctly | Passed |
| Contact Form Validation | Empty fields trigger validation | Passed |

Representative detail pages were selected for testing.

---

## ✦ Responsive Testing

Responsive testing was performed using **Google Chrome DevTools** to verify website appearance and functionality across different viewport sizes.

### Viewports Tested

- Desktop
- Mobile
- Tablet

### Responsive Testing Coverage

- Header and navigation layout.
- Mobile hamburger menu.
- Hero section layout.
- Text readability.
- Card alignment and spacing.
- Button positioning.
- Image scaling and alignment.
- Horizontal carousel scrolling.
- Mobile and tablet touch interactions.
- Footer layout.
- Contact form layout.
- Leadership portrait interactions.
- Solution and industry page layouts.

### Responsive Improvements

- Improved card alignment and consistent heights.
- Standardized border thickness.
- Added red active states for buttons and cards.
- Improved mobile and tablet navigation interactions.
- Improved leadership portrait colour transitions.
- Updated footer link interaction states.
- Improved horizontal scrolling behaviour.
- Improved layout consistency across smaller viewports.

Responsive testing was conducted using browser device emulation rather than physical mobile and tablet devices.

---

## ✦ Performance Testing

Performance testing was performed using **Google Lighthouse** on the production preview of the website.

### Testing Procedure

1. Generate the production build.
2. Start the production preview server.
3. Open each webpage in Google Chrome.
4. Run Lighthouse in Desktop mode.
5. Run Lighthouse in Mobile mode.
6. Record performance scores and loading metrics.
7. Optimize large image assets.
8. Retest website performance.

### Production Build

```bash
npm run build
```

### Production Preview

```bash
npm run preview
```

### Performance Metrics

| Metric | Description |
|---|---|
| Performance Score | Overall Lighthouse performance rating |
| FCP | First Contentful Paint |
| LCP | Largest Contentful Paint |
| TBT | Total Blocking Time |
| CLS | Cumulative Layout Shift |
| Speed Index | Visual loading speed |

---

## ✦ Overall Performance Results

| Webpage | Desktop Score | Mobile Score |
|---|---:|---:|
| Home | 99 | 74 |
| About SBA | 99 | 81 |
| Industries Overview | 98 | 77 |
| BFSI | 97 | 73 |
| Manufacturing | 97 | 72 |
| IT/ITES | 98 | 75 |
| Diversified Enterprises | 97 | 73 |
| Solutions Overview | 99 | 82 |
| Modernize the Core | 98 | 74 |
| Protect and Recover | 97 | 73 |
| Make Data Actionable | 96 | 73 |
| Build and Connect | 97 | 72 |
| Operate with Assurance | 98 | 73 |
| Accelerate Business AI | 97 | 72 |
| Careers | 95 | 73 |
| Job Details | 99 | 84 |
| Insights | 98 | 77 |
| Insight Details | 98 | 76 |
| Case Studies | 98 | 77 |
| Case Study Details | 97 | 76 |
| Contact | 99 | 81 |
| Search | 99 | 81 |

---

## ✦ Desktop Performance Metrics

| Webpage | Score | FCP (s) | LCP (s) | TBT (ms) | CLS | Speed Index (s) |
|---|---:|---:|---:|---:|---:|---:|
| Home | 99 | 0.5 | 0.9 | 20 | 0 | 0.8 |
| About SBA | 99 | 0.4 | 1.0 | 10 | 0 | 0.7 |
| Industries Overview | 98 | 0.5 | 1.1 | 0 | 0 | 0.7 |
| BFSI | 97 | 0.4 | 1.2 | 10 | 0 | 0.8 |
| Manufacturing | 97 | 0.4 | 1.3 | 10 | 0 | 0.8 |
| IT/ITES | 98 | 0.4 | 1.1 | 10 | 0 | 0.8 |
| Diversified Enterprises | 97 | 0.5 | 1.2 | 10 | 0 | 0.8 |
| Solutions Overview | 99 | 0.5 | 1.0 | 0 | 0 | 0.6 |
| Modernize the Core | 98 | 0.5 | 1.1 | 10 | 0 | 0.9 |
| Protect and Recover | 97 | 0.5 | 1.3 | 20 | 0.001 | 0.9 |
| Make Data Actionable | 96 | 0.5 | 1.3 | 10 | 0.002 | 0.8 |
| Build and Connect | 97 | 0.4 | 1.3 | 10 | 0 | 0.8 |
| Operate with Assurance | 98 | 0.4 | 1.1 | 10 | 0 | 0.7 |
| Accelerate Business AI | 97 | 0.4 | 1.2 | 20 | 0.002 | 0.8 |
| Careers | 95 | 0.5 | 1.5 | 0 | 0 | 0.8 |
| Job Details | 99 | 0.5 | 0.9 | 0 | 0 | 0.5 |
| Insights | 98 | 0.4 | 1.1 | 0 | 0 | 0.6 |
| Insight Details | 98 | 0.5 | 1.1 | 0 | 0 | 0.6 |
| Case Studies | 98 | 0.5 | 1.2 | 0 | 0 | 0.7 |
| Case Study Details | 97 | 0.5 | 1.2 | 0 | 0 | 0.6 |
| Contact | 99 | 0.5 | 0.9 | 0 | 0.007 | 0.6 |
| Search | 99 | 0.5 | 1.0 | 0 | 0 | 0.5 |

---

## ✦ Mobile Performance Metrics

| Webpage | Score | FCP (s) | LCP (s) | TBT (ms) | CLS | Speed Index (s) |
|---|---:|---:|---:|---:|---:|---:|
| Home | 74 | 2.0 | 4.8 | 300 | 0 | 2.9 |
| About SBA | 81 | 1.9 | 4.3 | 210 | 0 | 2.5 |
| Industries Overview | 77 | 1.9 | 5.3 | 120 | 0 | 3.1 |
| BFSI | 73 | 1.7 | 6.4 | 210 | 0 | 2.6 |
| Manufacturing | 72 | 1.9 | 7.1 | 160 | 0 | 2.7 |
| IT/ITES | 75 | 1.8 | 6.1 | 140 | 0 | 2.5 |
| Diversified Enterprises | 73 | 2.0 | 6.7 | 170 | 0 | 2.6 |
| Solutions Overview | 82 | 1.9 | 4.5 | 100 | 0 | 2.0 |
| Modernize the Core | 74 | 1.6 | 6.2 | 190 | 0 | 2.8 |
| Protect and Recover | 73 | 1.9 | 6.3 | 180 | 0 | 2.9 |
| Make Data Actionable | 73 | 2.0 | 7.1 | 140 | 0 | 2.8 |
| Build and Connect | 72 | 2.0 | 6.9 | 190 | 0 | 2.5 |
| Operate with Assurance | 73 | 1.9 | 6.4 | 200 | 0 | 2.7 |
| Accelerate Business AI | 72 | 1.8 | 6.8 | 220 | 0 | 2.7 |
| Careers | 73 | 1.9 | 8.3 | 120 | 0 | 2.4 |
| Job Details | 84 | 1.8 | 4.2 | 100 | 0 | 1.8 |
| Insights | 77 | 1.9 | 5.8 | 90 | 0 | 2.4 |
| Insight Details | 76 | 1.8 | 6.1 | 90 | 0 | 1.9 |
| Case Studies | 77 | 1.7 | 6.3 | 80 | 0 | 2.2 |
| Case Study Details | 76 | 1.6 | 6.6 | 110 | 0 | 1.8 |
| Contact | 81 | 1.9 | 4.6 | 110 | 0.002 | 2.3 |
| Search | 81 | 1.7 | 4.8 | 130 | 0 | 1.8 |


---

## ✦ Performance Summary

| Category | Result |
|---|---|
| Total Webpage Entries Tested | 22 |
| Desktop Performance Range | 95–99 |
| Mobile Performance Range | 72–84 |
| Highest Desktop Score | 99 |
| Highest Mobile Score | 84 |
| Desktop Performance Classification | Good |
| Mobile Performance Classification | Needs Improvement |

### Performance Observations

- Desktop performance scores ranged from 95 to 99.
- Mobile performance scores ranged from 72 to 84.
- Recorded CLS values indicate minimal layout shifts.
- Recorded desktop blocking times remained low.
- Mobile Largest Contentful Paint remains an improvement opportunity.
- Performance measurements were recorded using local production preview.
- Results may vary depending on device configuration and network conditions.

---

## ✦ Performance Optimization

Image optimization was performed to reduce asset sizes and improve website loading efficiency.

| Asset Category | Images Optimized | Approximate Size Reduction |
|---|---:|---:|
| Solution Hero Images | 6 | 91% |
| Industry Hero Images | 4 | 91% |
| Careers Images | 5 | 94% |
| Insights Hero Images | 2 | 92% |
| Total Images Optimized | 17 | — |

### Optimization Techniques

- Converted large image assets to WebP format.
- Reduced image file sizes.
- Improved image loading efficiency.
- Provided fallback imagery for the homepage video.
- Retained existing website layouts and animations.
- Evaluated optimized assets using production builds.

---

## ✦ Regression Testing

Regression testing was performed after code modifications and performance optimization to ensure that existing functionality remained operational.

### Regression Test Results

| Test ID | Test Scenario | Result |
|---|---|---|
| RT-001 | Production build verification | Passed |
| RT-002 | Automated test execution | 23/23 Passed |
| RT-003 | Navigation verification | 8/8 Passed |
| RT-004 | Image, layout and animation verification | 8/8 Passed |
| RT-005 | Functional and touch interaction verification | 10/10 Passed after fix |

### Regression Issue Identified

**Issue ID:** RT-BUG-001

**Component:** About SBA — Connected Engineering Model

**Issue:** Touch interaction highlighting was not displayed consistently on mobile and tablet viewports.

**Resolution:**

- Updated active interaction styles.
- Applied group-active styling to the required elements.
- Retested the component in development and production preview.

**Expected Result:** Red highlighting appears when pressed and returns to the original colour when released.

**Actual Result:** Mobile and tablet interaction behaviour was confirmed after the fix.

**Status:** Passed.

---

## ✦ Smoke Testing

Smoke testing was performed to verify essential website functionality after the final production build.

### Final Production Build

```bash
npm run build
```

| Metric | Result |
|---|---|
| Modules Transformed | 2,208 |
| Build Duration | 2.81 seconds |
| Build Status | Successful |

### Smoke Test Results

| Test Scenario | Result |
|---|---|
| Homepage Loading | Passed |
| Main Navigation | Passed |
| About Page Touch Interaction | Passed |
| Solution and Industry Detail Pages | Passed |
| Search Functionality | Passed |
| Contact Form Frontend Behaviour | Passed |
| Visible Error Verification | Passed |

**Overall Smoke Test Result:** 7/7 Passed.

---

## ✦ Issues Identified and Resolved

| Issue | Resolution | Status |
|---|---|---|
| Uneven card alignment | Updated card heights and layout properties | Resolved |
| Incorrect solution routing | Corrected Operate with Assurance route | Resolved |
| Missing mobile touch effects | Added active interaction styles | Resolved |
| Inconsistent card borders | Standardized border thickness | Resolved |
| ISO badge white backgrounds | Replaced with transparent assets | Resolved |
| Unwanted ISO badge hover effects | Removed unnecessary hover styling | Resolved |
| Leadership portrait interactions | Added colour transition and border effects | Resolved |
| Case study card alignment | Updated card layout | Resolved |
| Missing back-link interaction | Added underline interaction styles | Resolved |
| Connected Engineering Model touch interaction | Updated group-active styles | Resolved |
| Large image asset sizes | Converted images to optimized WebP format | Improved |

---

## ✦ Testing Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run test` | Start automated test runner |
| `npm run test -- --run` | Execute automated tests once |
| `npm run build` | Generate production build |
| `npm run preview` | Preview production build |

### Run the Website

```bash
npm run dev
```

### Run Automated Tests

```bash
npm run test -- --run
```

### Verify Production Build

```bash
npm run build
npm run preview
```

---

## ✦ Testing Evidence

The detailed testing report contains supporting evidence for the testing activities performed.

- Automated test execution results.
- Component testing screenshots.
- Functional testing screenshots.
- Desktop website screenshots.
- Mobile responsive screenshots.
- Tablet responsive screenshots.
- Desktop Lighthouse results.
- Mobile Lighthouse results.
- Regression testing evidence.
- Production build results.
- Smoke testing results.

Reference document: `SBA_Testing_Report_Final_Responsive(1).docx`

Report date: 2 December 2026.

---

## ✦ Testing Limitations

- Backend integration was not available during frontend testing.
- Contact form data submission to the backend was not verified.
- Job application processing and file storage were not verified.
- Database connectivity and data persistence were not tested.
- Responsive testing was performed using browser device emulation.
- Lighthouse measurements are laboratory estimates.
- Performance measurements precede the final minor About page CSS fix.
- Representative detail pages were selected for testing.

---

## ✦ Future Testing Recommendations

- Backend integration testing.
- API testing.
- Database connectivity testing.
- End-to-end contact form submission testing.
- Job application submission and file upload testing.
- Cross-browser compatibility testing.
- Physical mobile and tablet device testing.
- Comprehensive accessibility testing.
- Security testing.
- Load and stress testing.
- Further mobile performance optimization.

---

## ✦ Final Testing Checklist

- [x] Unit Testing
- [x] Component Testing
- [x] Frontend Functional Testing
- [x] Page Loading Verification
- [x] Header Navigation Testing
- [x] Dropdown Navigation Testing
- [x] CTA Button Testing
- [x] Frontend Form Validation
- [x] Desktop Responsive Testing
- [x] Mobile Responsive Testing
- [x] Tablet Responsive Testing
- [x] Touch Interaction Testing
- [x] Desktop Performance Testing
- [x] Mobile Performance Testing
- [x] Image Optimization
- [x] Regression Testing
- [x] Smoke Testing
- [x] Production Build Verification
- [x] Identified UI Issue Resolution
- [ ] Backend Integration Testing
- [ ] API Testing
- [ ] Database Testing
- [ ] End-to-End Form Submission Testing


## ✦ Frontend Testing Conclusion

The SBA Info Solutions Website 2.0 was evaluated through automated unit testing, component testing, functional testing, responsive testing, performance testing, regression testing, and smoke testing.

All 23 automated tests passed successfully. Performance testing was conducted across 22 webpage entries, with desktop scores ranging from 95 to 99 and mobile scores ranging from 72 to 84.

Identified frontend issues related to navigation, alignment, responsiveness, image optimization, and interactive elements were addressed during the testing process.

The final production build completed successfully, and all seven smoke testing scenarios passed.

The tested frontend functionality is operational. Backend-dependent functionality and further mobile performance improvements require additional testing and optimization.

---

## ✦ SEO, AEO and GEO Implementation and Testing

**Project:** SBA Info Solutions — Website 2.0
**Testing Environment:** Local Development and Production Preview
**Production Domain:** [https://www.sbainfo.in/](https://www.sbainfo.in/)
**Last Updated:** 05 December 2026

### 1. Testing Objectives

- Improve Search Engine Optimization (SEO).
- Support Answer Engine Optimization (AEO).
- Support Generative Engine Optimization (GEO).
- Improve machine-readable website content and structured data.
- Verify metadata, canonical URLs and crawler configuration.
- Ensure that optimization changes do not affect existing website functionality, responsiveness or design.

### 2. SEO Implementation

| Implementation         | Description                                 | Status    |
| ---------------------- | ------------------------------------------- | --------- |
| Page Titles            | Page-specific title configuration           | Completed |
| Meta Descriptions      | Page-specific descriptions                  | Completed |
| Canonical URLs         | Dynamic origin-based canonical URLs         | Completed |
| Open Graph Metadata    | Title, description, URL, type and image     | Completed |
| Twitter Card Metadata  | Title, description and image                | Completed |
| Social Sharing Image   | Default SBA logo configured                 | Completed |
| Robots Meta Tags       | Indexing directives configured              | Completed |
| Search Page Indexing   | Noindex directive implemented               | Completed |
| Invalid Page Indexing  | Noindex directive implemented               | Completed |
| Home Page Routing      | Duplicate home route redirected             | Completed |
| Heading Structure      | Home page H1 hierarchy corrected            | Completed |
| Image Alternative Text | Representative page audit completed         | Completed |
| XML Sitemap            | Production sitemap generated                | Completed |
| robots.txt             | Crawler configuration and sitemap reference | Completed |

### 3. AEO Implementation

Answer Engine Optimization improvements were implemented to support the interpretation of website content by search engines and answer engines.

| Implementation                       | Status    |
| ------------------------------------ | --------- |
| Semantic Heading Structure           | Completed |
| Organization Structured Data         | Completed |
| WebSite Structured Data              | Completed |
| Service Structured Data              | Completed |
| Article Structured Data              | Completed |
| Breadcrumb Structured Data           | Completed |
| Structured Data Entity Relationships | Completed |
| FAQ Content Availability Audit       | Completed |

FAQ structured data was not added because existing website content did not contain a dedicated FAQ section. New FAQ content requires company approval.

### 4. GEO Implementation

Generative Engine Optimization improvements focused on providing consistent, machine-readable information about the organization, its services and published content.

| Implementation                             | Status    |
| ------------------------------------------ | --------- |
| Organization Name and Identity             | Completed |
| Unique Organization Identifier             | Completed |
| Organization Logo Reference                | Completed |
| Organization Postal Address                | Completed |
| Official LinkedIn Reference                | Completed |
| Website Publisher Relationship             | Completed |
| Service Provider Relationship              | Completed |
| Article Author and Publisher Relationships | Completed |
| Website and Article Language Declaration   | Completed |
| Crawler Configuration Review               | Completed |
| AI Crawler Policy Review | No additional configuration required as per company guidance |

These implementations support content interpretation by automated systems. Actual inclusion in AI-generated responses cannot be guaranteed.

### 5. Lighthouse SEO Testing

**Testing Tool:** Google Chrome Lighthouse
**Device Perspectives:** Desktop and Mobile

#### Initial SEO Testing Results

| Page                | Desktop SEO Score | Mobile SEO Score | Status |
| ------------------- | ----------------: | ---------------: | ------ |
| Home                |               100 |              100 | Passed |
| About SBA           |               100 |              100 | Passed |
| Solutions Overview  |               100 |              100 | Passed |
| Industries Overview |               100 |              100 | Passed |
| Modernize the Core  |               100 |              100 | Passed |
| BFSI                |               100 |              100 | Passed |
| Careers             |               100 |              100 | Passed |
| Insights            |               100 |              100 | Passed |
| Case Studies        |               100 |              100 | Passed |
| Contact             |               100 |              100 | Passed |

**Overall Result:** 20/20 desktop and mobile SEO tests passed.

#### Final SEO Regression Testing

Final targeted SEO testing was performed after implementing the AEO and GEO improvements.

| Page                       | Desktop SEO Score | Mobile SEO Score | Status |
| -------------------------- | ----------------: | ---------------: | ------ |
| Home                       |               100 |              100 | Passed |
| Modernize the Core         |               100 |              100 | Passed |
| Protect and Recover        |               100 |              100 | Passed |
| Shadow AI — Insight Detail |               100 |              100 | Passed |
| Contact                    |               100 |              100 | Passed |

**Overall Result:** 10/10 targeted SEO regression tests passed.

These scores represent Lighthouse SEO audit results and are separate from Lighthouse performance scores.

### 6. Structured Data Verification

Structured data was inspected using the browser developer console.

| Schema Type    | Verification                                                  | Status |
| -------------- | ------------------------------------------------------------- | ------ |
| Organization   | Organization identity, logo, address and LinkedIn reference   | Passed |
| WebSite        | Website identity, language and publisher                      | Passed |
| Service        | Service name, description and provider                        | Passed |
| BreadcrumbList | Navigation hierarchy and page URLs                            | Passed |
| Article        | Headline, description, publication date, author and publisher | Passed |

### 7. Heading Structure Verification

The home page carousel heading structure was reviewed and corrected to maintain one H1 heading.

| Test Scenario               | Actual Result          | Status |
| --------------------------- | ---------------------- | ------ |
| Home Page H1 Availability   | One H1 detected        | Passed |
| Carousel Slide Changes      | H1 count remains one   | Passed |
| Secondary Carousel Headings | H2 headings maintained | Passed |

### 8. Regression Testing

Targeted regression testing was performed to ensure that the optimization changes did not introduce functional issues.

| Test Scenario                             | Status |
| ----------------------------------------- | ------ |
| Home Page Loading                         | Passed |
| Navigation Between Pages                  | Passed |
| Solution Page Navigation                  | Passed |
| Carousel Heading Behaviour                | Passed |
| Image Loading                             | Passed |
| Animation Behaviour                       | Passed |
| Production Preview                        | Passed |
| Structured Data Updates During Navigation | Passed |

An SVG animation console error related to the circle position attribute was identified during solution page navigation. The initial animation values were corrected, and the affected navigation scenarios were retested successfully.

### 9. Automated Test Results

**Testing Framework:** Vitest
**Supporting Libraries:** React Testing Library and jsdom

| Metric              | Result        |
| ------------------- | ------------- |
| Test Files Executed | 15            |
| Test Files Passed   | 15            |
| Total Test Cases    | 23            |
| Passed Test Cases   | 23            |
| Failed Test Cases   | 0             |
| Execution Duration  | 22.09 seconds |
| Overall Status      | Passed        |

The jsdom environment reported scrollTo implementation messages. These messages did not result in test failures.

### 10. Production Domain and Sitemap Verification

**Test Date:** 05 December 2026
**Production Domain:** [https://www.sbainfo.in/](https://www.sbainfo.in/)

| Test Scenario                      | Actual Result                    | Status |
| ---------------------------------- | -------------------------------- | ------ |
| Official Domain Confirmation       | Official domain confirmed        | Passed |
| Domain Configuration Review        | Dynamic origin-based metadata    | Passed |
| Sitemap Generation                 | 30 URLs generated                | Passed |
| Sitemap URL Verification           | All URLs use the official domain | Passed |
| Duplicate URL Verification         | No duplicate URLs                | Passed |
| robots.txt Configuration           | Official sitemap reference added | Passed |
| Production Build                   | Successfully completed           | Passed |
| Production Sitemap Availability    | Available in dist folder         | Passed |
| Production robots.txt Availability | Available in dist folder         | Passed |
| Sitemap Content Comparison         | No differences encountered       | Passed |

**Overall Result:** 10/10 tests passed.

#### Sitemap URL Distribution

| Page Category                       | Number of URLs |
| ----------------------------------- | -------------: |
| Main Pages                          |              8 |
| Solution Detail Pages               |              6 |
| Industry Detail Pages               |              4 |
| Job Detail Pages                    |              5 |
| Insight and Case Study Detail Pages |              7 |
| Total                               |             30 |

Internal search pages and duplicate home routes are excluded from the sitemap.

**Sitemap URL:** [https://www.sbainfo.in/sitemap.xml](https://www.sbainfo.in/sitemap.xml)

#### robots.txt Configuration

```text
User-agent: *
Disallow:

Sitemap: https://www.sbainfo.in/sitemap.xml
```

The current robots.txt configuration permits crawler access at the robots.txt level. Any crawler-specific restrictions require company approval.

### 11. Final Production Build Verification

| Metric              | Result       |
| ------------------- | ------------ |
| Build Tool          | Vite 8.4.0   |
| Modules Transformed | 2,208        |
| Build Duration      | 4.31 seconds |
| Output Directory    | dist         |
| Sitemap File Size   | 2,602 bytes  |
| Build Errors        | 0 reported   |
| Build Warnings      | 0 reported   |
| Overall Status      | Passed       |

The production sitemap was compared with the original sitemap using binary file comparison. No differences were detected.

### 12. External Structured Data Validation

**Test Date:** 05 December 2026
**Testing Tool:** Schema Markup Validator
**Tool URL:** [https://validator.schema.org/](https://validator.schema.org/)
**Validation Method:** Code Snippet
**Testing Environment:** [http://localhost:4173/](http://localhost:4173/)

Structured data was extracted from the rendered website and independently validated.

| Page               | Schema Types Covered                           | Errors | Warnings | Status |
| ------------------ | ---------------------------------------------- | -----: | -------: | ------ |
| Home               | Organization, WebSite                          |      0 |        0 | Passed |
| Modernize the Core | Service, BreadcrumbList, Organization, WebSite |      0 |        0 | Passed |
| Shadow AI          | Article, Organization, WebSite                 |      0 |        0 | Passed |

#### Schema Validation Summary

| Schema Type    | Status |
| -------------- | ------ |
| Organization   | Passed |
| WebSite        | Passed |
| BreadcrumbList | Passed |
| Service        | Passed |
| Article        | Passed |

The Organization schema was recognized through linked schema entities, including the website publisher.

**Overall Result:** All three representative page tests passed with zero errors and zero warnings. All five implemented schema types were covered.

### 13. SEO, AEO and GEO Testing Summary

| Testing Category                           | Result     | Status |
| ------------------------------------------ | ---------- | ------ |
| Initial Lighthouse SEO Testing             | 20/20      | Passed |
| Final Lighthouse SEO Regression Testing    | 10/10      | Passed |
| Automated Testing                          | 23/23      | Passed |
| Structured Data Type Coverage              | 5/5        | Passed |
| External Structured Data Page Validation   | 3/3        | Passed |
| Production Domain and Sitemap Verification | 10/10      | Passed |
| Final Production Build                     | Successful | Passed |

### 14. Final Verification Checklist

- [x] SEO Metadata Implementation
- [x] Canonical URL Configuration
- [x] Open Graph Metadata Configuration
- [x] Twitter Card Metadata Configuration
- [x] Robots Meta Tag Configuration
- [x] Home Page Heading Structure Correction
- [x] AEO Implementation
- [x] GEO Implementation
- [x] Organization Schema Implementation
- [x] WebSite Schema Implementation
- [x] Service Schema Implementation
- [x] Breadcrumb Schema Implementation
- [x] Article Schema Implementation
- [x] Initial Lighthouse SEO Testing
- [x] Final Lighthouse SEO Regression Testing
- [x] Automated Regression Testing
- [x] Official Production Domain Confirmation
- [x] Production Domain Configuration Review
- [x] Production Sitemap Generation
- [x] Sitemap URL Verification
- [x] robots.txt Configuration
- [x] Production Build Verification
- [x] Production Sitemap Content Comparison
- [x] External Structured Data Validation
- [x] AI Crawler Policy Review — Reviewed with the company. No additional crawler configuration required.
- [ ] Live Production Metadata Verification
- [ ] Live Crawler Accessibility Verification
- [ ] Production Sitemap Submission
- [ ] Production Search Engine Indexing Verification
- [ ] Live AI Search Visibility Verification

### 15. Testing Limitations

- Testing was performed in local development and production preview environments.
- The new website has not yet been verified on the official production domain.
- The website uses client-side rendering, which may affect content discovery by crawlers that do not execute JavaScript.
- Production sitemap submission and indexing verification require deployment.
- Structured data validation and Lighthouse SEO scores do not guarantee search rankings, indexing or AI-generated recommendations.
- Backend-dependent functionality remains outside the scope of completed frontend testing.

### 16. SEO, AEO and GEO Testing Conclusion

The local SEO, AEO and GEO implementation for SBA Info Solutions Website 2.0 has been completed and validated through Lighthouse SEO audits, browser developer tools, automated regression testing and external structured data validation.

The official production domain has been confirmed, and the production sitemap and robots.txt configuration have been successfully generated and verified.

All planned local optimization validation checks passed. Live crawler accessibility, production indexing and AI search visibility remain subject to post-deployment verification.

---

## ✦ License

© 2026 SBA Info Solutions. All rights reserved.


---

## Backend Integration and Final Regression Testing

**Report date:** 10 December 2026

**Environment:** Local development and production frontend build.

### 1. Testing Objectives

- Verify SQLite3 database connectivity and persistence.
- Verify contact and job application API validation.
- Confirm successful submission only after backend confirmation.
- Verify error handling and retry behaviour.
- Verify automatic 90-day data retention.
- Verify administrator authentication and protected data access.
- Verify administrator credential management and session invalidation.
- Ensure existing frontend functionality remains operational.

### 2. Testing Environment

| Component | Technology |
|---|---|
| Runtime | Node.js v26.13.1 |
| Package Manager | npm 11.20.0 |
| Backend | Express 5 |
| Database | SQLite3 6.0.1 |
| Authentication | Express Session |
| Password Hashing | scrypt |
| Frontend Testing | Vitest and React Testing Library |
| Backend Testing | Node.js standalone test scripts |
| Code Quality | ESLint |
| Build Tool | Vite 8.4.0 |
| Operating System | Windows |

### 3. Contact and Job Application Integration

| Test Scenario | Result |
|---|---|
| Contact page submission | Passed |
| Contact enquiry database persistence | Passed |
| Contact backend unavailable handling | Passed |
| Contact retry after backend restart | Passed |
| Footer contact submission | Passed |
| Footer enquiry database persistence | Passed |
| Footer API failure handling - automated mock | Passed |
| Job application submission | Passed |
| Job application database persistence | Passed |
| Job application invalid input rejection | Passed |
| Job application consent validation | Passed |
| Job application backend unavailable handling | Passed |
| Job application retry | Passed |
| Separate Home contact form | Not applicable |
| Resume file upload and storage | Not applicable to text-only application scope |

The integrated forms display success after receiving a successful backend response. Failed submissions retain entered information for retry.

### 4. Data Retention Testing

| Test Scenario | Result |
|---|---|
| Expired contact record deletion | Passed |
| Active contact record preservation | Passed |
| Expired application record deletion | Passed |
| Active application record preservation | Passed |

**Overall result: 4/4 passed.**

Database timestamps were inspected to verify the 90-day expiry interval.

Expired records were also confirmed to be excluded from administrator data queries.

### 5. Administrator Session Store Testing

| Test Scenario | Result |
|---|---|
| Session creation | Passed |
| Session retrieval | Passed |
| Session renewal | Passed |
| Expired session rejection | Passed |
| Expired session deletion | Passed |
| Session destruction | Passed |

**Overall result: 6/6 passed.**

### 6. Administrator Authentication Testing

| Test Scenario | Result |
|---|---|
| Administrator login | Passed |
| HttpOnly cookie verification | Passed |
| SameSite Strict cookie verification | Passed |
| Administrator cookie path verification | Passed |
| Authenticated identity retrieval | Passed |
| Password hash not exposed | Passed |
| Invalid CSRF token rejection | Passed |
| Administrator logout | Passed |
| Access rejection after logout | Passed |

**Overall result: 9/9 passed.**

Additional local checks verified login rate limiting and rejection of unauthenticated administrator data requests.

### 7. Administrator Data Access Testing

| Verification | Result |
|---|---|
| Administrator authentication | Passed |
| Contact enquiry retrieval | Passed |
| Contact source filtering | Passed |
| Invalid source rejection | Passed |
| Job application retrieval | Passed |
| Expired record exclusion | Passed |
| Dashboard statistics | Passed |
| Retention period verification | Passed |

**Overall automated result: 11/11 checks passed.**

The administrator dashboard was also verified visually using browser-based test records.

### 8. Administrator Account Security Testing

| Verification | Result |
|---|---|
| Credential verification | Passed |
| Invalid CSRF rejection | Passed |
| Incorrect current password rejection | Passed |
| Username-only change | Passed |
| Login with updated username | Passed |
| Previous session invalidation | Passed |
| Username restoration without reviving old sessions | Passed |
| Fresh authenticated session verification | Passed |

**Overall automated result: 11/11 checks passed.**

Manual testing additionally verified password changes, authorized command-line password reset, multiple administrator accounts and the Forgot Password guidance interface.

### 9. Final Frontend Regression Testing

Command:

```cmd
npm run test -- --run
```

| Metric | Result |
|---|---|
| Test files | 15 |
| Test files passed | 15 |
| Total tests | 24 |
| Passed | 24 |
| Failed | 0 |
| Execution time | 23.14 seconds |
| Pass percentage | 100% |

The frontend test runner was restricted to src/test to prevent standalone backend scripts from being incorrectly executed by Vitest.

ContactSection tests were updated to cover asynchronous submission success and failure.

### 10. Final Backend Regression Testing

Run the backend server in a separate terminal using a dedicated local test database without real customer or applicant information.

From the backend directory:

```cmd
node tests/retention.test.js
node tests/sessionStore.test.js
node tests/adminAuth.test.js
node tests/adminData.test.js
node tests/adminAccount.test.js
```

Administrator authentication tests may request valid local test administrator credentials interactively.

| Test Script | Passed | Failed |
|---|---:|---:|
| retention.test.js | 4 | 0 |
| sessionStore.test.js | 6 | 0 |
| adminAuth.test.js | 9 | 0 |
| adminData.test.js | 11 | 0 |
| adminAccount.test.js | 11 | 0 |
| Total | 41 | 0 |

### 11. Combined Regression Summary

| Category | Passed | Failed |
|---|---:|---:|
| Frontend automated tests | 24 | 0 |
| Backend automated checks | 41 | 0 |
| Total | 65 | 0 |

All 65 recorded automated checks passed in the final local regression execution.

### 12. ESLint Verification

Command:

```cmd
npm run lint
```

| Metric | Result |
|---|---|
| Errors | 0 |
| Warnings | 0 |
| Status | Passed |

The ESLint configuration was updated to recognize Node.js CommonJS globals in backend source files.

### 13. Final Production Frontend Build

Command:

```cmd
npm run build
```

| Metric | Result |
|---|---|
| Build tool | Vite 8.4.0 |
| Modules transformed | 2,215 |
| Build duration | 4.10 seconds |
| Output directory | dist |
| Administrator page JS bundle | 25.91 kB |
| Administrator page gzipped bundle | 6.83 kB |
| Build errors | 0 |
| Build status | Passed |

A successful frontend build does not confirm production backend deployment.

### 14. Issues Identified and Resolved

| Issue | Resolution | Status |
|---|---|---|
| Frontend-only contact confirmation | Integrated contact API and database persistence | Resolved for integrated forms |
| Frontend-only job application confirmation | Integrated job application API | Resolved |
| Missing backend persistence | Implemented SQLite3 database | Resolved locally |
| Missing automatic retention | Implemented expiry timestamps and cleanup | Resolved locally |
| Missing administrator access | Implemented protected dashboard | Resolved locally |
| Previous sessions after credential changes | Implemented credential version validation and rehashing | Resolved locally |
| Browser autofill styling | Added scoped dark-theme autofill styling | Resolved visually |
| Backend ESLint global errors | Configured CommonJS and Node.js globals | Resolved |
| Backend scripts discovered by Vitest | Restricted frontend test discovery | Resolved |
| Outdated contact component tests | Updated asynchronous API mocks | Resolved |

### 15. Test Data and Temporary File Cleanup

| Verification | Result |
|---|---|
| Remaining test contact records | 0 |
| Remaining test job applications | 0 |
| Temporary manual test administrator | Removed |
| Authorized administrator account | Preserved |
| Temporary development scripts | Removed |
| Temporary backup files | Removed |

### 16. Evidence References

| Evidence | Description |
|---|---|
| 99 | Administrator account security automated testing |
| 100 | Admin autofill correction build |
| 101 | Admin autofill visual verification |
| 102 | Initial ESLint failure |
| 103 | ESLint correction and successful retest |
| 104 | Initial regression test failure |
| 105 | Final frontend regression tests |
| 106 | Backend retention tests |
| 107 | Backend session store tests |
| 108 | Administrator authentication tests |
| 109 | Administrator data access tests |
| 110 | Administrator account security tests |
| 111 | Test database inspection |
| 112 | Test database cleanup |
| 113 | Temporary file cleanup |
| 114 | Final ESLint verification |
| 115 | Final production frontend build |

### 17. Outstanding Verification and Limitations

- Production deployment and live smoke testing remain pending.
- Production HTTPS, reverse proxy and secure cookie behaviour require verification.
- Persistent database storage, backup retention and restoration require verification.
- Production monitoring, logging and rollback procedures remain pending.
- Server-side validation against the actual job catalogue remains outstanding.
- Duplicate submission prevention has not been implemented.
- Footer backend-unavailable behaviour was verified using an automated mock; a dedicated browser failure test remains pending.
- Administrator mobile and tablet interaction testing requires further verification.
- Automatic dashboard refresh for newly expired records is not implemented.
- The separate Join Talent Pool form is outside the current integration scope.
- Resume email delivery and mailbox retention are not managed by the backend.
- Approved privacy and cookie policies remain outstanding.
- Clean installation compatibility with the tar dependency override requires verification.
- A comprehensive production security and load test has not been completed.

### 18. Updated Testing Checklist

- [x] Backend integration testing
- [x] API testing
- [x] SQLite3 database testing
- [x] Contact form submission testing
- [x] Footer form submission testing
- [x] Individual job application submission testing
- [x] 90-day retention testing
- [x] Administrator authentication testing
- [x] Administrator session testing
- [x] Administrator data access testing
- [x] Administrator credential management testing
- [x] Final frontend regression testing
- [x] Final backend regression testing
- [x] ESLint verification
- [x] Production frontend build verification
- [x] Test data cleanup
- [x] Temporary file cleanup
- [ ] Production deployment verification
- [ ] Live production smoke testing
- [ ] Production backup retention verification
- [ ] Comprehensive production security testing

### 19. Final Testing Conclusion

The SBA Website 2.0 contact enquiry, footer enquiry, individual job application, SQLite3 data retention and administrator portal implementations were successfully tested in the local environment.

The final regression execution recorded 24 passing frontend tests and 41 passing backend checks. ESLint completed without errors or warnings, and the production frontend build completed successfully.

Local implementation and regression verification are complete for the tested scope. Production readiness remains subject to deployment, security configuration and outstanding live-environment verification.


---

# Administrator Manual Deletion Testing

**Test Date:** 10 December 2026

**Environment:** Local development and preview

**Database:** SQLite3

**Overall Result:** PASS after retesting

## 1. Testing Objective

Verify that authenticated administrators can manually delete
contact enquiries and job applications without affecting
existing authentication, data retrieval, account management
or automatic 90-day retention functionality.

## 2. Functional Testing

| Test Scenario | Contact | Job Application |
|---|---|---|
| Dummy record submission | Pass | Pass |
| Record displayed in Admin Portal | Pass | Pass |
| Delete button available | Pass | Pass |
| Confirmation displayed | Pass | Pass |
| Cancellation preserves record | Pass | Pass |
| Confirmed deletion successful | Pass | Pass |
| Dashboard refresh and count update | Pass | Pass |
| SQLite3 record removal verified | Pass | Pass |

Result: 16/16 passed.

## 3. Security and Validation Testing

| Test Scenario | Expected Result | Actual Result |
|---|---|---|
| Unauthenticated contact deletion | HTTP 401 | Pass |
| Unauthenticated job deletion | HTTP 401 | Pass |
| Missing CSRF token - both endpoints | HTTP 403 | Pass |
| Invalid CSRF token - both endpoints | HTTP 403 | Pass |
| Alphabetic ID - both endpoints | HTTP 400 | Pass |
| Zero ID - both endpoints | HTTP 400 | Pass |
| Negative ID - both endpoints | HTTP 400 | Pass |
| Nonexistent ID - both endpoints | HTTP 404 | Pass |

Result: 14/14 passed.

## 4. Regression Testing

| Test Suite | Passed | Failed |
|---|---:|---:|
| Frontend unit tests | 24 | 0 |
| Automatic retention | 4 | 0 |
| Session management | 6 | 0 |
| Administrator authentication | 9 | 0 |
| Administrator data retrieval | 11 | 0 |
| Administrator account management | 11 | 0 |
| Total | 65 | 0 |

Frontend test files: 15/15 passed.

Frontend execution duration: 22.37 seconds.

## 5. Automated Administrator Deletion Testing

Test file: backend/tests/adminDelete.test.js

| Category | Passed |
|---|---:|
| Login and isolated dummy records | 2 |
| Authentication protection | 2 |
| CSRF protection | 4 |
| Invalid record ID validation | 6 |
| Record preservation | 1 |
| Contact deletion | 5 |
| Job application deletion | 4 |
| Dashboard and retention | 2 |
| Total | 26 |

Final retest result: 26/26 passed.

Dummy test records were cleaned up successfully.
The final test administrator session was logged out successfully.

## 6. Defect Identified and Corrected

Defect: Automated test logout cleanup returned HTTP 415.

Root cause: The test logout request omitted the JSON
Content-Type header and request body.

Correction: Added Content-Type: application/json and
an empty JSON request body to the logout request.

Retest: All 26 checks passed and logout cleanup completed.

Status: Resolved in the automated test script.

The session from the initial failed logout may remain
until expiration or invalidation.

## 7. Evidence Index

| Evidence | Description |
|---|---|
| 120 | Backend deletion API implementation |
| 121 | Frontend deletion API integration |
| 122 | Admin Dashboard deletion implementation |
| 123 | Build and ESLint verification |
| 124 | Contact dummy submission |
| 125 | Contact record displayed |
| 126 | Contact deletion confirmation |
| 127 | Contact deletion cancellation |
| 128 | Contact deletion success and dashboard update |
| 129 | Contact SQLite3 deletion verification |
| 130 | Job application dummy submission |
| 131 | Job application displayed |
| 132 | Job deletion confirmation |
| 133 | Job deletion cancellation |
| 134 | Job deletion success and dashboard update |
| 135 | Job SQLite3 deletion verification |
| 136 | Unauthenticated deletion rejection |
| 137 | CSRF protection verification |
| 138 | Invalid and nonexistent record ID validation |
| 139 | Frontend regression testing |
| 140 | Automatic retention regression testing |
| 141 | Administrator session regression testing |
| 142 | Administrator authentication regression testing |
| 143 | Administrator data retrieval regression testing |
| 144 | Administrator account management regression testing |
| 145 | Automated deletion testing final retest |
| 146 | Backend automated test configuration |

## 8. Final Testing Summary

| Testing Category | Passed |
|---|---:|
| Manual deletion functionality | 16 |
| Deletion API security | 14 |
| Frontend and backend regression | 65 |
| Automated deletion testing | 26 |
| Total | 121 |

Final passed checks: 121/121.

Unresolved failures within completed test checks: 0.

Final pass rate: 100%.

The total includes manual checks and automated checks
that cover some of the same functionality.

## 9. Pending Verification and Limitations

- Production deployment and live deletion verification.
- Dedicated deletion audit logging.
- Deleted-record recovery functionality is not implemented.
- Administrator role-based deletion permissions are not implemented.
- External backup and email retention verification.
- Deletion network failure and dashboard refresh failure testing.
- Combined backend npm test execution has not been verified
  as a single run; all six scripts passed individually.

## 10. Conclusion

Manual deletion of contact enquiries and job applications
has been implemented and verified in the local environment.

Authentication, CSRF protection, record ID validation,
database deletion, dashboard statistics and automatic
90-day retention passed the completed checks.

Production verification remains pending.



---

# HR Posts and Project Restructuring Verification

## Test Date

10 December 2026

## Automated Testing Results

| Test suite | Passed | Failed |
|---|---:|---:|
| Job source synchronization | 15 | 0 |
| HR Posts API | 25 | 0 |
| Job application validation | 18 | 0 |
| Concurrent vacancy operations | 12 | 0 |
| Total HR backend checks | 70 | 0 |
| Frontend regression | 24 | 0 |

HR backend suites were executed individually.
The combined test:jobs command has been configured.

## HR Functional Verification

- Vacancy creation and editing verified.
- Vacancy closure and reopening verified.
- Closed vacancies excluded from public Careers.
- Closed vacancy applications rejected.
- Existing applications preserved after closure.
- Website search connected to current vacancy data.
- Sitemap inclusion and exclusion verified.
- Source synchronization and conflict handling verified.
- Temporary integration records removed.

## Project Restructuring

The frontend and backend were separated into
dedicated directories within the same repository.

The original databases remained in backend/data.

Backend source synchronization and watcher paths
were updated to reference frontend/src/data/careers/jobs.js.

## Post-Restructuring Evidence Register

| Evidence | Verification | Result |
|---|---|---|
| 197 | Temporary script and backup cleanup | Pass |
| 198A | Frontend/backend restructuring | Pass |
| 198B | Directory and Git exclusion verification | Pass |
| 199A | Backend startup | Pass |
| 199B | Frontend startup | Pass |
| 199C | Source synchronization regression | 15/15 |
| 200 | Backend lint, frontend tests, sitemap and build | Pass |
| 201A | Admin dashboard and record counts | Pass |
| 201B | HR Posts dashboard | Pass |
| 202A | Automatic source synchronization | Pass |
| 202B | Original vacancy restoration | Pass |
| 202C | Temporary file cleanup | Pass |
| 202D | Original source content comparison | Pass |

## Final Regression Results

- Frontend test files: 15/15 passed.
- Frontend tests: 24/24 passed.
- Test duration: 39.47 seconds.
- Synchronization tests: 15/15 passed.
- Backend lint: No reported errors.
- Production build: Successful.
- Build duration: 3.58 seconds.
- Modules transformed: 2216.
- Sitemap URLs: 30.

## Final Database Verification

| Metric | Final result |
|---|---:|
| Total job roles | 5 |
| Active job roles | 5 |
| Closed jobs | 0 |
| Available openings | 8 |
| Contact enquiries | 2 |
| Job applications | 1 |
| Personal record retention days | 90 |

Automatic synchronization was verified by changing
available openings from eight to nine and restoring
them to eight without restarting the backend.

Original Careers source content was verified against
Git while ignoring Windows line-ending differences.

## Remaining Verification

- Final frontend lint completion confirmation.
- HR mobile and tablet interaction testing.
- Additional backend outage and recovery testing.
- Dynamic vacancy filter testing.
- Clean dependency installation verification.
- Combined backend test suite execution.
- Production sitemap automation.
- Production deployment and smoke testing.
- Talent Pool backend integration.

Historical test results remain valid for their
recorded test environments. Older frontend paths
must now be prefixed with frontend/.


---

# Archived document: WEBSITE_QA_TEST_REPORT.md

# SBA Website QA Test Report

## Test Run Summary

| Field | Value |
|---|---|
| Date and time | 2026-09-08 ~10:55 IST |
| Branch/commit | `main` / `b63e96f` |
| Framework | React 19 + Vite 8 + React Router 7 + Tailwind CSS 4 |
| Package manager | npm (`package-lock.json` present) |
| Test environment | Local codebase inspection + `npm run build` |
| Browser automation | Not available (no Playwright/Cypress; no MCP browser tools in this run) |
| Overall result | FAIL |
| Release recommendation | READY WITH MINOR FIXES |

## Executive Summary

- Total test cases: **148**
- PASS: **71**
- FAIL: **16**
- BLOCKED: **8**
- NOT TESTED: **53**
- Critical issues: **0**
- High issues: **4**
- Short factual summary of readiness: Production **build succeeds**. Router and content sources for core, industries, solutions, careers, and insights are present and internally consistent. **No browser/visual/responsive run was executed**, so those suites are NOT TESTED. Confirmed high defects: SPA catch-all treats unknown URLs as Home; header Search submits nothing; contact/careers success copy claims delivery/receipt while backends are stubs; contact enquiry logs PII to `console.info`.

## Commands and Results

| Command | Purpose | Exit Code | Status | Key Output |
|---|---|---:|---|---|
| `npm run build` | Production Vite build | 0 | PASS | Built in 17.34s. Chunk `index-CAg202AT.js` 912 kB (warning: >500 kB). No compile errors. |
| `npm run lint` | Lint | — | NOT TESTED | Script does not exist in `package.json`. |
| `npm run typecheck` | TypeScript check | — | NOT TESTED | Project is JS (`src/**/*.jsx`); no typecheck script. |
| `npm test` / `npm run test:e2e` | Unit / E2E | — | NOT TESTED | No test runner or e2e scripts in `package.json`. |

## Route Inventory

Evidence: `src/App.jsx` plus `jobs.js`, `insights/content.js`, `industriesContent.js`, `data/solutions/index.js`. Client render/console/images in a live browser: **NOT TESTED**.

| Route | Page Type | Loads | Main CTA | Images | Console | Status | Notes |
|---|---|---|---|---|---|---|---|
| `/` | Home | Code: HomeV2 | Header Let’s Connect; hero Explore… | Code: capability + insight assets | NOT TESTED | PASS | Router maps to `HomeV2`. Title set in `useEffect`, not `usePageMeta`. |
| `/home-v2` | Home alias | Code: HomeV2 | Same | Same | NOT TESTED | PASS | Duplicate of `/`. |
| `/about` | About | Code: AboutPage | Let’s Connect | Code: leadership photos | NOT TESTED | PASS | Title in `useEffect` only. |
| `/contact` | Contact | Code: ContactPage | Let’s Connect → `#enquiry` | Hero motion | NOT TESTED | PASS | Footer `hideContactForm`. |
| `/careers` | Careers | Code: CareersPage | View Open Roles / Life at SBA | careers-hero + life-at-sba imports | NOT TESTED | PASS | Meta via `usePageMeta`. |
| `/insights` | Insights (blogs) | Code: InsightsPage | Topic filters | insights-hero + thumbs | NOT TESTED | PASS | `getPublishedBlogs()` only. |
| `/case-studies` | Case studies | Code: CaseStudiesPage | Industry filters | case-studies-hero | NOT TESTED | PASS | Case studies only. |
| `/industries` | Industries overview | Code: IndustriesOverviewPage | Let’s Connect | public industry PNGs | NOT TESTED | PASS | |
| `/industries/bfsi` | Industry | Code: getIndustryBySlug | Let’s Connect `#contact` | `/images/industries/bfsi-hero.png` exists | NOT TESTED | PASS | |
| `/industries/manufacturing` | Industry | Code | Let’s Connect | manufacturing-hero.png exists | NOT TESTED | PASS | |
| `/industries/it-ites` | Industry | Code | Let’s Connect | it-ites-hero.png exists | NOT TESTED | PASS | |
| `/industries/diversified-enterprises` | Industry | Code | Let’s Connect | diversified-enterprises-hero.png exists | NOT TESTED | PASS | |
| `/industries/unknown` | Industry 404 UI | Code: “Industry not found” | Back to Industries | n/a | NOT TESTED | PASS | Dedicated not-found UI (not Home). |
| `/solutions/modernize-the-core` | Solution | Code: getSolutionBySlug | Let’s Connect `#contact` | imported hero PNG | NOT TESTED | PASS | SEO title/description in data. |
| `/solutions/protect-and-recover` | Solution | Code | Let’s Connect | imported hero | NOT TESTED | PASS | |
| `/solutions/make-data-actionable` | Solution | Code | Let’s Connect | imported hero | NOT TESTED | PASS | |
| `/solutions/build-and-connect` | Solution | Code | Let’s Connect | imported hero | NOT TESTED | PASS | |
| `/solutions/operate-with-assurance` | Solution | Code | Let’s Connect | imported hero | NOT TESTED | PASS | |
| `/solutions/accelerate-business-ai` | Solution | Code | Let’s Connect | imported hero | NOT TESTED | PASS | |
| `/solutions/unknown` | Solution 404 UI | Code: “Solution not found” | Back to Home | n/a | NOT TESTED | PASS | |
| `/careers/technical-support-engineer-security-av` | Job | Code: getJobBySlug | href `#apply` | n/a | NOT TESTED | PASS | |
| `/careers/technical-support-engineer-data-center` | Job | Code | `#apply` | n/a | NOT TESTED | PASS | |
| `/careers/technical-support-engineer-desktop-support` | Job | Code | `#apply` | n/a | NOT TESTED | PASS | |
| `/careers/accounts-assistant` | Job | Code | `#apply` | n/a | NOT TESTED | PASS | |
| `/careers/software-engineer-intern` | Job | Code | `#apply` | n/a | NOT TESTED | PASS | |
| `/insights/air-gapped-openshift-for-ai` | Insight detail | Code | Talk to an expert | thumbnail/hero mapped | NOT TESTED | PASS | |
| `/insights/one-pane-of-glass-unified-observability` | Insight detail | Code | Talk to an expert | mapped | NOT TESTED | PASS | |
| `/insights/detect-early-recover-clean` | Insight detail | Code | Talk to an expert | mapped | NOT TESTED | PASS | |
| `/insights/one-platform-three-workloads` | Insight detail | Code | Talk to an expert | mapped | NOT TESTED | PASS | |
| `/insights/two-employee-types-one-login` | Blog detail | Code | Get in touch | insights-hero asset | NOT TESTED | PASS | |
| `/insights/why-every-enterprise-deploying-ai-needs-a-red-team` | Blog detail | Code | Get in touch | ai-automation.png | NOT TESTED | PASS | |
| `/insights/shadow-ai-invisible-risk` | Blog detail | Code | Get in touch | data-analytics.png | NOT TESTED | PASS | |
| Unknown path e.g. `/this-page-does-not-exist` | Catch-all | Code: HomeV2 | Home CTAs | Home | NOT TESTED | FAIL | `path="*"` renders Home. No HTTP 404 page. Deep-link reload depends on host SPA fallback — NOT TESTED. |

## CTA and Navigation Audit

| ID | Source Route | Element Label | Type | Intended Destination | Actual Result | Status | Severity | Notes |
|---|---|---|---|---|---|---|---|---|
| C01 | Global | Logo | internal | `/` | `<a href="/">` in Header | PASS | — | Code inspection. |
| C02 | Global | About | internal | `/about` | Header link | PASS | — | |
| C03 | Global | Solutions dropdown | internal | six `/solutions/...` paths | Header `CAPABILITIES` | PASS | — | |
| C04 | Global | Industries dropdown | internal | `/industries` + 4 sectors | `INDUSTRY_NAV` | PASS | — | Order: Overview, BFSI, IT/ITES, Manufacturing, Diversified Enterprises. |
| C05 | Global | Insights dropdown | internal | `/case-studies`, `/insights` | `INSIGHTS_MENU` | PASS | — | |
| C06 | Global | Careers | internal | `/careers` | Header | PASS | — | |
| C07 | Global | Contact | internal | `/contact` | Header | PASS | — | |
| C08 | Global | Let’s Connect | scroll/nav | `#contact` or `/contact` then form | `scrollToContactForm()` | PASS | — | Contact page uses `#enquiry`. Click in browser NOT TESTED. |
| C09 | Global | Search | search | none | `handleSearch` preventDefault, no navigate | FAIL | HIGH | Icon opens field; submit does not search. |
| C10 | Home | Join the SBA Team | internal | `/careers` | `CareersBanner` Link | PASS | — | |
| C11 | Home | Insight cards | internal | `/insights/[slug]` | `getPublishedInsights()` | PASS | — | Not generic topic cards. |
| C12 | Home | View All Insights → | internal | `/insights` | Link | PASS | — | |
| C13 | Solution heroes | Schedule an Architecture Review (etc.) | CTA | form anchors | **Not in data** | FAIL | MEDIUM | All six solutions use primary CTA **Let’s Connect** → `#contact`. Spec labels not implemented. |
| C14 | Solution heroes | Download … Brief | download | file | `secondaryCta: null` | PASS | — | No deceptive download CTA. |
| C15 | Industry detail | LET’S CONNECT | hash | `#contact` | `primaryCta`; `secondaryCta` null on detail heroes | PASS | — | Code. Scroll NOT TESTED. |
| C16 | Careers hero | View Open Roles | anchor | `#open-roles` | `scrollToSection` | PASS | — | Browser scroll NOT TESTED. |
| C17 | Careers hero | Learn about life at SBA | anchor | `#life-at-sba` | `scrollToSection` | PASS | — | |
| C18 | Careers | View Role | internal | `/careers/[slug]` | Link | PASS | — | |
| C19 | Job detail | Apply | anchor | `#apply` | `href="#apply"` | PASS | — | |
| C20 | Job / apply | mailto:hr@sbainfo.in | mailto | HR inbox | **Removed** from UI | FAIL | LOW | Stakeholder asked form-only; QA checklist still expected mailto. |
| C21 | Footer | Protect & Recover | hash | `/#protect-and-recover` | Home section `id="protect-and-recover"` exists on capability blocks | PASS | — | Hash scroll on Home NOT TESTED. |
| C22 | Footer | Operate with Assurance | hash | `/#engineered-for-your-industry` | Capability `id` matches | PASS | — | Label vs id mismatch is historical but target exists. |
| C23 | Footer | Modernize the Core | internal | `/solutions/modernize-the-core` | Direct solution URL | PASS | — | Other footer solutions use home hashes, not solution routes. |
| C24 | About / Video heroes | Let’s Connect | internal | `/#capabilities` | AboutHero, VideoHero | PASS | — | Goes to home capabilities, not contact form. |

## Anchor and Scroll-Spy Audit

| Route | Nav Label | Target ID | Scroll Result | Active State Result | Status | Notes |
|---|---|---|---|---|---|---|
| `/industries/*` | Overview | `overview` | Code: IndustryHero `id="overview"` | `aria-current="location"` in subnav | NOT TESTED | IDs exist. Scroll/spy behavior needs browser. |
| `/industries/*` | Industry Challenges | `industry-challenges` | ID on `IndustryChallengeSection` | same | NOT TESTED | |
| `/industries/*` | Solution Areas | `solution-areas` | BFSI: `BfsiOperationsPillars`; others: `IndustryOperationsPillars` | spy includes this id | NOT TESTED | Duplicate-ID risk if both solution-areas components mounted — **not** both mounted (slug branch). |
| `/industries/*` | Use Cases | `use-cases` | `IndustryUseCaseGrid` | | NOT TESTED | |
| `/industries/*` | Why SBA | `why-sba` | `IndustryWhySBA` | | NOT TESTED | |
| `/industries/*` | Let’s Connect | `talk-to-an-expert` | `IndustryCTA` | | NOT TESTED | Footer also `#contact`. |
| All 6 solutions | Subnav labels | per `solution.anchors` | Components assign matching section ids | SolutionSubNav | NOT TESTED | Code IDs aligned; spy/overlap NOT TESTED. |

## Content Verification

| Page/Route | Expected Content or Count | Actual Result | Status | Notes |
|---|---|---|---|---|
| Careers openings | 5 named roles | 5 in `JOBS`, all `status: Open` | PASS | Titles match list. |
| Careers departments | Technical / Finance/Accounts | Filter compares exact strings; grid no longer `ScrollStagger` | PASS | Filter logic code-verified after prior opacity bug fix. Browser NOT TESTED. |
| Insights master | 4 CS + 3 blogs | 7 records, `status: published` | PASS | |
| `/insights` | Blogs only | `getPublishedBlogs()` | PASS | |
| `/case-studies` | Case studies only | `getPublishedCaseStudies()` | PASS | |
| Home insights | Real records | `getPublishedInsights()` | PASS | Sorted by `publishDate` desc. |
| Solution pain cards | 3 per page | `overview.cards` length 3 in all six files | PASS | Counted in source. |
| Solution pillars | 3 pillars × 3 capabilities | Inspected modernize, make-data, protect pattern | PASS | Same structure across files. |
| Solution proof | 4 scenarios | `capabilities.scenarios` length 4 | PASS | |
| Solution journey | 4 steps | modernize `journey.steps` 4; make-data `blueprint.stages` 4 | PASS | |
| Connected offerings | 3 cards | modernize `offerings` **4**; protect **4** | FAIL | Spec asked 3. Extra cards include `href: null` (non-links). |
| Industry detail hero CTA | Exactly one | `secondaryCta` null on detail heroes | PASS | Overview page still has secondary Let’s Connect. |
| Solution hero CTA labels | Schedule … Workshop/Review | Actual: Let’s Connect | FAIL | Product data differs from QA expected labels. |
| Life at SBA | 5 photos | 5 imports; photo 02 is 680×304 | FAIL | LOW: documented lower resolution vs 1600×1200 set. |

## Image and Asset Audit

| Route/Component | Asset/Visual | Result | Status | Severity | Notes |
|---|---|---|---|---|---|
| Industry heroes | `/images/industries/*-hero.png` | 4 files exist in `public/` | PASS | — | Paths match `industryHeroPng()`. |
| Solution heroes | `src/assets/images/solutions/*-hero.png` | Imported; present in build output | PASS | — | |
| Careers hero | `careers-hero.png` | Build emitted hashed asset | PASS | — | |
| Insights/CS heroes | insights-hero, case-studies-hero | Build emitted | PASS | — | |
| Home insight thumbs | `public/images/insights/*.png` | 6 files exist | PASS | — | Identity blog uses imported listing-hero asset. |
| Life at SBA 02 | `life-at-sba-02.jpg` | 108 kB vs multi-MB PNGs | FAIL | LOW | Possible softness at large card size. |
| Capability icons | `public/images/icons/*.png` | 6 files match `BADGE_ICONS` | PASS | — | |
| Home capability slides | `import.meta.glob` capabilities folder | Build included large PNGs | PASS | — | `imageZoom` up to 1.72 on Make Data Actionable — visual QA NOT TESTED. |
| Insight detail heroes | record `heroImage` | Mapped per slug | PASS | — | Same file often used for thumb + hero (topic-matched public PNGs). |
| Alt text | heroes / cards / decorative | Mix of descriptive alts; some `alt=""` + `aria-hidden` | PASS | — | Baseline only. Decorative join-team image empty alt. |
| Rendered 404 images | live network | — | NOT TESTED | — | No browser. |

## Forms Audit

| Form/Route | Test Case | Expected Result | Actual Result | Status | Severity | Notes |
|---|---|---|---|---|---|---|
| Job apply | Empty required fields | Errors | `validate()` requires name, email, mobile, location, experience, LinkedIn URL, resume, consent | PASS | — | Code path. |
| Job apply | Invalid email | Reject | regex in `validate()` | PASS | — | |
| Job apply | Consent required | Reject | `if (!form.consent)` | PASS | — | |
| Job apply | Resume required | Reject | `if (!resumeFile)` | PASS | — | |
| Job apply | Type PDF/DOC/DOCX | Accept UI | `ACCEPT_ATTR` + extension check | PASS | — | MIME not sniffed. |
| Job apply | >5 MB | Reject | `MAX_RESUME_BYTES` | PASS | — | |
| Job apply | Show filename/size | Display | `formatFileSize` | PASS | — | |
| Job apply | Remove resume | Clears | `clearResume` | PASS | — | |
| Job apply | Job title shown | Prefilled | “Applying for: {job.title}” | PASS | — | |
| Job apply | Exact success copy from this QA brief | Email-to-HR message | Actual: “Thank you for applying. We have received your application…” | FAIL | HIGH | Does not match brief; also **false receipt** (stub does not transmit). |
| Job apply | No upload/API | No network | `submitJobApplication` returns local promise | PASS | — | Intentionally no backend. |
| Job apply | Backend delivery | Email/HR | Stub `pending_backend` | BLOCKED | — | Deferred by design. |
| Footer Let’s Connect | Required/email | Client validation | `ContactSection` status `sent` without fetch | PASS | — | Validation code exists. |
| Footer Let’s Connect | Honest pending backend | Must not claim delivery | “Thank you! We'll be in touch.” + “captured for this preview.” | FAIL | MEDIUM | Preview note exists; “we’ll be in touch” overclaims. |
| Contact enquiry | Required/email | Client validation | Form validators present | PASS | — | |
| Contact enquiry | Honest pending | No false start | “Your conversation with SBA has started.” | FAIL | HIGH | `console.info('[SBA Contact enquiry]', payload)` then timeout; no API. |
| Contact enquiry | External submit | Do not send | No `fetch` | PASS | — | Did not submit live data. |
| Talent pool (Careers) | Backend | Pool storage | Hint: backend not connected; link to Contact | PASS | — | Honest copy. |

## Responsive QA

| Route/Page Group | Viewport | Test Case | Result | Status | Notes |
|---|---:|---|---|---|---|
| All major groups | 390 | Overflow, nav, CTAs, heroes | Not executed | NOT TESTED | No browser. CSS has `sm`/`lg` breakpoints and hero `svh` rules. |
| All | 768 | Same | — | NOT TESTED | |
| All | 1024 | Same | — | NOT TESTED | |
| All | 1366 | Same | — | NOT TESTED | |
| All | 1440 | Same | — | NOT TESTED | |
| All | 1920 | Same | — | NOT TESTED | |
| All | 200% zoom | Main actions usable | — | NOT TESTED | |

## Accessibility Baseline

Development baseline only. **Not a WCAG certification.**

| ID | Route/Component | Test Case | Result | Status | Severity | Notes |
|---|---|---|---|---|---|---|
| A01 | Home | One H1 | HeroCarousel uses `<h1>` per slide in markup | FAIL | MEDIUM | Multiple H1s likely in DOM. |
| A02 | Careers / Insights / CS / jobs / articles | One H1 | Single `h1` in page source | PASS | — | |
| A03 | About / Contact | One H1 | AboutHero/ContactHero headings | NOT TESTED | — | Confirm in browser. |
| A04 | Job form | Labels | `htmlFor` + ids | PASS | — | |
| A05 | Contact forms | Labels | Present | PASS | — | Code. |
| A06 | Header menus | Keyboard / Escape | Mouse enter/leave + click; Escape not verified for all | NOT TESTED | — | |
| A07 | Search | Accessible name | `aria-label="Search"` | PASS | — | Behavior still broken (C09). |
| A08 | Mobile drawer | Focus trap | Menu state exists | NOT TESTED | — | |
| A09 | Carousels | Accessible names | Prev/Next aria-labels on Insights + Life at SBA | PASS | — | |
| A10 | Industry subnav | aria-current | `aria-current={isActive ? 'location'}` | PASS | — | |
| A11 | Clickable divs | Semantic links | Solution connected `href: null` uses `<div>` | PASS | — | Not clickable. |
| A12 | Reduced motion | Framer `useReducedMotion` | Used in several components | PASS | — | Incomplete site-wide audit. |
| A13 | Focus visible | Red outline classes | Many `focus-visible:outline-primary-red` | PASS | — | Visual check NOT TESTED. |
| A14 | Contrast | White/55 on black | Likely OK for body; 0.45/0.55 opacity | NOT TESTED | — | No contrast tool run. |

## SEO and Metadata Audit

| Route/Page Type | Test Case | Result | Status | Severity | Notes |
|---|---|---|---|---|---|
| Six solutions | Unique title + description | `seoTitle` / `metaDescription` + `usePageMeta` | PASS | — | |
| Careers listing | Unique meta | CareersPage `usePageMeta` | PASS | — | |
| Insights / Case Studies | Unique meta | Each listing `usePageMeta` | PASS | — | |
| Insight detail | Record meta | `item.metaTitle` / `metaDescription` | PASS | — | |
| Insight detail | Article JSON-LD | `@type: Article` | PASS | — | |
| Job pages | JobPosting schema | Not implemented | PASS | — | Spec: do not add incomplete JobPosting. |
| Home | Unique description | Title only in `useEffect`; no meta description | FAIL | MEDIUM | |
| About / Contact | Unique description | Title only | FAIL | MEDIUM | |
| Catch-all | Indexing unknown URLs | Unknown paths render Home with Home title | FAIL | HIGH | Duplicate home content at arbitrary URLs. |
| noindex | Accidental noindex | No robots noindex found in app meta helper | PASS | — | |
| Duplicate titles | Global fallback | Default “SBA Info Solutions” on cleanup | PASS | — | |

## Console and Network Audit

| Route | Issue | Evidence | Status | Severity | Recommended Fix |
|---|---|---|---|---|---|
| `/contact` enquiry | PII logged | `console.info('[SBA Contact enquiry]', payload)` includes form fields and filename | FAIL | MEDIUM | Remove logging of applicant payload. |
| All | Runtime console | No browser session | NOT TESTED | — | Run DevTools on preview. |
| All | Image/font 404 | Build succeeded; live 404s unknown | NOT TESTED | — | Network panel on preview. |
| Frontend secrets | API keys in src | No secrets found in grep | PASS | — | Baseline only. |

## Confirmed Defects

### Critical

No confirmed issues found.

### High

- **D-H1** `*` catch-all — Unknown URLs render Home instead of a 404. — Add a dedicated Not Found page; keep `*` for that component. Configure host SPA fallback for deep links.
- **D-H2** Header Search — Submit does not query or navigate. — Implement search or hide the control until ready.
- **D-H3** `/careers/:slug` apply success — Copy claims the application was received; stub does not send data. Also mismatches the QA-specified HR email message. — Use honest pending-backend copy for approval builds, or connect backend before public launch.
- **D-H4** `/contact` enquiry success — “Your conversation with SBA has started” with no API. — Align success copy with frontend-only/pending backend.

### Medium

- **D-M1** Home/About/Contact — Missing `usePageMeta` descriptions (Home/About/Contact). — Add unique meta descriptions.
- **D-M2** Home hero carousel — Likely multiple `h1` elements. — One page-level H1; slides as H2.
- **D-M3** Contact enquiry — `console.info` of full payload. — Delete or gate behind non-production.
- **D-M4** Footer vs Solutions — Five of six footer solution links are Home hashes, not `/solutions/...` (except Modernize). — Point footer items at solution routes if that is the intended IA.
- **D-M5** Connected offerings count — 4 cards on some solution pages vs expected 3; some are non-links (`href: null`). — Confirm with stakeholders; not auto-fixed.
- **D-M6** Solution hero CTA labels — Implemented as Let’s Connect, not “Schedule an Architecture Review” family. — Confirm approved live copy.
- **D-M7** Duplicate `id="capabilities"` — Home `HeroCarousel` `sectionId="capabilities"` and `CapabilitiesGrid` also uses `id="capabilities"`. — Unique IDs.
- **D-M8** Insights topic filter — Blogs have no “Modernization” topic; selecting it can empty `/insights`. — Hide unused topic chips or keep empty-state copy (already has empty message).

### Low

- **D-L1** Job apply mailto — Removed per product request; QA checklist still expected `mailto:hr@sbainfo.in`. — Update the checklist or restore a questions-only mailto.
- **D-L2** Life at SBA photo 02 — 680×304 vs 1600×1200 siblings. — Replace with a matching high-res asset.
- **D-L3** Build chunk size — JS bundle >500 kB warning. — Code-split later; not launch-blocking for this audit.
- **D-L4** About/Video “Let’s Connect” → `/#capabilities` not contact. — Confirm CTA intent.

## Blocked and Not Tested

| ID | Area | Status | Why It Could Not Be Tested | What Is Needed |
|---|---|---|---|---|
| B01 | Browser visual QA | NOT TESTED | No Playwright/Cypress/MCP browser | Local `npm run dev` + manual or Playwright |
| B02 | Responsive 390–1920 | NOT TESTED | Same | Device/DevTools pass |
| B03 | Scroll-spy / sticky overlap | NOT TESTED | Requires scrolling in browser | Manual on four industry + six solution pages |
| B04 | Keyboard/mobile menu | NOT TESTED | Requires browser | Keyboard + phone check |
| B05 | Live console/network | NOT TESTED | No runtime session | Chrome DevTools on preview |
| B06 | Careers backend email/upload | BLOCKED | Stub by design | Secure multipart API + HR notify |
| B07 | Contact/footer form delivery | BLOCKED | Client-only success | Same backend as contact |
| B08 | External email delivery | BLOCKED | Must not send test PII | Staging mailbox after backend |
| B09 | Lint / unit / e2e | NOT TESTED | Scripts not in package.json | Add ESLint/Vitest/Playwright if required |
| B10 | Deep-link reload on host | NOT TESTED | Depends on nginx/Netlify/IIS SPA fallback | Deploy preview |

## Pre-Launch Checklist

- [x] Production build passes
- [ ] All primary routes load *(code yes; browser not run)*
- [ ] All primary CTAs work *(code mostly; Search fails; Schedule-* labels absent)*
- [ ] All anchor links work *(IDs exist; scroll not run)*
- [ ] No broken image requests *(files exist; network not run)*
- [x] Careers form frontend validation works *(code)*
- [x] Backend email/upload integration is intentionally pending
- [ ] No false form submission claims *(FAIL today)*
- [ ] Mobile navigation works *(NOT TESTED)*
- [ ] No horizontal overflow at required viewports *(NOT TESTED)*
- [ ] No high or critical unresolved issues *(4 high open)*
- [ ] SEO metadata reviewed *(Home/About/Contact gaps; catch-all SEO)*
- [ ] Accessibility baseline reviewed *(H1/search gaps)*
- [ ] Final stakeholder visual approval completed

## Passed test cases (code-verified)

Build; six solution data modules registered; four industry slugs + public heroes; five jobs; seven insights with thumbs; blogs-only Insights listing; case-studies-only listing; Home carousel from master records; job form validation rules; no download-brief 404; industry detail single primary CTA; Article JSON-LD on insight details; no JobPosting claim; logo/nav destinations exist; CareersBanner → `/careers`.

## Final Recommendation

**READY WITH MINOR FIXES**

The production build is green and the information architecture (routes, jobs, insights, industries, solutions) is coherent in source. This is **not** READY FOR RELEASE until: (1) form success states stop claiming receipt/conversation without a backend, (2) Search is implemented or removed, (3) unknown URLs do not silently show Home, and (4) a real browser pass covers responsive, scroll-spy, and console/network.

Report file path: `WEBSITE_QA_TEST_REPORT.md`


---

# Archived document: WEBSITE_QA_TEST_REPORT_V2.md

# SBA Website QA Test Report — V2

## Test Run Summary

| Field | Value |
|---|---|
| Date and time | 2026-09-08 ~11:45 IST |
| Branch/commit | `main` / `b63e96f` (working tree includes uncommitted remediation) |
| Framework | React 19 + Vite 8 + React Router 7 + Tailwind CSS 4 |
| Package manager | npm (`package-lock.json` present) |
| Test environment | Local codebase inspection + `npm run build` (Vite 8.2.1, exit 0) |
| Browser automation | Unavailable — no Playwright/Cypress, no MCP browser tools in this run |
| Overall result | BLOCKED |
| Release recommendation | READY WITH MINOR FIXES |

Overall is **BLOCKED**, not PASS: original in-scope code defects were remediated and the production build succeeded, but browser/responsive/console/network suites were not executed, and form delivery backends remain intentionally deferred.

## V1-to-V2 Remediation Summary

| Original ID | Original Issue | Root Cause | Change Made | Retest Evidence | V2 Status |
|---|---|---|---|---|---|
| D-H1 | `path="*"` rendered `HomeV2` | Catch-all aliased unknown URLs to Home | Added `NotFoundPage`; `App.jsx` `*` → `NotFoundPage`. `/` and `/home-v2` unchanged. No redirect to `/`. Title “Page Not Found \| SBA Info Solutions”. | Source: `src/pages/NotFoundPage.jsx`, `src/App.jsx`. Browser render NOT TESTED. Host SPA fallback NOT TESTED. | PASS |
| D-H2 | Header search submitted nothing | `handleSearch` only `preventDefault` | Local `searchSite()` over solutions, industries, jobs, published insights; `/search?q=`; labelled inputs; Escape closes desktop field. | Source: `Header.jsx`, `siteSearch.js`, `SearchPage.jsx`. Empty copy: `No results found for “[query]”.` Live submit NOT TESTED. | PASS |
| D-H3 | Apply success claimed receipt | Stub + false copy | Exact pending copy; visible `mailto:hr@sbainfo.in` with subject `Application — [job title]`; job title remains visible; validation unchanged; no storage of applicant data. | Source: `JobApplicationForm.jsx`, `submitJobApplication.js`. Delivery BLOCKED (separate). | PASS |
| D-H4 | Contact claimed conversation started | Client timeout + false heading | Removed false success; honest pending copy; `mailto:hr@sbainfo.in` (only public email in use). Footer `ContactSection` no longer says “we’ll be in touch” / “captured”. No API. | Source: `ContactEnquiryForm.jsx`, `ContactSection.jsx`. | PASS |
| D-M1 | Home/About/Contact no unique description | Title-only `useEffect` | `usePageMeta` with specified titles/descriptions. Solution/Careers/Insights/CS/detail meta not changed. | Source: `HomeV2.jsx`, `AboutPage.jsx`, `ContactPage.jsx`. Document head in browser NOT TESTED. | PASS |
| D-M2 | Multiple Home H1s | Full-bleed used `h1` per slide; split was all `h2` (zero page H1) | First capability slide is `h1`; other slides `h2` with same classes. | Source: `HeroCarousel.jsx`. Live `querySelectorAll('h1')` NOT TESTED. | PASS |
| D-M3 | Contact `console.info` of payload | Debug log of form fields | Removed payload logging and unused payload object. Left `main.jsx` THREE.Clock warn filter. | Repo grep: no `[SBA Contact enquiry]`. Runtime console NOT TESTED. | PASS |
| D-M4 | Five footer Solutions were Home hashes | Footer `SOLUTIONS` array | All six footer Solution items use `/solutions/...` `Link`s. Labels unchanged. | Source: `Footer.jsx`. Routes exist in `data/solutions/index.js`. Click NOT TESTED. | PASS |
| D-M5 | 4 connected cards / `href: null` | Extra unapproved offerings; UI overwrote from catalog of 5 | Exactly 3 cards per solution; approved sets; Ethana label on Protect page; all remaining cards have real hrefs. | Source: six `whySba.offerings` arrays (length 3). Render NOT TESTED. | PASS |
| D-M6 | Generic “Let’s Connect” on solution heroes | `primaryCta` href `#contact` | Approved labels + hashes; `ctaSectionId()` already unique per template; existing `.solution-detail-page section[id]` `scroll-margin-top`. Industry heroes still Let’s Connect. Header CTA unchanged. | Source: six solution `hero.primaryCta` objects + `SolutionArchitectCta` `id`. Click/scroll NOT TESTED. | PASS |
| D-M7 | Duplicate `#capabilities` | Unused `CapabilitiesGrid` + live `CapabilityCarousel` | Live Home target remains carousel `sectionId="capabilities"`. Unused grid renamed `capabilities-grid`. Solution pages still use `#capabilities` for proof (different document). | Grep: Home grid no longer `id="capabilities"`. `querySelectorAll` in browser NOT TESTED. | PASS |
| D-M8 | Insights “Modernization” chip with no blogs | `INSIGHT_TOPICS` included case-study-only topic | Chips computed from published blogs only; invalid `?topic=` replaced with All. No invented blog. | Source: `InsightsPage.jsx`. Query/back-forward NOT TESTED. | PASS |
| D-L1 | Missing careers mailto | Form-only UI | Same as D-H3: visible `hr@sbainfo.in` mailto, job-specific subject, no attach claim. | Source: `JobApplicationForm.jsx`. | PASS |
| D-L2 | 680×304 Life at SBA photo | `life-at-sba-02.jpg` in active array | Excluded from `lifeAtSbaPhotos`; four 1600×1200 PNGs remain. File not deleted. CSS unchanged (max-width 620px, 4/3, cover). | Source: `lifeAtSbaPhotos.js`. Build output has 01/03/04/05, not 02. Intrinsic check in browser NOT TESTED. | PASS |
| D-L3 | Main JS >500 kB warning | Single large route bundle | Route-level `React.lazy` + `Suspense` (“Loading”). Header/Footer stay inside pages. | `npm run build` exit 0. Main `index-DAsZeHV6.js` **234.62 kB**; no >500 kB JS warning. V1 was 912 kB `index-CAg202AT.js`. | PASS |
| D-L4 | About/Video Let’s Connect → `/#capabilities` | Secondary/primary CTAs scrolled home capabilities | AboutHero, AboutFinalCta, VideoHero, unused `Hero.jsx` Let’s Connect → `/contact#enquiry`. Contact page scrolls `#enquiry` when hash present. Header Let’s Connect unchanged. | Source files above + `ContactPage.jsx`. Route/anchor in browser NOT TESTED. | PASS |

## Test Execution Summary

- Total test cases: **149**
- PASS: **88**
- FAIL: **0**
- BLOCKED: **8**
- NOT TESTED: **53**
- Critical issues: **0**
- High issues: **0**
- Medium issues: **0**
- Low issues: **0**

Counts: 88 + 0 + 8 + 53 = 149.  
V1 was 148 (71 / 16 / 8 / 53). V2 converts the 16 FAILs to PASS and adds `/search` as one PASS case. The 53 NOT TESTED browser/tooling cases were **not** reclassified as PASS. The 8 BLOCKED backend/email cases remain BLOCKED.

## Commands and Results

| Command | Purpose | Exit Code | Status | Key Output |
|---|---|---:|---|---|
| `npm run build` | Production Vite build | 0 | PASS | Built in 16.02s. Largest JS: `index-DAsZeHV6.js` 234.62 kB; `usePageMeta-Dxir5ffh.js` 177.81 kB; `HomeV2-MPqWCNGA.js` 164.32 kB. No 500 kB chunk warning. |
| `npm run lint` | Lint | — | NOT TESTED | No `lint` script in `package.json`. No ESLint package added. |
| `npm run typecheck` | Typecheck | — | NOT TESTED | JavaScript app; no typecheck script. |
| `npm test` | Unit / E2E | — | NOT TESTED | No test runner in `package.json`. None installed solely for this report. |

## Route Inventory

Evidence: `src/App.jsx` plus data modules. Live browser load/console/images: **NOT TESTED**. Host must still serve `index.html` for client deep links; the app now renders `NotFoundPage` for unmatched paths. That host behavior was **not** tested on a deployed preview.

| Route | Page Type | Render/Load Result | Main CTA Result | Asset Result | Console Result | Status | Notes |
|---|---|---|---|---|---|---|---|
| `/` | Home | Code: lazy `HomeV2` | Header Let’s Connect; hero Explore | Capability + insight assets in build | NOT TESTED | PASS | `usePageMeta` title + description. |
| `/home-v2` | Home alias | Same | Same | Same | NOT TESTED | PASS | Unchanged mapping. |
| `/about` | About | Code: `AboutPage` | Let’s Connect → `/contact#enquiry` | Leadership photos | NOT TESTED | PASS | `usePageMeta`. |
| `/contact` | Contact | Code: `ContactPage` | Let’s Connect → `#enquiry` | Hero motion | NOT TESTED | PASS | Hash scroll coded for `#enquiry`. |
| `/search` | Search | Code: `SearchPage` | Results from local records | n/a | NOT TESTED | PASS | New; `?q=` required for results. |
| `/careers` | Careers | Code: `CareersPage` | Open roles / Life at SBA | careers-hero + 4 life photos | NOT TESTED | PASS | |
| `/insights` | Blogs | Code: `InsightsPage` | Topic chips from blogs | insights-hero | NOT TESTED | PASS | |
| `/case-studies` | Case studies | Code: `CaseStudiesPage` | Industry chips | case-studies-hero | NOT TESTED | PASS | |
| `/industries` | Overview | Code | Let’s Connect | public industry PNGs | NOT TESTED | PASS | |
| `/industries/bfsi` | Industry | Code | Let’s Connect `#contact` | bfsi-hero.png exists | NOT TESTED | PASS | |
| `/industries/manufacturing` | Industry | Code | Let’s Connect | manufacturing-hero.png | NOT TESTED | PASS | |
| `/industries/it-ites` | Industry | Code | Let’s Connect | it-ites-hero.png | NOT TESTED | PASS | |
| `/industries/diversified-enterprises` | Industry | Code | Let’s Connect | diversified-enterprises-hero.png | NOT TESTED | PASS | |
| `/industries/unknown` | Industry 404 UI | Code: “Industry not found” | Back to Industries | n/a | NOT TESTED | PASS | Not Home. |
| `/solutions/modernize-the-core` | Solution | Code | Schedule an Architecture Review → `#talk-to-an-architect` | imported hero | NOT TESTED | PASS | |
| `/solutions/protect-and-recover` | Solution | Code | Schedule a Resilience Assessment → `#talk-to-a-security-expert` | imported hero | NOT TESTED | PASS | |
| `/solutions/make-data-actionable` | Solution | Code | Schedule a Data & AI Workshop → `#talk-to-a-data-architect` | imported hero | NOT TESTED | PASS | |
| `/solutions/build-and-connect` | Solution | Code | Schedule an Engineering Consultation → `#talk-to-an-engineering-lead` | imported hero | NOT TESTED | PASS | |
| `/solutions/operate-with-assurance` | Solution | Code | Schedule an Operations Audit → `#talk-to-an-operations-lead` | imported hero | NOT TESTED | PASS | |
| `/solutions/accelerate-business-ai` | Solution | Code | Schedule an AI Discovery Session → `#talk-to-an-ai-specialist` | imported hero | NOT TESTED | PASS | |
| `/solutions/unknown` | Solution 404 UI | Code: “Solution not found” | Back to Home | n/a | NOT TESTED | PASS | |
| `/careers/technical-support-engineer-security-av` | Job | Code | `#apply` | n/a | NOT TESTED | PASS | |
| `/careers/technical-support-engineer-data-center` | Job | Code | `#apply` | n/a | NOT TESTED | PASS | |
| `/careers/technical-support-engineer-desktop-support` | Job | Code | `#apply` | n/a | NOT TESTED | PASS | |
| `/careers/accounts-assistant` | Job | Code | `#apply` | n/a | NOT TESTED | PASS | |
| `/careers/software-engineer-intern` | Job | Code | `#apply` | n/a | NOT TESTED | PASS | |
| `/insights/air-gapped-openshift-for-ai` | Insight | Code | Talk to an expert | mapped | NOT TESTED | PASS | |
| `/insights/one-pane-of-glass-unified-observability` | Insight | Code | Talk to an expert | mapped | NOT TESTED | PASS | |
| `/insights/detect-early-recover-clean` | Insight | Code | Talk to an expert | mapped | NOT TESTED | PASS | |
| `/insights/one-platform-three-workloads` | Insight | Code | Talk to an expert | mapped | NOT TESTED | PASS | |
| `/insights/two-employee-types-one-login` | Blog | Code | Get in touch | mapped | NOT TESTED | PASS | |
| `/insights/why-every-enterprise-deploying-ai-needs-a-red-team` | Blog | Code | Get in touch | mapped | NOT TESTED | PASS | |
| `/insights/shadow-ai-invisible-risk` | Blog | Code | Get in touch | mapped | NOT TESTED | PASS | |
| Unknown e.g. `/this-page-does-not-exist` | Not Found | Code: `NotFoundPage` | Back to Home `/` | n/a | NOT TESTED | PASS | Does not render Home. HTTP status still 200 unless host configured otherwise — NOT TESTED. |

## CTA and Navigation Audit

| ID | Source Route | Label | Intended Destination | Actual Result | Evidence | Status | Severity |
|---|---|---|---|---|---|---|---|
| C01 | Global | Logo | `/` | Header link `/` | `Header.jsx` | PASS | — |
| C02 | Global | About | `/about` | Header | `Header.jsx` | PASS | — |
| C03 | Global | Solutions dropdown | six `/solutions/...` | `CAPABILITIES` | Header | PASS | — |
| C04 | Global | Industries dropdown | `/industries` + 4 sectors | `INDUSTRY_NAV` | Header | PASS | — |
| C05 | Global | Insights dropdown | `/case-studies`, `/insights` | `INSIGHTS_MENU` | Header | PASS | — |
| C06 | Global | Careers | `/careers` | Header | Header | PASS | — |
| C07 | Global | Contact | `/contact` | Header | Header | PASS | — |
| C08 | Global | Let’s Connect | footer `#contact` or contact form | `scrollToContactForm()` unchanged | Header | PASS | — |
| C09 | Global | Search | `/search?q=` | `navigate(\`/search?q=...\`)` | `Header.jsx` | PASS | — |
| C10 | Home | Join the SBA Team | `/careers` | Link | `CareersBanner` | PASS | — |
| C11 | Home | Insight cards | `/insights/[slug]` | `getPublishedInsights()` | Home | PASS | — |
| C12 | Home | View All Insights | `/insights` | Link | Home | PASS | — |
| C13 | Solution heroes | Approved Schedule… labels | matching `#talk-to-*` | `hero.primaryCta` | six solution JS files | PASS | — |
| C14 | Solution heroes | Download brief | none | `secondaryCta: null` | data | PASS | — |
| C15 | Industry detail | LET’S CONNECT | `#contact` | unchanged | `industriesContent.js` | PASS | — |
| C16 | Careers hero | View Open Roles | `#open-roles` | `scrollToSection` | CareersPage | PASS | — |
| C17 | Careers hero | Life at SBA | `#life-at-sba` | `scrollToSection` | CareersPage | PASS | — |
| C18 | Careers | View Role | `/careers/[slug]` | Link | CareersPage | PASS | — |
| C19 | Job detail | Apply | `#apply` | href | JobDetailPage | PASS | — |
| C20 | Job apply | mailto:hr@sbainfo.in | HR inbox (manual) | Visible semantic mailto + subject | JobApplicationForm | PASS | — |
| C21 | Footer | Protect & Recover | `/solutions/protect-and-recover` | Footer `SOLUTIONS` | Footer.jsx | PASS | — |
| C22 | Footer | Operate with Assurance | `/solutions/operate-with-assurance` | Footer | Footer.jsx | PASS | — |
| C23 | Footer | Modernize the Core | `/solutions/modernize-the-core` | Footer | Footer.jsx | PASS | — |
| C24 | About / Video | Let’s Connect | `/contact#enquiry` | Links, not `/#capabilities` | AboutHero, AboutFinalCta, VideoHero | PASS | — |

Click/scroll in a real browser: **NOT TESTED** (does not change the code-level PASS for destination wiring).

## Anchors and Scroll-Spy

| Route | Nav Label | Target ID | Click/Scroll Result | Active State Result | Evidence | Status |
|---|---|---|---|---|---|---|
| `/industries/*` | Overview | `overview` | Not executed | Not executed | ID in IndustryHero | NOT TESTED |
| `/industries/*` | Industry Challenges | `industry-challenges` | Not executed | Not executed | Section component | NOT TESTED |
| `/industries/*` | Solution Areas | `solution-areas` | Not executed | Not executed | Pillars branch | NOT TESTED |
| `/industries/*` | Use Cases | `use-cases` | Not executed | Not executed | IndustryUseCaseGrid | NOT TESTED |
| `/industries/*` | Why SBA | `why-sba` | Not executed | Not executed | IndustryWhySBA | NOT TESTED |
| `/industries/*` | Let’s Connect | `talk-to-an-expert` | Not executed | Not executed | IndustryCTA | NOT TESTED |
| All 6 solutions | Subnav + hero CTAs | per `anchors` + `ctaSectionId` | Not executed | Not executed | IDs in source; `scroll-margin-top` in CSS | NOT TESTED |

## Content and Data Verification

| Route/Page Group | Test Case | Expected | Actual | Evidence | Status |
|---|---|---|---|---|---|
| Careers openings | 5 named roles | 5 Open jobs | `jobs.js` | PASS |
| Insights master | 4 CS + 3 blogs | 7 published | `content.js` | PASS |
| `/insights` | Blogs only | `getPublishedBlogs()` | InsightsPage | PASS |
| `/insights` filters | Chips with ≥1 blog | Digital Engineering, Security, Data & AI — no Modernization chip | InsightsPage `topicChips` | PASS |
| `/case-studies` | Case studies only | `getPublishedCaseStudies()` | CaseStudiesPage | PASS |
| Home insights | Real records | `getPublishedInsights()` | InsightsCarousel | PASS |
| Solution pain cards | 3 | length 3 | six files | PASS |
| Solution pillars | 3×3 | structure unchanged | six files | PASS |
| Solution proof | 4 scenarios | unchanged | six files | PASS |
| Connected offerings | 3 with hrefs | 3 / 3 / 3 / 3 / 3 / 3 | whySba.offerings | PASS |
| Protect connected | Ethana label | “Accelerate Business AI (Ethana)” → `/solutions/accelerate-business-ai` | protectAndRecover.js | PASS |
| Solution hero CTAs | Approved labels | six unique Schedule… labels | hero.primaryCta | PASS |
| Life at SBA | High-res only | 4 photos, width 1600 | lifeAtSbaPhotos.js | PASS |
| Search corpus | Local only | solutions, industries, jobs, insights | siteSearch.js | PASS |

## Image and Asset Verification

| Route/Component | Asset | Native/Rendered Check | Result | Evidence | Status | Severity |
|---|---|---|---|---|---|---|
| Industry heroes | public PNGs | File exists; render NT | Present | `public/images/industries` | PASS | — |
| Solution heroes | imported PNG | Build hashed assets | Present | dist/assets `*-hero-*` | PASS | — |
| Careers hero | careers-hero.png | Build | Present | dist | PASS | — |
| Insights/CS heroes | listing heroes | Build | Present | dist | PASS | — |
| Home insight thumbs | public insights PNGs | Files exist | Present | public/ | PASS | — |
| Life at SBA | 01,03,04,05 PNG | Build listed 1600-class files; 02 not in bundle | Active set excludes 680px jpg | dist + data module | PASS | — |
| Capability icons | public icons | Files exist | Present | public/ | PASS | — |
| Home capability slides | glob PNGs | Build | Present | dist | PASS | — |
| Insight detail heroes | mapped | Source map | Present | content.js | PASS | — |
| Rendered 404 images | live network | Not run | Unknown | — | NOT TESTED | — |

## Forms Verification

| Form/Route | Test Case | Expected | Actual | Evidence | Status | Severity |
|---|---|---|---|---|---|---|
| Job apply | Empty required | Errors | `validate()` | JobApplicationForm | PASS | — |
| Job apply | Invalid email | Reject | regex | same | PASS | — |
| Job apply | Consent | Required | code | same | PASS | — |
| Job apply | Resume type/size | PDF/DOC/DOCX, 5 MB | unchanged | same | PASS | — |
| Job apply | Success copy | Exact pending HR sentence | Exact string in SUCCESS_MESSAGE | JobApplicationForm | PASS | — |
| Job apply | mailto | Visible `hr@sbainfo.in`, subject `Application — [title]` | Present; no attach | JobApplicationForm | PASS | — |
| Job apply | No API | No fetch | stub | submitJobApplication.js | PASS | — |
| Job apply | Backend delivery | Email/upload | Still stub `pending_backend` | service | BLOCKED | — |
| Footer Let’s Connect | Honest pending | No delivery claim | Pending copy + mailto | ContactSection | PASS | — |
| Contact enquiry | Validation | Client validators | unchanged | ContactEnquiryForm | PASS | — |
| Contact enquiry | Honest pending | Specified message + mailto | Implemented | ContactEnquiryForm | PASS | — |
| Contact enquiry | External submit | No API | delay only | ContactEnquiryForm | PASS | — |
| Contact enquiry | External delivery | Backend | Not implemented | — | BLOCKED | — |
| Talent pool | Honest | Backend not connected | Hint + Contact link | CareersPage | PASS | — |

## Responsive and Accessibility Baseline

| Route/Component | Viewport or Test | Result | Evidence | Status | Severity |
|---|---|---|---|---|---|
| All major groups | 390–1920 overflow/nav | Not executed | No browser | NOT TESTED | — |
| All | 200% zoom | Not executed | No browser | NOT TESTED | — |
| Home | Exactly one H1 | First carousel slide `h1`, others `h2` | HeroCarousel.jsx | PASS | — |
| Careers / Insights / CS / jobs / articles | One H1 in source | Unchanged single h1 | page sources | PASS | — |
| About / Contact | One H1 | Source has one; live count NT | AboutHero / ContactHero | NOT TESTED | — |
| Job form | Labels | `htmlFor` | JobApplicationForm | PASS | — |
| Search | Labelled input | `htmlFor="header-search"` + mobile id | Header | PASS | — |
| Header menus | Keyboard / Escape | Escape wired for search; menus NT | Header | NOT TESTED | — |
| Mobile drawer | Focus trap | Not executed | — | NOT TESTED | — |
| Industry subnav | aria-current | Code | Industry subnav | PASS | — |
| Reduced motion | Framer hook | Used in several components | source | PASS | — |
| Focus visible | Outline classes | Present | source | PASS | — |
| Contrast | Tooling | Not run | — | NOT TESTED | — |
| Not Found | Keyboard link to `/` | Semantic `Link`; live NT | NotFoundPage | PASS | — |

## SEO and Metadata

| Route | Test Case | Expected | Actual | Evidence | Status |
|---|---|---|---|---|---|
| Six solutions | Unique title + description | Unchanged approved strings | `usePageMeta` + data | PASS |
| Careers listing | Unique meta | Unchanged | CareersPage | PASS |
| Insights / Case Studies | Unique meta | Unchanged | listing pages | PASS |
| Insight detail | Record meta | Unchanged | InsightDetailPage | PASS |
| Insight detail | Article JSON-LD | Unchanged | same | PASS |
| Job pages | No incomplete JobPosting | Not added | — | PASS |
| Home | Unique description | Specified sentence | HomeV2 `usePageMeta` | PASS |
| About | Unique description | Specified sentence | AboutPage | PASS |
| Contact | Unique description | Specified sentence | ContactPage | PASS |
| Catch-all | Not Home title | “Page Not Found \| SBA Info Solutions” | NotFoundPage | PASS |
| noindex | Accidental noindex | None found | usePageMeta | PASS |

Rendered `<head>` in a browser: **NOT TESTED**.

## Console and Network

| Route | Test Case | Actual Result | Evidence | Status | Severity |
|---|---|---|---|---|---|
| `/contact` enquiry | No PII console log | Log statements removed | ContactEnquiryForm.jsx | PASS | — |
| All | Runtime console errors | Not executed | No DevTools session | NOT TESTED | — |
| All | Image/font 404 | Build OK; live unknown | No network panel | NOT TESTED | — |
| Frontend secrets | API keys in src | None found | grep baseline | PASS | — |

## Remaining Defects

### Critical

No confirmed issues found.

### High

No confirmed issues found.

### Medium

No confirmed issues found.

### Low

No confirmed issues found.

(Advisory, not a FAIL: production hosting must configure SPA fallback so valid client routes do not 404 at the server before React can render. That was not tested on a host.)

## Blocked and Not Tested

| ID | Area | Status | Reason | What Is Required To Complete |
|---|---|---|---|---|
| B01 | Browser visual QA | NOT TESTED | No Playwright/Cypress/MCP browser | `npm run dev` + manual or add E2E tooling |
| B02 | Responsive 390–1920 | NOT TESTED | Same | Device/DevTools pass |
| B03 | Scroll-spy / sticky overlap | NOT TESTED | Requires scrolling | Manual on industry + solution pages |
| B04 | Keyboard/mobile menu | NOT TESTED | Requires browser | Keyboard + phone check |
| B05 | Live console/network | NOT TESTED | No runtime session | Chrome DevTools on preview |
| B06 | Careers resume upload and email delivery | BLOCKED | Stub by design; no backend in this task | Secure multipart API + HR notify |
| B07 | Contact form external delivery | BLOCKED | Client-only; no API | Contact backend |
| B08 | Email notification to hr@sbainfo.in | BLOCKED | mailto is manual only; no send from app | Staging mailbox after backend |
| B09 | Lint / unit / e2e | NOT TESTED | Scripts not in package.json | Add ESLint/Vitest/Playwright if required |
| B10 | Deep-link reload on host | NOT TESTED | Depends on nginx/Netlify/IIS SPA fallback | Deployed preview |

## Pre-Launch Checklist

- [x] Production build passes
- [ ] Valid public routes load
- [ ] Unknown route renders a Not Found page
- [ ] Header Search works or is intentionally removed
- [ ] Primary CTAs use approved labels and destinations
- [x] Footer Solution links point to dedicated Solution routes
- [ ] Hero/section anchors work
- [x] No duplicate critical IDs
- [ ] No broken local image assets
- [x] Careers frontend validation works
- [x] Careers fallback HR email path is available
- [x] No false form-delivery claims
- [x] No PII form payload logging
- [x] SEO title and meta descriptions reviewed
- [x] One H1 per audited page
- [ ] Responsive/browser checks completed
- [x] Backend form delivery completed or intentionally deferred
- [x] No critical/high defects remain
- [ ] Stakeholder final visual approval completed

Unchecked items need a real browser or stakeholder pass. Checked items have source and/or `npm run build` evidence from this run.

## Final Recommendation

**READY WITH MINOR FIXES**

In-scope V1 defects D-H1–D-H4, D-M1–D-M8, and D-L1–D-L4 were remediated in source. The production build is green and the main JS chunk is under the 500 kB warning threshold after route-level code splitting.

This is **not** a fully tested production release: no browser, responsive, scroll-spy, or live console/network session was run. Resume upload, application email, and contact enquiry delivery remain **intentionally deferred** (BLOCKED). Users are directed to `hr@sbainfo.in` via mailto; the application does not send mail or attach files.

Configure SPA fallback on the host so deep links serve `index.html`; unmatched routes then show `NotFoundPage` in the client. That host behavior was not tested.

Report file path: `WEBSITE_QA_TEST_REPORT_V2.md`  
V1 report left unchanged: `WEBSITE_QA_TEST_REPORT.md`
