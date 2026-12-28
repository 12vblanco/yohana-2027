# Project Spec: Yohana Frias — Portfolio Website (DRAFT v0.1)

> Status: Draft for review with Yohana. Everything here is open to change based on her feedback and the content she can actually supply.

---

## 1. The Problem / Purpose

Yohana Frias is an exhibition designer and head of media design at a national museum, with international training (British Museum ITP), a UK master's degree, and a growing profile as a speaker. Her current online presence (a college-era Wix site) does not reflect the level of her work and does nothing to demonstrate her core skill: designing spaces that guide people through a story.

This site's job is to *demonstrate* that skill rather than describe it. The visitor should experience being guided through a designed space.

**Core concept: the website is itself an exhibition, and Yohana is the subject.**

The visitor does not scroll a page top to bottom. They enter a space. The site is a 360° interactive storytelling experience: the hero is a navigable room with doors, and each door leads into a gallery. Within galleries, scroll-driven narrative sequences (The Boat-style scrollytelling) tell the stories.

Her MA dissertation on museum lobbies as thresholds (first impressions, dwelling time, orientation) is the intellectual anchor for the entrance experience.

## 2. Users / Audience

- **Museum directors, curators, and cultural institutions** (PH and international) evaluating her for exhibition design work — the primary audience for the case studies.
- **Event and conference organisers** considering her as a speaker or workshop facilitator.
- **Peers and the museum professional network** (British Museum ITP network, museum associations) — reputation and shareability.
- **Press / feature writers** looking for bio, photos, and project facts quickly.
- **Students and younger audiences** who see her as a role model (e.g. her high school graduation speech).

Note: several of these audiences will arrive **on mobile via a shared link** (LinkedIn, email, group chats). See Section 8 — mobile cannot be an afterthought even if the desktop experience is the flagship.

## 3. MVP Features

### 3.1 The Threshold (hero / entrance)
- A 360° room the visitor can look around in (mouse drag / pointer move on desktop).
- Doors/openings in the room lead to each gallery. Entering a door is the navigation.
- Atmosphere over information: her name, a one-line thesis ("I design exhibitions that tell stories"), minimal UI.
- Subtle nod to her dissertation (e.g. a small wall label about thresholds and dwelling time).
- A discreet conventional fallback menu (accessible, always available, also serves reduced-motion users and search engines).

### 3.2 Gallery: The Designer (about)
- Her positioning statement: "I am a Designer, not an Artist."
- Career arc as a narrative sequence: NMP curatorial teams → British Museum ITP fellow (2018) → MA Heritage and Exhibition Design, Edinburgh Napier → Head of Media Design.
- Downloadable CV, press-ready bio and photo.

### 3.3 Gallery: Exhibitions (flagship case studies)
- 3–4 flagship projects told as scrollytelling chapters (candidates, to confirm with Yohana): Encuentros (Baler), Inamuhun (Batanes), Panata / Black Nazarene, Hibla travelling exhibition (Japan).
- Each chapter follows the "concept to gallery" spine: concept/sketch → floor plan → fabrication/installation → opening, with cross-fading/parallax imagery.
- Remaining projects in a compact archive grid with label-style captions.

### 3.4 Gallery: Media Design
- Panels, brochures, banners, video production, photography.
- A dedicated moment for bilingual layout design (her distinctive specialism), ideally an interactive before/after or EN↔local-language panel comparison.
- Embedded video (exhibition teasers) — lazy-loaded.

### 3.5 Gallery: The Map (travels and reach)
- Interactive map at two scales:
  - **Philippines**: Manila, Baler, Batanes, Marinduque, Los Baños, provincial branch museums.
  - **World**: Japan (Hibla), UK (British Museum, Norfolk, Edinburgh), plus other talk locations.
- Animated travel arcs drawn on scroll/interaction; pins open cards linking to the relevant case study or talk.
- Doubles as alternative navigation: browse the work geographically.
- Pin types distinguished: exhibition designed / talk given / training / study.

### 3.6 Gallery: Sharing the Work (talks, workshops, writing)
- Talks and workshops as a timeline or programme/ticket-stub cards (hosts include British Museum, universities, museum associations).
- Blog posts and press features as an outbound reading list.
- Closing beat: the high school graduation speech — "from the museum back to where it started."

### 3.7 Exit: Contact
- "Planning an exhibition? Get in touch."
- Contact form in a format that fits the theme — **format TBD, ideas to explore**: a visitor's book / guestbook, an exhibition loan request form, a museum comment card.
- Direct links: email, LinkedIn, Instagram.

### 3.8 Cross-cutting
- **Exhibition labels as UI motif**: captions formatted like object labels (title, date, medium, provenance).
- **Bilingual flourish** in headings (English with Filipino subtext) — confirm wording with Yohana.
- **Optional ambient sound** (gallery hush, installation sounds), off by default, visible toggle.
- **Reduced-motion mode / calm reading mode**: full content accessible as a simple linear layout. On-brand (her dissertation covers overwhelming environments and neurodivergent visitors) and worth mentioning on the site itself.
- SEO basics despite the interactive shell: prerendered/indexable content per gallery, proper meta/OG images.

