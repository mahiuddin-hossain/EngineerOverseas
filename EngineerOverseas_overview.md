# Engineer Overseas --- Project Overview

> **Document purpose:** Product, architecture, and admin-panel design
> context for the Engineer Overseas website.
>
> **Project:** `engineeroverseas.com`
>
> **Document status:** Initial project brief based on currently
> confirmed information. Items marked **Proposed** or **To be
> confirmed** must not be treated as approved business requirements.

------------------------------------------------------------------------

## 1. Executive Summary

**Engineer Overseas** is a business website for an international
employment / overseas opportunities service. The website should present
the company professionally, build trust with job seekers and other
visitors, explain its services, and provide a clear way to contact the
company.

The project will include two connected parts:

1.  **Public Website** --- the customer-facing website for company
    information, services, international employment opportunities,
    enquiries, and other approved public content.
2.  **Admin Panel** --- a secure backoffice interface for authorized
    staff to manage website content and the operational information that
    the company decides to maintain online.

The public website and admin panel will be part of one integrated
application and use one backend and database.

### Confirmed brand information

-   **Brand name:** Engineer Overseas
-   **Website:** `https://engineeroverseas.com`
-   **Bangla tagline:** "দক্ষতার সীমানা পেরিয়ে, বিশ্বজুড়ে সম্ভাবনার পথে।"
-   **Supporting message:** "আন্তর্জাতিক কর্মসংস্থানে আপনার বিশ্বস্ত সহযোগী।"
-   **Contact phone:** `+880 1516-763320`
-   **Brand direction:** Preserve the approved main logo. Use a
    professional navy-blue and orange visual direction, with white/light
    neutral surfaces, bold readable typography, and restrained gradients
    where appropriate.
-   The website should communicate professionalism, reliability,
    international reach, and trust.

------------------------------------------------------------------------

## 2. Project Goals

1.  Establish a professional online presence for Engineer Overseas.
2.  Clearly communicate the company, its services, and international
    employment focus.
3.  Make important information easy to find on desktop, tablet, and
    mobile.
4.  Provide clear contact and enquiry paths.
5.  Allow authorized staff to update approved website content without
    editing source code.
6.  Keep the architecture maintainable and avoid unnecessary technical
    complexity.
7.  Build an interface that is accessible, responsive, consistent, and
    suitable for a real business.

------------------------------------------------------------------------

## 3. Technology Stack

### Confirmed direction

  -----------------------------------------------------------------------
  Layer                   Technology              Responsibility
  ----------------------- ----------------------- -----------------------
  Runtime                 Node.js 24.x            JavaScript runtime

  Backend                 Express 5               HTTP server, routes,
                                                  middleware, APIs

  Template engine         EJS                     Server-rendered public
                                                  and admin pages

  Database                PostgreSQL              Persistent application
                                                  data

  Database driver         `pg`                    PostgreSQL connectivity
                                                  and queries

  Frontend                HTML, CSS, Vanilla      Browser interface and
                          JavaScript              interactions

  UI framework            Bootstrap 5             Responsive layout and
                                                  standard UI primitives

  Icons                   Lucide SVG icons        Consistent interface
                                                  iconography

  Authentication          JWT + HTTP-only cookies Admin authentication

  Password hashing        bcrypt                  Secure password storage

  Upload handling         Multer                  Validated file uploads

  Rate limiting           express-rate-limit      Protect sensitive
                                                  endpoints
  -----------------------------------------------------------------------

### Architecture

Use a **Modular Monolith with Layered Architecture**.

Recommended request flow:

`Express Route → Middleware → Controller → Service → Repository → PostgreSQL`

Responsibilities:

-   **Routes:** URL mapping and middleware composition.
-   **Middleware:** Authentication, authorization, validation, rate
    limiting, and error handling.
-   **Controllers:** HTTP request/response handling only.
-   **Services:** Business rules and workflow orchestration.
-   **Repositories:** Database queries and persistence.
-   **Views:** EJS templates and reusable partials.
-   **Public assets:** CSS, JavaScript, images, and uploaded public
    assets.

Do not introduce React, Next.js, Prisma, Redis, microservices, or a
separate frontend application unless a future, specific requirement
justifies the added complexity.

------------------------------------------------------------------------

## 4. Product Surfaces

### 4.1 Public Website

The public website should be server-rendered with EJS, SEO-friendly,
responsive, and manageable through the admin panel where appropriate.

#### Initial page structure

