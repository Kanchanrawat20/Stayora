# Architectural & Engineering Decisions — Stayora

## 1. Architectural Strategy & Technology Stack Choice

**Choice:** Framework-less Static HTML5, Vanilla CSS3 with a custom property/design-token system, and modular Vanilla JavaScript.

**Alternative Rejected:** React / Next.js / Tailwind CSS stack.

### Engineering Rationale:

- **Low Build Complexity & Direct Browser Execution:** I chose native HTML, CSS, and JavaScript because the challenge focuses on shipping a polished, responsive homepage within a limited timeframe. A framework-free implementation avoids additional framework and dependency overhead while keeping the application straightforward to run and deploy.

- **Interview Explainability:** The implementation relies on standard DOM APIs, CSS Grid/Flexbox, CSS custom properties, browser storage, event listeners, and modular JavaScript functions. This keeps the core behavior transparent and allows me to explain the implementation and design decisions during the technical follow-up.

- **Centralized Design System:** CSS custom properties are used for recurring design tokens such as typography, spacing, surfaces, borders, shadows, and accent colors. This makes it easier to maintain visual consistency across the navbar, hero, search interface, property cards, interactive drawer, FAQ, and footer.

- **Responsive Layout Control:** Responsive rules are handled through CSS breakpoints and flexible Grid/Flexbox layouts. I specifically designed and tested the interface against the required 390px mobile and 1440px desktop widths while checking for unwanted horizontal overflow.

---

## 2. Time-Limit Trade-offs & 1-Week Roadmap

### Trade-offs Made Under Time Limit:

1. **Client-Side Property Filtering:** Filtering by destination, guest capacity, and stay category is currently performed against an in-memory `staysData` collection rather than through an indexed REST/GraphQL backend. This was sufficient for demonstrating the core discovery experience while keeping the scope appropriate for a homepage challenge.

2. **Interactive Stay Inspector:** Selecting a property opens a client-side Stay Inspector that presents stay information and performs a dynamic night/guest price calculation. I chose this approach instead of connecting the interface to a real payment gateway or reservation backend, allowing the product interaction to be demonstrated without introducing unnecessary external infrastructure.

3. **Demo Property Data:** The current property collection is structured as frontend demonstration data. A production implementation would replace this collection with persistent property records and real availability data supplied by a backend service.

### 1-Week Production Roadmap:

- **Backend & Persistent Data:** Introduce a Node.js/API layer with a relational database such as PostgreSQL for persistent property, availability, user, and reservation data.

- **Real Booking Flow:** Add authentication, availability validation, reservation creation, cancellation handling, and a secure payment provider integration.

- **Map-Based Discovery:** Add an interactive map experience with property markers that synchronizes with the stay listing and destination filters.

- **Expanded Property Experience:** Add multiple property photographs, fullscreen image viewing, detailed amenities, availability information, and richer property detail pages.

- **Host & User Workflows:** Introduce host property management, user saved stays, booking history, and communication between guests and hosts.

---

## 3. AI Tool Usage & Personal Verification

### Where AI Was Utilized:

- **Design Direction & Design-System Brainstorming:** AI was used to explore visual directions, typography hierarchy, spacing approaches, navigation patterns, color combinations, and reusable CSS design tokens.

- **UI Copy & Content Refinement:** AI assisted with refining homepage messaging, category names, feature descriptions, FAQ content, and supporting copy so that the product positioning remained consistent with Stayora's curated-stay concept.

- **Development Assistance:** AI was used during implementation for development suggestions, component/interaction ideas, responsive layout improvements, and debugging assistance.

- **Property Schema & Demonstration Content:** AI assisted with structuring the demonstration property data and organizing fields such as location, accommodation category, guest capacity, amenities, and pricing for the frontend experience.

### What Was Personally Verified & Modified:

- **Responsive Layout Verification:** I manually tested the interface at the required 390px mobile and 1440px desktop widths and checked the page for horizontal overflow and layout issues.

- **Visual Consistency:** I reviewed the navbar, hero, search interface, property cards, feature carousel, Stay Inspector, FAQ section, and footer to maintain consistent typography, spacing, borders, shadows, and visual hierarchy.

- **Interactive State Verification:** I tested the main user interactions including navigation, property filtering, wishlist behavior, date selection, guest selection, price calculation, property inspection, carousel behavior, and FAQ interactions.

- **Content Verification:** I reviewed the generated copy and removed unsupported statistics, fabricated testimonials, invented user counts, and unnecessary claims that could make the demonstration appear misleading.

- **Final Ownership:** AI-generated suggestions were treated as development assistance rather than as final decisions. I reviewed, modified, and tested the resulting implementation before deployment.

---

## 4. Honesty Principle & Content Decisions

The assignment places particular emphasis on avoiding fabricated testimonials, fake user counts, and fake logos. I therefore designed Stayora's marketing content around the product experience rather than unsupported social-proof statistics.

- **Zero Fabricated Testimonials:** Stayora does not display invented customer quotes, fake reviews, or fabricated user experiences.

- **No Invented Company Logos:** The homepage does not use fictional press coverage, investor logos, media badges, or claims such as "Featured in Forbes" to create artificial credibility.

- **No Fabricated User Counts:** I removed unsupported claims such as large customer numbers and avoided presenting invented platform statistics as real business metrics.

- **Demonstration Property Data:** The property cards and stay information are used to demonstrate the intended product experience. They are presented as sample/demo content rather than as independently verified real-world property statistics.

- **Product-Focused Trust:** Instead of relying on artificial social proof, the interface focuses on useful product information such as stay category, destination, guest capacity, amenities, pricing, and discovery interactions.

This approach keeps the visual experience polished while maintaining the honesty requirement of the challenge and ensuring that the final implementation can be clearly explained and defended during the follow-up discussion.