### Explicitly out of scope (v1)
- CMS / admin panel (content is code + structured data files; revisit if she updates often)
- Blog hosted on-site (link out to existing articles)
- Multi-language full site translation (bilingual is a design motif, not full i18n — confirm)
- E-commerce, newsletter, analytics beyond a lightweight privacy-friendly counter

## 4. The Data / Content Model

Content lives in structured files (JSON/MD), no database. Rough draft entities:

- **Project**: slug, title, type (exhibition | media | video | photography), flagship (bool), year, location (name + lat/lng), role, description, narrative chapters [{ heading, body, media[] }], credits/permissions note.
- **Talk**: title, host, location (+ lat/lng), date, type (talk | workshop | lecture), outline[], link.
- **Article**: title, publication, date, url, summary.
- **MapPoint**: derived from projects + talks; type, scale (ph | world), linked entity.
- **Gallery**: id, name, door label, theme colour/texture, entry order.

### Content inventory needed from Yohana (critical path)
- High-res photos per project (installs, process shots, sketches, floor plans)
- Which floor plans / internal documents she has **permission to publish** (NMP work — ask early)
- Definitive project list with dates, locations, her exact role
- Definitive talk/workshop list with hosts, dates, locations
- Preferred bio (short + long), CV, press photo
- Video links, article links
- Any material from the graduation speech she's comfortable sharing

## 5. Tech Stack (proposed)

- **React + Vite** (SPA with prerendering for SEO; fits existing GSAP/React workflow)
- **Three.js via react-three-fiber + drei** for the 360° room (equirectangular panorama or lightweight 3D scene — decide in prototyping)
- **GSAP ScrollTrigger** for in-gallery scrollytelling; **Lenis** for smooth scroll
- **styled-components or Tailwind** — decide once, apply everywhere
- **Map**: custom SVG maps animated with GSAP (full visual control, no map-tile look) rather than Mapbox/Leaflet — revisit if pin density demands it
- **Media pipeline**: AVIF/WebP with fallbacks, responsive srcset, LQIP/blur-up, lazy loading; self-host video posters, embed YouTube for teasers
- **Hosting**: Netlify or Vercel, custom domain (domain name TBD with Yohana)
- **Form handling**: Netlify Forms or a serverless function + email — no backend

## 6. Business Goals / "How it makes money"

Not a revenue product; success criteria instead:
- Generates inbound enquiries for exhibition design and speaking (form submissions, email clicks)
- Functions as her definitive professional reference (replaces Wix site, linked from LinkedIn/Contra/ITP bio)
- Impresses at first contact — the site itself is the proof of skill
- For Victor: a flagship portfolio piece demonstrating interactive storytelling capability

## 7. Look & Feel

- **Reference for feel**: SBS "The Boat" — deliberate pacing, layered parallax, narrative chapters, restrained typography. Benchmark for *quality of moments*, not total scope.
- Gallery/museum aesthetic: generous negative space, dramatic lighting feel, object-label typography (a serif or grotesque with strong small-caps/label styling), muted palette with per-gallery accent.
- Motion language: slow, weighted, curatorial. Nothing bouncy. Transitions feel like walking, not clicking.
- Sound optional and subtle.
- Art direction to be developed in the prototype phase and reviewed with Yohana before build.

## 8. Open Questions & Risks

1. **Mobile strategy (must decide, not defer).** Options: (a) full 360 room with gyroscope/touch pan, (b) simplified "door menu" on mobile with full galleries intact, (c) linear scroll version of the whole site on mobile. Recommendation: (b) — keep the storytelling galleries, replace the 3D entrance with a designed door-selection screen. A significant share of her audience will first open this on a phone.
2. **Scope of the 360 room.** Photoreal 3D room vs stylised/illustrated panorama vs layered 2D "fake 3D". Affects asset production (who makes the room visuals?), performance, and timeline. Prototype all-in-one candidate.
3. **Fallback and accessibility path** must be first-class: keyboard navigation of doors, reduced-motion linear mode, screen-reader landmarks. Build it in from the start, not retrofitted.
4. **Image permissions** for NMP material — could reshape which projects can be flagships. Ask Yohana first.
5. **Performance budget**: 360 assets + flagship imagery + GSAP. Set a budget early (e.g. < 2.5s LCP on the fallback entry, textures lazy-loaded after first paint).
6. **Contact form format** — decide during design.
7. **Domain name** — hers to choose; needed before launch planning.
8. **Timeline/effort honesty**: the 360 entrance is the single most expensive item. If timeline pressure hits, the cut line is: ship galleries + map + label motif with a beautiful 2D entrance first, add the 360 room as v1.1.

## 9. Next Steps

1. Review this draft with Yohana; collect content inventory (Section 4)
2. Decide open questions 1–2 (mobile, room approach)
3. Prototype the two riskiest pieces in isolation: the 360 entrance and one flagship scrollytelling chapter
4. Convert this spec into `context/project-overview.md` (formatted, with data models) per the workflow
5. Set up repo, CLAUDE.md, and context files; build gallery by gallery
