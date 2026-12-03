
# SBA Info Solutions — Website 2.0

> **Software Testing and Quality Assurance**

This document provides a comprehensive overview of the testing activities performed on the **SBA Info Solutions Website 2.0** to evaluate functionality, component behaviour, responsiveness, performance, stability, and user experience.

The website was tested through automated and manual testing methods using React Testing Library, Vitest, Google Chrome DevTools, and Google Lighthouse.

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
| Backend Testing | Pending Integration |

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
| Manufacturing | 97 | — | — | — | — | — |
| IT/ITES | 98 | — | — | — | — | — |
| Diversified Enterprises | 97 | — | — | — | — | — |
| Solutions Overview | 99 | — | — | — | — | — |
| Modernize the Core | 98 | 0.5 | 1.1 | 10 | 0 | 0.9 |
| Protect and Recover | 97 | — | — | — | — | — |
| Make Data Actionable | 96 | — | — | — | — | — |
| Build and Connect | 97 | — | — | — | — | — |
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
| BFSI | 73 | — | — | — | — | — |
| Manufacturing | 72 | — | — | — | — | — |
| IT/ITES | 75 | — | — | — | — | — |
| Diversified Enterprises | 73 | — | — | — | — | — |
| Solutions Overview | 82 | — | — | — | — | — |
| Modernize the Core | 74 | 1.6 | 6.2 | 190 | 0 | 2.8 |
| Protect and Recover | 73 | — | — | — | — | — |
| Make Data Actionable | 73 | — | — | — | — | — |
| Build and Connect | 72 | — | — | — | — | — |
| Operate with Assurance | 73 | 1.9 | 6.4 | 200 | 0 | 2.7 |
| Accelerate Business AI | 72 | 1.8 | 6.8 | 220 | 0 | 2.7 |
| Careers | 73 | — | — | — | — | — |
| Job Details | 84 | 1.8 | 4.2 | 100 | 0 | 1.8 |
| Insights | 77 | 1.9 | 5.8 | 90 | 0 | 2.4 |
| Insight Details | 76 | 1.8 | 6.1 | 90 | 0 | 1.9 |
| Case Studies | 77 | 1.7 | 6.3 | 80 | 0 | 2.2 |
| Case Study Details | 76 | 1.6 | 6.6 | 110 | 0 | 1.8 |
| Contact | 81 | 1.9 | 4.6 | 110 | 0.002 | 2.3 |
| Search | 81 | 1.7 | 4.8 | 130 | 0 | 1.8 |

A dash indicates a metric that was not transcribed into the detailed testing report. Refer to the original Lighthouse screenshot evidence for those measurements.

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
- Some individual Lighthouse metrics require transcription from the original screenshot evidence.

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

---

## ✦ Conclusion

The SBA Info Solutions Website 2.0 was evaluated through automated unit testing, component testing, functional testing, responsive testing, performance testing, regression testing, and smoke testing.

All 23 automated tests passed successfully. Performance testing was conducted across 22 webpage entries, with desktop scores ranging from 95 to 99 and mobile scores ranging from 72 to 84.

Identified frontend issues related to navigation, alignment, responsiveness, image optimization, and interactive elements were addressed during the testing process.

The final production build completed successfully, and all seven smoke testing scenarios passed.

The tested frontend functionality is operational. Backend-dependent functionality and further mobile performance improvements require additional testing and optimization.

---

## ✦ License

© 2026 SBA Info Solutions. All rights reserved.
