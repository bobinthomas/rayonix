# Rayonix website: content pages build (prompt for Claude Code)

> How to use: save this file in the repo as `docs/content-build-brief.md`, then tell Claude Code:
> "Read docs/content-build-brief.md and complete it, workstream by workstream."
> You can also paste the whole file into the chat.

---

## 0. Context

You are working in the Rayonix Defence Technologies marketing site (repo `bobinthomas/rayonix`). It is a Next.js site built as a static export and deployed on Cloudflare Pages (preview: https://rayonix-site.pages.dev). Server code lives in Cloudflare Pages Functions under `/api/*`; `/api/newsletter` already exists and works. The design is "Dark Premium" and every page already follows it. Reuse the existing components, Tailwind classes, tokens and motion patterns. Do not add UI libraries.

The client supplied new copy for the Company pages, the footer, the ecosystem companies, the capability areas and the newsroom (Section 3, verbatim). An audit of the live preview found placeholder pages, dead CTAs and broken links (Section 5). Your job is to build all of it, with the defaults in Section 2 standing in where the client has not decided yet.

## 1. Rules for this job

1. **Explore before you edit.** Map the repo first: routes, the header and mega menu (`#rayonix-mega-menu-panel`), the mobile menu dialog, the footer, the product page template (`/subsurface|surface|aerial/...`), the solution page template (`/solutions/*`), the shared placeholder template (the one ending in "Explore GPR Platform" / "Return to Operations"), news data, sitemap generation, robots, metadata helpers and `functions/api/newsletter`. If a `CLAUDE.md` exists, follow it. Post a short plan (10 lines max), then carry on without waiting.
2. **Branch and commits.** Create branch `content-pages-update`. Commit once per workstream, with messages like `feat(about): rebuild About page with new content`. Do not push or deploy.
3. **Copy is verbatim.** Use Section 3 exactly as written, including British spelling (defence, organisation, Fibre). Do not invent names, numbers, dates, quotes, titles, roles or claims. Short UI labels (button text, aria labels) are fine.
4. **Missing content.** Put every gap in one place: a `TODO_CONTENT` comment next to the value in the content file, plus a line in the final report. Do not show fake data. Hide a block whose content is missing rather than render a placeholder, unless this brief says otherwise.
5. **Keep content in data files.** Put the new copy in typed content modules (for example `src/content/about.ts`, `contact.ts`, `footer.ts`, `capabilities.ts`, `ecosystem.ts`, `news.ts`, `site.ts`), not inline in JSX. That way the client can swap copy without touching layout.
6. **Single source for contact details.** Put email, phone, addresses, LinkedIn URL and the contact recipient in `src/content/site.ts` and import them everywhere.
7. **Accessibility.** Every new page has one H1, a logical heading order, visible focus states, labelled form fields, and `alt` text on images (`alt=""` for purely decorative ones).
8. **External links** open in a new tab with `rel="noopener noreferrer"`.

## 2. Decisions the client has not made yet (use these defaults)

Put each one behind a constant or flag in the content files so it is a one-line change later.

| Topic | Default to build |
| --- | --- |
| Careers label | Menu and footer label "Build With Us". URL stays `/careers` |
| X Factor tab (X Labs, neXr, Mcray) in the Company menu | Follow the client structure and remove it. The companies stay reachable from the footer "Technologies" link (`/ecosystem`) and the homepage section. Flag: `SHOW_XFACTOR_IN_COMPANY_MENU = false` |
| Certifications and Partners on About | Keep both sections, placed after Leadership. The menu no longer links them |
| Global Presence on About | Move it to Contact (`/contact#global-presence`) and remove it from About |
| Leadership order | Order as given in the content: Amit Pande, then Ravi Janarthanan |
| Leader photos and LinkedIn | None supplied. Show an initials avatar and leave out the LinkedIn icon. `TODO_CONTENT` |
| Ravi Janarthanan's title | "Founder", as given. Report that a press release uses "Founder, Defence Systems Architect & Strategic Engagement" |
| Footer "Platforms" | New `/platforms` index page (Workstream 9) |
| Footer newsletter signup | Keep it as it is today |
| Australia phone | Leave it out. The content has a placeholder "+91 000-0000-0000" |
| Copyright line | "© 2026 Rayonix. All Rights Reserved." as given |
| Stats line "(To be added)" | Leave the live stats section as it is |
| Phone field on Contact | Optional |
| Open positions | None supplied. Build the roles list from a data file that starts empty, so the empty state shows |
| TOI coverage link | Unknown. `coverageUrl: null` hides the "Read the Coverage" button. `TODO_CONTENT` |
| Sri Lanka story | Publish as given. Report "verify the name and title of Roshan Tissera, CEO of Metropolitan Group before production" |
| Old placeholder news stories | Unpublish them (`published: false`) and 301 their URLs to `/news` |
| Surface and Aerial Decide use cases | They are copies of the Subsurface use cases. Hide the Use Cases block on `/surface/decide` and `/aerial/decide` behind a flag until domain-specific copy arrives |

---

## 3. Client content (verbatim)

### 3.1 Homepage hero and stats

- Tagline: `IN(VISIBLE) WARFARE` / `Intelligence Beyond Boundaries.`
- CTA: `SEE BEYOND →`. The link already exists ("See Beyond" → `#battlespace`). Render it as a proper button in the hero and keep the target.
- Stat (already live, leave as is): `12+` / `Global Technology Partners` / `Battle-Tested Global Technologies` / `Trusted by the US Army, NATO and IDF.`

### 3.2 Company navigation (client structure)

```
Company
- About Us
    - Mission
    - Vision
    - Leadership
- Newsroom
- Contact
- Careers (rename → "Build With Us")
```

Short descriptions for mega menu items, taken from the content:

| Item | Link | Description line |
| --- | --- | --- |
| Mission | /about#mission | To build integrated, mission-ready defence capabilities |
| Vision | /about#vision | Technology transfer today. Local manufacturing tomorrow. |
| Leadership | /about#leadership | Amit Pande and Ravi Janarthanan |
| Newsroom | /news | The Latest from Rayonix. |
| Contact | /contact | Let's Start a Conversation. |
| Build With Us | /careers | Build What Matters. Shape What's Next. |
| Featured card | /about | Keep the existing "THE RAYONIX STORY" card |

### 3.3 About Us (`/about`)

**OUR APPROACH** (eyebrow)
H1: **Building Capability Around the Mission.**
Intro: We bring together global technologies, indigenous capabilities and integrated systems to address evolving defence challenges. Our approach is mission-led, integration-driven and focused on delivering operationally ready capabilities.

Pillars:
- **MISSION-LED THINKING**: Understanding operational challenges to build capabilities around mission requirements.
- **INTEGRATED BY DESIGN**: Connecting sensors, platforms, intelligence and command systems into unified solutions.
- **PROACTIVE DEFENCE**: Enabling greater situational awareness and informed decisions through connected capabilities.
- **BUILT FOR READINESS**: Combining global partnerships, indigenous development and local manufacturing to deliver mission-ready solutions.

**Mission**: To build integrated, mission-ready defence capabilities for evolving operational environments.

**Vision**:
Technology transfer today.
Local manufacturing tomorrow.
Independent innovation for the future.

**Leadership**
- **AMIT PANDE**, Co-Founder | Managing Director
  Quote: "The future belongs to organizations that anticipate change and build ecosystems ready to evolve."
  Professional Focus: Defence • Strategy • Execution
- **RAVI JANARTHANAN**, Founder
  Quote: "Technology creates its greatest value when it works as an ecosystem."
  Professional Focus: Founder • Entrepreneur • Defence Innovator • Investor

### 3.4 Contact teaser (homepage closing band and About CTA)

**CONTACT US** (eyebrow)
**Let's Start a Conversation.**
Whether you're exploring a technology partnership, seeking mission-ready capabilities or looking to build your career with us, we'd like to hear from you.

### 3.5 Contact page (`/contact`)

Main heading: **Contact Us**
Intro: Have a mission to discuss, a partnership to explore or a capability requirement to address? Connect with our team to explore how we can work together.

Form fields: Full Name · Business Email · Company / Organisation · Phone Number · LinkedIn Profile (Optional)
Subject dropdown: Sales & Demonstrations · Defence Solutions & Enquiries · Technology Partnerships · Global Collaborations · Media & Press · Careers · General Enquiries
Message placeholder: Tell us how we can help.
CTA: **SEND ENQUIRY →**

**Build With Us** band (on Contact):
Headline: **Build What Matters. Shape What's Next.**
Be part of a team advancing defence technology through innovation, collaboration and indigenous capabilities.
Bring your ideas, take ownership and contribute to building capabilities that matter.
CTA: **EXPLORE OPEN POSITIONS →**

**Our Global Presence**
Rooted in India. Connected to the World.

INDIA | HEADQUARTERS
Rayonix Tech Private Limited
Delhi · Hyderabad · Mumbai · Chennai · Bangalore
H.O.: Plot 89, 4th Floor, Sector 44, Gurugram – 122003
Phone: +91 89397 92592
Email: info@rayonix.in

AUSTRALIA | GLOBAL PRESENCE
Rayonix Australia Pty Ltd
PO Box 4021, Carlton, NSW 2218, Australia
Email: info@rayonix.au

**Closing line**
Every Mission Begins with a Conversation.
Let's connect. Let's collaborate. Let's build what's next.

### 3.6 Careers (`/careers`, label "Build With Us")

Same copy as the Build With Us band in 3.5: eyebrow "Build With Us", H1 "Build What Matters. Shape What's Next.", the two lines, CTA "EXPLORE OPEN POSITIONS →".

### 3.7 One Connected Defence Ecosystem (capabilities)

**One Connected Defence Ecosystem.**
We bring sensing, intelligence, autonomy, command and response together to deliver integrated, mission-ready defence capabilities across operational domains.

**01. Sensing Systems** · Headline: See Beyond the Visible.
We integrate multi-modal sensing technologies to detect, identify and monitor threats across land, air, water and subsurface environments.
Key Capabilities: EO/IR & Edge AI Imaging · 3D LiDAR Perception · Polarimetric Thermal Imaging · Passive RF & GNSS Sensing · Fibre-Optic Perimeter Sensing · Fence-Line Intrusion Sensing · Ground-Penetrating Radar · Terrain Intelligence

**02. Mission Software & Autonomy** · Headline: Intelligence That Drives Decisions.
We connect sensor data, AI intelligence and autonomous systems to enable faster decisions and coordinated mission execution.
Key Capabilities: XOS & DMS · Unified C2 / C3I / C4 / C5 / C6 · Edge AI Compute · Real-Time 3D Spatial Intelligence · Autonomous Mission Execution

**03. Unified Agnostic Platforms** · Headline: One Mission. Multiple Platforms.
We bring aerial, ground and robotic platforms together for coordinated operations across diverse mission environments.
Key Capabilities: Tactical Ground Robotics · Multi-Form-Factor Robotics · Confined-Space Robotics · Swarm Systems · Cross-Domain Autonomy · Mother–Baby Architecture

**04. Command Systems – Static & Mobile** · Headline: One Picture. Complete Control.
We integrate sensor feeds, operational intelligence and field assets into unified command environments for informed decision-making.
Key Capabilities: Unified Command & Control · Static Command Centres · Mobile Command Systems · Rudrarakshak · Seeker · Digital Sandtable

**05. Weapons & Tactical Systems** · Headline: Capability Built Around the Mission.
We deliver mission-configurable weapon systems, tactical accessories and intelligent weapon-management solutions.
Key Capabilities: Weapon Systems & Accessories · Weapon-Mounted Intelligence · Smart Weapon Management · Smart Target & Training Systems · Less-Lethal Response Systems

**06. Counter-UAS Systems** · Headline: Detect. Mitigate. Intercept.
We bring together multi-layer detection, electronic mitigation and physical interception to address evolving aerial threats.
Key Capabilities: Drone Detection Systems · Passive RF Detection · RF Jamming Systems · Kinetic Interception · Net-Based Capture Systems · Laser Interception

**07. Secure Communications** · Headline: Connected. Secure. Mission-Ready.
We focus on tactical, resilient communication networks that support connectivity across mission environments.
Key Capabilities: Tactical Communications · Resilient Networks · Mission Networks

### 3.8 Footer

```
RAYONIX
Detect. Decide. Respond.
Technology built for what lies beyond the visible.

EXPLORE:  Capabilities · Solutions · Platforms · Technologies
COMPANY:  About Us · Mission & Vision · Leadership · Newsroom · Contact Us   (+ add "Build With Us", see Workstream 2)
CONNECT:  LinkedIn

OUR GLOBAL PRESENCE
Rooted in India. Connected to the World.
🇮🇳 INDIA | Headquarters
Rayonix Tech Private Limited
Delhi · Hyderabad · Mumbai · Chennai · Bangalore
H.O.: Plot 89, 4th Floor, Sector 44, Gurugram – 122003
Phone: +91 89397 92592
Email: info@rayonix.in
🇦🇺 AUSTRALIA | Global Presence
Rayonix Australia Pty Ltd
PO Box 4021, Carlton, NSW 2218, Australia
Email: info@rayonix.au            (phone omitted: placeholder in source)

FOOTER BOTTOM
© 2026 Rayonix. All Rights Reserved.
Privacy Policy | Terms & Conditions
Closing Brand Line: Invisible Warfare. Visible Impact.
```

Render the flags as small inline SVGs, not emoji, because Windows does not draw flag emoji.

### 3.9 Ecosystem companies ("Beyond Integration. Built for Defence.")

**01. X Labs** · Headline: Research. Develop. Innovate.
We focus on specialised research and development to advance indigenous defence capabilities. Our work supports the development of technologies aligned with evolving operational requirements.
Key Focus Areas: Specialised Defence R&D · Indigenous Capability Development · Advanced Technology Research · Mission-Oriented Innovation
Closing Line: Building Indigenous Capabilities for Tomorrow's Battlespace.

**02. neXr Optronics** · Headline: See More. Detect Better.
We develop electro-optical and sensing capabilities that enhance visibility, detection and situational awareness across challenging operational environments.
Key Capabilities: EO/IR Imaging · Thermal Imaging · Polarimetric Thermal Imaging · AI-Based Imaging Systems · 3D LiDAR Perception · Passive RF & GNSS Sensing
Closing Line: Advanced Sensing. Greater Operational Awareness.

**03. MCRAY XTEND** · Headline: Advancing the Future of UAVs.
We focus on advanced UAV manufacturing, bringing aerial platforms and mission-specific capabilities together to support diverse operational requirements.
Key Capabilities: UAV Manufacturing · Fixed-Wing Platforms · Multi-Mission UAVs · Tactical Aerial Platforms · Cargo & Defence Applications
Closing Line: Advancing Aerial Capabilities for Evolving Missions.

### 3.10 Newsroom

**Newsroom** · **The Latest from Rayonix.**
Stay connected with our latest announcements, strategic partnerships, media coverage and developments shaping the future of defence technology.
CTA: Explore News →

Stories (newest first on `/news`):

| # | Slug / destination | Category label | Date | Title | Summary | Buttons |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `/news/guideline-geo-gpr-partnership` (new article page) | DEFENCE TECHNOLOGY \| GLOBAL PARTNERSHIP | 2026-10-27 | Rayonix and Guideline Geo Join Forces in $1.7 Million Defence Technology Deal | Our strategic partnership with Guideline Geo advances drone-based ground-penetrating radar (GPR) solutions, combining AI-driven sensing and multi-sensor integration to strengthen IED detection capabilities. | Read the Announcement → |
| 2 | `/news/sri-lanka-metropolitan-partnership` (new article page) | GLOBAL EXPANSION | `TODO_CONTENT` (sort it second until the date is known) | A Strategic Partnership. A Broader Horizon. Sri Lanka. | We are expanding our global footprint through a strategic partnership with Metropolitan Technologies, bringing advanced defence technologies and intelligence-driven security solutions to Sri Lanka. / The partnership between Roshan Tissera, CEO of Metropolitan Group, and Nat Iyer, Director of Rayonix Australia, marks the beginning of a new chapter in our global expansion. | Explore the Partnership → |
| 3 | External: https://www.shephardmedia.com/news/landwarfareintl/india-drone-industry-ambitions-accelerates-with-xtend-technology-transfer-deal/ | Shephard (Media Coverage) | 2026-04-16 | India's Drone Industry Ambitions Accelerate with XTEND Technology Transfer Deal | The agreement supports technology transfer and local manufacturing, strengthening India's capabilities in AI-enabled tactical and interceptor drone systems. | Discover the Story → |
| 4 | External: TOI link `TODO_CONTENT` (`coverageUrl: null`) | Defence HQ \| TOI (Media Coverage) | 2026-03 (show "March 2026") | Israel's AI Major in $11 Million Deal with Indian Company to Make UAVs Locally | Our partnership with XTEND advances local UAV manufacturing, testing and distribution, supported by technology transfer and autonomous systems. | Explore the Partnership → (`/ecosystem/mcray-xtend`) · Read the Coverage → (hidden while `coverageUrl` is null) |

Article pages for stories 1 and 2: the title as H1, the category label, the date when known, the summary paragraphs as body, a "Back to Newsroom" link, and related links. For story 1, link `/subsurface/detect/gpr` and `/solutions/ied-detection`, and add a "Source" link to Guideline Geo's release: https://www.inderes.se/releases/guideline-geo-wins-17-musd-order-from-a-strategic-partner-in-the-defense-sector. Mark the full article body `TODO_CONTENT`.

---

## 4. Link maps

### 4.1 Contact subjects (URL values)

| Dropdown label | `?subject=` |
| --- | --- |
| Sales & Demonstrations | `sales` |
| Defence Solutions & Enquiries | `defence-solutions` |
| Technology Partnerships | `partnerships` |
| Global Collaborations | `global` |
| Media & Press | `media` |
| Careers | `careers` |
| General Enquiries | `general` |

`/contact` reads `?subject=` to preselect the dropdown and `?product=<slug>` into a hidden field.

### 4.2 Capability → existing page

Capabilities in the "No page" column render as plain text chips: no link, no pointer cursor.

| Area (anchor on /capabilities) | Capability → link | No page |
| --- | --- | --- |
| 01 Sensing (`#sensing`) | EO/IR & Edge AI Imaging → `/surface/detect/optical-radar`, `/aerial/detect/optical-radar` · 3D LiDAR Perception → `/surface/detect/lidar`, `/aerial/detect/lidar` · Polarimetric Thermal Imaging → `/surface/detect/polarimetric`, `/aerial/detect/polarimetric` · Passive RF & GNSS Sensing → `/aerial/detect/rf-gnss` · Fibre-Optic Perimeter Sensing → `/subsurface/detect/das` · Fence-Line Intrusion Sensing → `/surface/detect/efence`, `/surface/detect/vibration` · Ground-Penetrating Radar → `/subsurface/detect/gpr` · Terrain Intelligence → `/surface/detect/terrain-mapping` | none |
| 02 Software (`#software`) | Unified C2 / C3I / C4 / C5 / C6 → `/solutions/iccs` · Real-Time 3D Spatial Intelligence → `/surface/detect/terrain-mapping` · area link → `/subsurface/decide`, `/surface/decide`, `/aerial/decide` | XOS & DMS, Edge AI Compute, Autonomous Mission Execution |
| 03 Platforms (`#platforms`) | Tactical Ground Robotics → `/surface/respond/ugv` · area link → `/ecosystem/mcray-xtend` | Multi-Form-Factor Robotics, Confined-Space Robotics, Swarm Systems, Cross-Domain Autonomy, Mother–Baby Architecture |
| 04 Command (`#command`) | Unified Command & Control → `/solutions/iccs` · Static Command Centres → `/solutions/iccs` · Rudrarakshak → `/solutions/sdrr` · Seeker → `/solutions/facial-recognition` | Mobile Command Systems, Digital Sandtable |
| 05 Weapons (`#weapons`) | Weapon Systems & Accessories → `/surface/respond/weapons-tactical` · Less-Lethal Response Systems → `/surface/respond/non-lethal` | Weapon-Mounted Intelligence, Smart Weapon Management, Smart Target & Training Systems |
| 06 Counter-UAS (`#counter-uas`) | Drone Detection Systems → `/aerial/detect/acoustic`, `/aerial/detect/optical-radar` · Passive RF Detection → `/aerial/detect/rf-gnss` · RF Jamming Systems → `/aerial/respond/rf-jamming` · Kinetic Interception → `/aerial/respond/kinetic-interception` · Net-Based Capture Systems → `/aerial/respond/net-interception` · Laser Interception → `/aerial/respond/laser-interception` · area link → `/domains/aerial` | none |
| 07 Communications (`#communications`) | area CTA → `/contact?subject=defence-solutions` | Tactical Communications, Resilient Networks, Mission Networks |

A capability with two target pages renders as one chip with a small popover or two compact links. Pick whichever fits the existing chip style.

### 4.3 Ecosystem capability → existing page

- neXr Optronics: EO/IR Imaging → both optical radar pages · Thermal Imaging and Polarimetric Thermal Imaging → `/surface/detect/polarimetric`, `/aerial/detect/polarimetric` · AI-Based Imaging Systems → `/solutions/video-analytics` · 3D LiDAR Perception → `/surface/detect/lidar` · Passive RF & GNSS Sensing → `/aerial/detect/rf-gnss`
- Mcray Xtend: Tactical Aerial Platforms → `/surface/respond/drone-response`, `/solutions/warrior-drone-buddy`. Related news: stories 3 and 4.
- X Labs: focus areas are themes, so no links.

### 4.4 Every enquiry CTA → `/contact`

| Where | Button | Target |
| --- | --- | --- |
| Homepage closing band | (single button, label "Get in Touch") | `/contact` |
| Mobile menu | Contact Our Command Team | `/contact` |
| Footer | Contact Us | `/contact` |
| X Labs | Initiate R&D partnership | `/contact?subject=partnerships` |
| 10 solution pages (20 buttons) | Request a demo · Schedule a … demo | `/contact?subject=sales&product=<solution slug>` |
| 28 product pages | New CTA block (Workstream 11) | `/contact?subject=sales&product=<product slug>` |
| Domain overviews, /platforms, /solutions, Secure Communications | CTA band | `/contact?subject=defence-solutions` |
| Ecosystem company pages | CTA | `/contact?subject=partnerships` |
| Careers empty state | Send us your CV | `/contact?subject=careers` |
| Privacy, Terms | Contact us | `/contact?subject=general` |

When you finish, the only `mailto:` links left on the site are the email addresses in the footer and on the Contact page.

---

## 5. Workstreams

Do these in order. Commit after each one.

### WS1 Content and config modules
Create the content modules from Section 3 and `site.ts` (emails, phone `tel:+918939792592`, addresses, LinkedIn `https://linkedin.com/company/rayonix`, contact recipient, flags from Section 2).

### WS2 Header, mega menu, mobile menu, footer
- Top nav: rename "Sub Surface" to **Subsurface**. Point it at the new `/domains/subsurface` overview (WS9). Surface → `/domains/surface`, Aerial → `/domains/aerial`, Solutions → `/solutions`, Company → `/about`.
- In the Subsurface menu, rename the tab "Response" to **Respond** to match Surface and Aerial.
- Rebuild the Company mega menu to the Section 3.2 structure using the existing tab pattern. Hide the X Factor tab behind the flag.
- Make the mobile menu the same: same items, same order, Contact → `/contact`.
- Footer per 3.8. Link targets: Capabilities `/capabilities`, Solutions `/solutions`, Platforms `/platforms`, Technologies `/ecosystem`, About Us `/about`, Mission & Vision `/about#mission`, Leadership `/about#leadership`, Newsroom `/news`, Contact Us `/contact`. Add **Build With Us** `/careers` at the end of the Company column. Phone and emails become `tel:`/`mailto:` links. Rename "Terms of Use" to "Terms & Conditions". Keep the newsletter form.

### WS3 About (`/about`)
Sections in order: Hero (`#approach`) with the four pillars as cards (4-up desktop, 2-up tablet, stacked mobile) · Mission (`#mission`) as one large statement · Vision (`#vision`) as a three-step sequence (today, tomorrow, future) · Leadership (`#leadership`) as two cards (initials avatar, name, title, quote, focus tags) · the existing Certifications and Partners sections · closing band using the 3.4 teaser → `/contact`. Remove the old hero copy and the Global Presence section. Breadcrumb: Home / Company / About Us. Update the page title and description to match the new copy.

### WS4 Contact (`/contact`) and `/api/contact`
- Page sections: Hero · enquiry form with the contact details beside it on desktop and below it on mobile · Build With Us band → `/careers#open-positions` · Our Global Presence (`#global-presence`) · closing line.
- Form: Full Name (required) · Business Email (required; relabel to "Email" when the subject is Careers) · Company / Organisation (required except for Careers) · Phone Number (optional, with country code) · LinkedIn Profile (optional URL) · Subject (required, preselected from `?subject=`) · hidden Product from `?product=` · Message (required) · consent checkbox (required) linking to `/privacy` · submit "SEND ENQUIRY →". Validate on the client and the server. Show inline errors, a success state and a failure state. Disable the button while the request is in flight.
- Backend: add `functions/api/contact` on the same pattern as `functions/api/newsletter`. Store each submission the same way the newsletter does. Send a notification email through a provider configured by env vars (for example `RESEND_API_KEY`, `CONTACT_TO`, default `info@rayonix.in`). If no provider key is set, store the submission and log it. Add Cloudflare Turnstile (`TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`) and skip verification when the keys are not set, for local dev. Return JSON `{ ok: true }` or `{ ok: false, error }` with the right status codes. Only allow POST. Never commit secrets. Document the env vars in the README.
- Rewire every CTA per 4.4.

### WS5 Build With Us (`/careers`)
Hero per 3.6, with "EXPLORE OPEN POSITIONS →" scrolling to `#open-positions`. The roles come from `src/content/careers.ts` (title, team, location, type, applyUrl), which starts as an empty array. Empty state: "No open roles right now." plus a "Send us your CV" button → `/contact?subject=careers`. Remove the old placeholder copy and the stub CTAs.

### WS6 Ecosystem
- `/ecosystem` hub: H1 "Beyond Integration. Built for Defence.", then three cards (number, name, headline, intro, link).
- `/ecosystem/nexr-optronics` and `/ecosystem/mcray-xtend` on one company template: hero (eyebrow = company name, headline, intro) · capability grid linked per 4.3 · closing-line band · CTA → `/contact?subject=partnerships` · related news (Mcray Xtend: stories 3 and 4).
- `/ecosystem/x-labs`: replace only the hero and focus-area block with 3.9, add the closing line, and keep the rest of the page. Fix "View product" → `/subsurface/detect/gpr`, "Explore open R&D roles" → `/careers#open-positions`, and "Initiate R&D partnership" → `/contact?subject=partnerships`.

### WS7 Capabilities (`/capabilities`, new) and homepage tabs
- New page: the 3.7 intro, then seven sections with the anchors from 4.2 (number, name, headline, description, capability chips). Breadcrumb Home / Capabilities.
- Homepage "One Connected Defence Ecosystem" section: add the intro paragraph. Each of the seven tab panels shows its headline, description and chips (linked per 4.2), plus "Explore →" to `/capabilities#<anchor>`. The descriptor lines that have a pointer cursor but no action either get a link or lose the pointer.

### WS8 Newsroom
- Put news in one data file. Add the four stories from 3.10. Set the four old placeholder stories (Aero India, Extreme Cold Testing, X Labs Swarm-D, Australia Canberra facility) to `published: false` and leave them out of the listing, the homepage and the sitemap.
- Filters on `/news`: All · Announcements · Media coverage.
- Media coverage cards link out (new tab). Announcement cards go to their new article pages.
- Delete the `/news/xtend-coverage` and `/news/shephard-coverage` routes (redirects in WS12).
- Add a "Media enquiries" link on `/news` → `/contact?subject=media`.

### WS9 Domain overviews, `/platforms`, Solutions hub (built from existing copy only)
- `/domains/subsurface` (new; today that URL serves a copy of GPR, so find and remove that), `/domains/surface` and `/domains/aerial`. Hero: reuse each domain's existing copy (the mega menu featured card and, for Surface and Aerial, the current placeholder sentence). Then sections `#detect`, `#decide` and `#respond` as cards built from the mega menu items (title, description, link). Finish with a CTA band → `/contact?subject=defence-solutions`. Remove the stub CTAs.
- `/platforms`: H1 "Platforms", then three cards built from the three mega menu featured cards → the three domain overviews.
- `/solutions`: keep the eyebrow, H1 and first sentence. Remove "Detailed solution portfolios will be published shortly." Add the ten solutions as cards grouped like the menu (Defence & Homeland 7, Critical Infrastructure Protection 1, Enterprise 2), using the menu descriptions. Finish with a CTA band.

### WS10 Homepage
- Hero: "SEE BEYOND →" as a button → `#battlespace`.
- "The Future of Defence Is Integrated" (`#battlespace`): add "Explore Capabilities →" → `/capabilities`.
- "Detect. Decide. Respond.": under each card, three small links "Subsurface · Surface · Aerial" → `/domains/<domain>#detect` (or `#decide` / `#respond`).
- "Beyond Integration. Built for Defence.": the three cards get the 3.9 headline and intro, each linking to its page.
- "Explore Rayonix": keep About / Ecosystem / Careers (label "Build With Us"). Replace the two coverage cards with the Newsroom block from 3.10 (heading, intro, newest three or four stories, "Explore News →"). If the layout cannot hold it, make the Newsroom block its own section right after.
- Global presence map section: add "Explore global presence" → `/contact#global-presence`.
- Closing band: replace "Mission Starts Here." and its three mailto buttons with the 3.4 teaser and one "Get in Touch" button → `/contact`.

### WS11 Audit fixes across templates
1. **Product page CTA block**: add the solution pages' end-of-page CTA block to the product template (all 28 pages under `/subsurface`, `/surface`, `/aerial`), with label "Schedule a {Product} demo" → per 4.4. Also add "Related" links to the same domain's Detect, Decide and Respond pages.
2. **Placeholder CTAs**: no page may still end with "Explore GPR Platform" / "Return to Operations". Replace them with a CTA that fits the page (Privacy and Terms → `/contact?subject=general`).
3. **Privacy and Terms**: keep the current sentence. Rename Terms to "Terms & Conditions" (H1, title, footer). Mark the full legal text `TODO_CONTENT`.
4. **Surface and Aerial Decide**: hide the Use Cases block behind a flag (Section 2).
5. **Surface optical radar title**: drop the word "aerial". Make it "Optical radar | Surface | Rayonix".
6. **Breadcrumbs**: make the middle crumbs links. Subsurface / Surface / Aerial → domain overview; Detect / Decide / Respond → `/domains/<domain>#<stage>`; Solutions group (e.g. "Defence & Homeland") → `/solutions#<group>`; Company → `/about`.
7. **Naming**: use "Subsurface" everywhere (nav, breadcrumbs, titles). Use "Fibre Optic DAS" in the menu and "Fibre optic DAS" in the page title and H1 (British spelling throughout).
8. **Titles**: fix the title template that doubles the suffix (`/news` shows "Rayonix Defence Technologies" twice). Coverage pages are removed. No title may contain a URL slug.
9. **Open Graph**: product and solution pages have no `og:image`. Add the site default OG image (the one the homepage uses) in their metadata.
10. **Alt text**: add descriptive `alt` to content images on About (12 missing), X Labs (10), News (3) and the homepage (2). Decorative images get `alt=""`.
11. **Animated headings**: the letter-by-letter H1 component makes screen readers read "G P R GPR". Add `aria-hidden="true"` to the animated letter spans and keep the `sr-only` copy.
12. **Duplicate route**: remove `/sub-surface/...`.

### WS12 Redirects, sitemap, metadata
- Add 301 redirects in the form the host supports (for a static export on Cloudflare Pages, a `public/_redirects` file):
  - `/news/xtend-coverage` → `/news`
  - `/news/shephard-coverage` → `/news`
  - `/news/aero-india-integrated-suite`, `/news/extreme-cold-testing-gpr-18000-ft`, `/news/x-labs-swarm-d-loitering-munition`, `/news/australia-bilateral-integration-facility-canberra` → `/news`
  - `/sub-surface/*` → `/subsurface/:splat`
  - `/terms-of-use` → `/terms`, but only if such a route exists
- Sitemap: add `/contact`, `/capabilities`, `/careers`, `/platforms`, `/solutions`, `/domains/subsurface`, `/domains/surface`, `/domains/aerial`, `/ecosystem`, `/ecosystem/nexr-optronics`, `/ecosystem/mcray-xtend`, `/news/guideline-geo-gpr-partnership`, `/news/sri-lanka-metropolitan-partnership`, `/surface/decide`, `/aerial/decide`, `/privacy` and `/terms`. Remove the retired news URLs.
- Every new page gets a title, a meta description (from its own copy), a canonical tag (keep the existing `https://rayonix.com` base; do not change the domain) and the default OG image.

### WS13 Verify and report
1. `npm run lint` (if present) and `npm run build` must pass with no new warnings you can avoid.
2. Write `scripts/check-links.mjs` and run it against the built output. It crawls every built HTML file and fails on:
   - any internal `href` that does not resolve to a built page or a redirect
   - any `#anchor` that does not exist on its target page
   - any remaining "Explore GPR Platform" or "Return to Operations"
   - any `mailto:` outside the footer and the Contact page
   - any page without exactly one H1
   - any `<img>` without an `alt` attribute
   Add it as `npm run check:links`.
3. If Wrangler is available, run the site with `wrangler pages dev` and submit the contact form once with test data to confirm the success state (no provider key needed).
4. Print a final report:
   - pages created or changed, each with one line on what changed
   - every `TODO_CONTENT`, with file and line
   - flags and defaults from Section 2, still to confirm with the client
   - env vars to set in Cloudflare Pages
   - anything you skipped, and why

## 6. Out of scope

Do not change the canonical domain, the visual design system, the product or solution page copy (beyond the fixes listed above), or the newsletter backend. Do not push or deploy.