The following pages are an initial information architecture. Final page
names and content should be confirmed with the business.

  -----------------------------------------------------------------------
  Page                    Purpose                 Status
  ----------------------- ----------------------- -----------------------
  Home                    Company introduction,   Proposed
                          key messages, services, 
                          trust signals, and      
                          primary calls to action 

  About Us                Company profile,        Proposed
                          mission, vision, and    
                          background              

  Services                Overview of approved    Proposed
                          company services        

  Service Details         Individual service      Proposed
                          information             

  Countries /             Countries or            Proposed
  Destinations            destinations served by  
                          the company             

  Jobs / Opportunities    Approved job or         To be confirmed
                          overseas opportunity    
                          listings, if applicable 

  Job Details /           Opportunity details and To be confirmed
  Application             application form, if    
                          applicable              

  Contact Us              Phone, contact          Proposed
                          information, enquiry    
                          form, and location      
                          information             

  Privacy Policy          Privacy and             Recommended
                          personal-data handling  
                          information             

  Terms & Conditions      Website and service     Recommended
                          terms                   
  -----------------------------------------------------------------------

Do not invent service names, destination countries, job vacancies,
recruitment guarantees, licenses, certifications, partnerships, or legal
claims. Use only business-approved information.

### 4.2 Admin Panel

The admin panel should be a protected backoffice interface under
`/admin`.

Its first design objective is to provide a coherent, usable
administrative shell with:

-   Persistent sidebar navigation on desktop.
-   Responsive/collapsible navigation on smaller screens.
-   Top header with page title, breadcrumbs where useful, account menu,
    and logout.
-   Dashboard overview with meaningful summary cards and recent
    activity.
-   Consistent tables, search, filters, pagination, forms, modals,
    badges, empty states, loading states, and error states.
-   Role-aware navigation and actions.
-   Reusable components and consistent spacing.
-   No dead buttons or fake interactions. If a feature is not
    implemented, clearly represent it as unavailable or omit the action.

#### Initial admin modules

These are proposed design modules, not a claim that all business
workflows have been confirmed.

  -----------------------------------------------------------------------
  Module                  Intended responsibility Status
  ----------------------- ----------------------- -----------------------
  Dashboard               Summary of available    Initial
                          records, enquiries, and 
                          recent activity         

  Website / CMS           Manage approved public  Proposed
                          pages and homepage      
                          content                 

  Services                Create and maintain     Proposed
                          company service         
                          information             

  Countries /             Manage approved         Proposed
  Destinations            destination information 

  Jobs / Opportunities    Manage job listings, if To be confirmed
                          the business publishes  
                          them                    

  Applications /          Review candidate        To be confirmed
  Candidates              enquiries or            
                          applications, if        
                          applicable              

  Contact Enquiries       Review and manage       Proposed
                          website contact         
                          submissions             

  Media Library           Upload and manage       Proposed
                          approved                
                          images/documents        

  Users & Roles           Manage admin users and  Proposed
                          access permissions      

  Site Settings           Manage company contact  Proposed
                          details, branding, and  
                          SEO defaults            

  Activity Log            Review important        Recommended
                          administrative changes  
  -----------------------------------------------------------------------

#### Operational modules requiring business confirmation

Do not design or implement these as confirmed features until the
business confirms that Engineer Overseas actually performs and wants to
manage these workflows:

-   Passport submission and tracking
-   Medical examination tracking
-   Visa processing stages
-   BMET / emigration clearance
-   Air ticketing and deployment
-   Hajj and Umrah packages
-   Employer manpower demand management
-   Payment collection, invoices, or accounting

These may be relevant to some overseas employment agencies, but must not
be copied automatically from the separate KBS Overseas project.

------------------------------------------------------------------------

## 5. Admin Panel UX Requirements

### 5.1 Navigation

Use a clear information hierarchy. Avoid an overcrowded sidebar.

Suggested initial navigation:

-   Dashboard
-   Website Management
    -   Pages
    -   Services
    -   Countries / Destinations
-   Enquiries
-   Recruitment (only if confirmed)
    -   Jobs
    -   Applications
    -   Candidates
-   Media Library
-   User Management
-   Settings

Only show modules that are implemented and available to the signed-in
user's role.

### 5.2 Dashboard

The dashboard should show useful information rather than decorative
numbers.

Possible widgets, depending on available data:

-   Total enquiries
-   New/unreviewed enquiries
-   Published services
-   Active job listings (if jobs are enabled)
-   Recent submissions
-   Recent administrative activity

