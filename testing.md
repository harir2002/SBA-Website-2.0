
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
