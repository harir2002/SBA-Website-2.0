
# SBA Info Solutions — Website 2.0

> **Engineering the modern, secure, and intelligent enterprise.**

A modern, responsive enterprise website for **SBA Info Solutions**, built with React 19, Vite 8, Tailwind CSS v4, and Three.js. The website features an animated video hero, interactive visualizations, enterprise solutions, industry-specific pages, insights, case studies, career opportunities, and contact interfaces — all following SBA's **red / white / black** brand identity.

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
| 3D Visualizations | Three.js · @react-three/fiber · @react-three/drei · @react-three/postprocessing |
| Animations | Framer Motion 13 |
| Icons | Lucide React |
| Carousel | Swiper 14 |
| Routing | React Router DOM 7 |
| Animated Statistics | React CountUp |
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
│   │   │   ├── Background3D.jsx         # Three.js network visualization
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

- Built using **Three.js and React Three Fiber**.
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
- Animated numerical statistics using React CountUp.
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
- Job application interface with resume selection.
- Life at SBA image carousel.
- Talent pool and career-related calls-to-action.

### Insights and Case Studies

- Enterprise technology insights and case studies.
- Interactive content cards.
- Content filtering controls.
- Individual content detail pages.
- Navigation between related content.

### Contact and Search

- Contact enquiry interface with frontend validation.
- Animated contact process visualization.
- Website search functionality.
- Search result navigation.

Backend-dependent enquiry and job application processing require further integration and verification.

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
| `npm run test` | Start automated test runner |
| `npm run test -- --run` | Execute automated tests once |
| `npm run sitemap -- https://www.sbainfo.in` | Generate the production XML sitemap |

Vite automatically selects another available port if the default port is occupied.

---

## ✦ Testing

The website was evaluated through automated and manual frontend testing.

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