Do not display fabricated statistics or hardcoded values as if they were
live database data. Use clear empty states when there is no data.

### 5.3 Tables and data management

Admin data tables should support, where relevant:

-   Search
-   Filters
-   Sortable columns
-   Pagination
-   Clear status labels
-   View/edit actions
-   Confirmation before destructive actions
-   Loading, empty, success, and error states

Do not place too many columns in a narrow viewport. On mobile, use a
suitable responsive table pattern or stacked record layout.

### 5.4 Forms

-   Use visible labels and clear validation messages.
-   Group related fields logically.
-   Mark required fields.
-   Preserve entered values when validation fails.
-   Show success/error feedback near the relevant form or through a
    consistent notification system.
-   Prevent accidental duplicate submission.
-   Confirm destructive actions.
-   Do not use browser `alert()` as the primary production UI feedback.

------------------------------------------------------------------------

## 6. Authentication and Authorization

### Authentication direction

-   Admin routes must be protected.
-   Use JWT stored in an HTTP-only cookie.
-   Use secure cookie settings in production.
-   Hash passwords with bcrypt.
-   Provide login and logout.
-   Apply rate limiting to login and other sensitive endpoints.
-   Never expose password hashes, JWT secrets, or private configuration
    to the browser.

### Role-Based Access Control

The exact business roles and permission matrix are **to be confirmed**.

A possible starting point:

  Role                 Possible responsibility
  -------------------- --------------------------------------------
  Super Admin          Full system and user management
  Content Manager      Public website content and media
  Operations Manager   Approved operational records and enquiries
  Staff                Limited access to assigned modules

These are proposed labels only. Final roles and permissions must reflect
the actual organization and must be enforced by backend middleware, not
merely by hiding sidebar links.

------------------------------------------------------------------------

## 7. Database and Data Integrity

Use PostgreSQL with the `pg` driver.

Database design principles:

-   Use migrations for schema changes.
-   Use parameterized SQL queries.
-   Add appropriate foreign keys, unique constraints, indexes, and
    timestamps.
-   Keep business rules in services, not in EJS templates.
-   Use transactions for operations that must succeed or fail together.
-   Store secrets only in environment variables.
-   Validate and normalize input on the server.
-   Keep public DTOs separate from internal/admin records when sensitive
    information is involved.

Do not create tables for unconfirmed business modules merely because
they appear in this document's proposed navigation.

------------------------------------------------------------------------

## 8. Design System and Visual Standards

### Brand direction

Use the approved Engineer Overseas logo and brand direction:

-   Primary visual identity: navy blue and orange.
-   Supporting surfaces: white and light neutral backgrounds.
-   Use gradients sparingly for emphasis, not as decoration everywhere.
-   Use strong, readable typography.
-   Keep the design corporate, modern, calm, and trustworthy.
-   Avoid excessive shadows, oversized rounded cards, unnecessary
    animations, and visual clutter.

Do not invent exact brand color hex values if the approved brand palette
has not been supplied. Extract and document exact values from the
approved logo/brand reference before finalizing design tokens.

### Centralized design tokens

Create and maintain shared CSS variables for:

-   Brand colors
-   Text colors
-   Background and surface colors
-   Spacing scale
-   Container widths
-   Typography
-   Border radii
-   Shadows
-   Z-index layers
-   Breakpoints, where needed

Do not create arbitrary values independently on every page.

### Layout and spacing

-   Apply `box-sizing: border-box` globally.
-   Use a consistent centered container with a documented maximum width.
-   Prefer CSS Grid and Flexbox.
-   Use `min-width: 0` for flex/grid children where needed.
-   Use fluid sizing with `clamp()` when appropriate.
-   Avoid unnecessary fixed widths and absolute positioning.
-   Never conceal layout defects using global `overflow-x: hidden`.
-   Ensure images, tables, cards, and text remain inside their
    containers.

### Icons

-   Use Lucide SVG icons consistently.
-   Never use emoji as interface icons.
-   Keep icon size, stroke width, alignment, and visual weight
    consistent.
-   Do not mix multiple icon libraries without a specific reason.

### Responsive requirements

Test at these viewport widths:

-   360px
-   390px
-   768px
-   1024px
-   1366px
-   1920px

The interface must not have unintended horizontal overflow, clipped
content, overlapping controls, or unreadable text.

------------------------------------------------------------------------

## 9. Browser Testing and Quality Assurance

Use Playwright for browser verification.

For every significant UI change:

1.  Start the application.
2.  Open the changed page in Chromium.
3.  Test relevant desktop and mobile viewport sizes.
4.  Check horizontal overflow.
5.  Check clipping, alignment, spacing, and responsive navigation.
6.  Verify buttons, links, forms, and modal interactions.
7.  Check browser console errors and failed network requests.
8.  Capture screenshots when useful.
9.  Fix detected issues and rerun relevant tests.

Use screenshot comparison for important pages after a baseline has been
approved.

Use Lighthouse for periodic performance, accessibility, best-practices,
and SEO audits.

Do not claim a page is verified if the browser test was not actually
run.

------------------------------------------------------------------------

## 10. Security, Privacy, and Reliability

-   Validate all user input on the server.
-   Escape untrusted content in HTML output.
-   Validate file type, size, and upload destination.
-   Do not trust file extensions alone.
-   Apply authentication and authorization on every protected backend
    endpoint.
-   Use rate limiting on login and public forms.
-   Do not expose internal notes or sensitive records on public pages.
-   Use generic public tracking responses where record enumeration could
    expose private information.
-   Keep production secrets out of source control.
-   Log errors without leaking secrets or sensitive personal data.
-   Provide safe error pages and consistent API error responses.

------------------------------------------------------------------------

## 11. SEO and Public Website Quality

For public pages:

-   Use meaningful page titles and meta descriptions.
-   Use canonical URLs where appropriate.
-   Use semantic HTML.
-   Add Open Graph metadata.
-   Generate a sitemap and robots.txt when the public page structure is
    established.
-   Use descriptive image alt text.
-   Keep URLs readable and stable.
-   Add structured data only when the business information genuinely
    supports it.
-   Avoid publishing unverified claims about overseas employment,
    approvals, licenses, or guarantees.

------------------------------------------------------------------------

## 12. Development Rules for the AI Agent

1.  Read this overview and the root `AGENTS.md` before starting a task.
2.  Inspect the existing project structure and relevant files before
    changing code.
3.  Do not assume that proposed modules are approved business
    requirements.
4.  Do not copy KBS Overseas branding, content, database schema,
    business workflows, or code. KBS is only an architectural reference.
5.  Preserve the selected Node.js + Express + EJS + PostgreSQL
    modular-monolith architecture.
6.  Reuse existing components, layouts, CSS tokens, and utilities.
7.  Do not add packages unless they solve a clearly identified
    requirement.
8.  Do not rewrite unrelated files.
9.  Do not fabricate dashboard data, services, job listings, countries,
    testimonials, company credentials, or operational statuses.
10. Keep the UI consistent across all admin pages.
11. Use Lucide SVG icons, never emoji icons.
12. Verify visual changes in a real browser using Playwright when
    available.
13. Fix responsive and overflow issues before reporting completion.
14. Report what was implemented, what was tested, and what remains
    incomplete.

------------------------------------------------------------------------

## 13. Initial Admin Panel Design Deliverable

The first admin-panel design task should focus on the reusable visual
foundation, not on implementing every business module.

Recommended design sequence:

1.  Admin login page.
2.  Admin application shell: sidebar, topbar, content area, responsive
    navigation.
3.  Dashboard overview using clearly identified sample/empty states
    until real data is connected.
4.  Reusable page header and breadcrumb.
5.  Reusable buttons, form controls, badges, cards, tables, dropdowns,
    modals, alerts, and pagination.
6.  Centralized admin design tokens and responsive styles.
7.  Playwright checks for the admin shell at mobile, tablet, and desktop
    sizes.

The initial deliverable should be a polished, responsive admin UI
foundation that can support future modules without redesigning the
entire interface.

------------------------------------------------------------------------

## 14. Open Questions --- Business Confirmation Required

The following information is not yet confirmed and must be collected
before implementing detailed operational workflows:

-   Final list of services offered by Engineer Overseas.
-   Countries/destinations currently served.
-   Whether the company publishes job vacancies and accepts online
    applications.
-   Whether candidates need an account or only a public
    enquiry/application form.
-   Whether passport, medical, visa, BMET, ticketing, and deployment
    tracking are actual services to be managed.
-   Whether the company handles Hajj/Umrah or general travel services.
-   Admin staff roles and exact permissions.
-   Required enquiry/application statuses and operational workflows.
-   Approved logo files and exact brand color values.
-   Official office address, email, and other public contact details.

Until these are confirmed, build the reusable admin design foundation
and only use confirmed content.

------------------------------------------------------------------------

**End of document.**
