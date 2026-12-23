# Redesign brief: Gharnata Kabul website

Initiative and direction: **Mohammad Kamal Noori**. Status: **ideas collected, waiting for the company's files** (filled-in checklist, logo, photos, videos). The redesign starts when they arrive.

## What Mohammad asked for
- Take ideas from the group's main website, **https://gharnata.net/**, and make the Kabul site **more attractive and more beautiful** than it.
- **Construction-friendly**: it should look and feel like an architecture and engineering firm, built around real projects, sites and buildings.
- **Advanced, modern animation** and a high-end UI/UX that catches visitors from the first second.
- It must **not look AI-generated**. It should read as a crafted site and as Mohammad's own initiative, with a designer credit.

## What gharnata.net does (studied 23 Dec 2026)
**Technology:** WordPress with the Divi theme, Slider Revolution, jQuery, WOW.js (reveal on scroll), Slick and Swiper sliders.

**Look:**
- **Brand red `#c8090e`**, with dark brown `#3b261e`, white, and a near-black footer (`#1d1d1d`-ish).
- Small accents of teal `#22b6af` and amber `#f1a822`.
- Fonts: **DIN** (headings and navigation, uppercase), DM Sans, Jost, Open Sans and Poppins, so the type is inconsistent.
- **Logo:** "GCE" in red interlocking rings, with "Gharnata Consultant Engineers" underneath.

**Home page, top to bottom:**
1. A top bar with **Get a quote**, phone, email and location, plus a red uppercase menu: Home, Firm (History, Mission/Vision, Team, Careers), Services, Projects, Sustainability, Stakeholders, News, Contact.
2. **A full-screen looping video**: an aerial 3D render of a white urban district. Over it: "Since 2011. **Excellence in Architecture and Engineering.**" and a **Get Started** button.
3. An introduction, "Professional engineering with architectural expertise", with two portrait project images.
4. "GCE's commitment to innovative and sustainable architecture" and a link to the history page.
5. **Counters:** XXL Projects, Completed Projects, Worldwide Branches, Consultant Engineers…
6. "Trusted partner to **500+ companies**" and a quote from the **General Manager, Vidal Pérez**.
7. **320+ completed projects** and a project showcase leading to All Projects.
8. A dark band: "We have a professional team of engineers and consultants", with **Get a quote here**.
9. **News cards**: the Emir of Qatar's visit to the National Archives (interior design by GCE), Quality Day 2023 award, the opening of Aisha Bint Hamad Al Attiyah Hospital.
10. **A carousel of client and partner logos**: Al Mana, GWC, Farrow, Ashghal and others.
11. A dark footer with the cities **DOHA | AMMAN | ISTANBUL | HAMBURG | TORONTO | MADRID**, contact details, and **a developer credit ("Noor Digital Technology")**.

**Strong points to keep, done better:**
- The video hero with an architectural aerial render.
- Confident red branding.
- Numbers that build trust: 2011, 320+ projects, 500+ partners, 6 cities.
- The client logo strip.
- Real news.
- The city list.

**Weak points to beat:**
- Content stays hidden until scroll animations fire, leaving large empty gaps.
- A heavy WordPress and slider setup that loads slowly, which matters a lot on Afghan mobile connections.
- Five different fonts.
- Placeholder text left in a live news item ("We provide entrepreneurs with access to…").
- A dated template feel.

**Precedent:** the group's site already shows a **developer credit in its footer**, so "Designed & developed by Mohammad Kamal Noori" fits the group's own practice. The company still has to approve it.

## Facts the Kabul site must take from the group site
- **Offices:** Doha (headquarters), **Amman (Jordan)**, **Istanbul**, **Hamburg**, **Toronto** and **Madrid**, plus Kabul. The Kabul site currently lists Türkiye, Spain, Germany and Canada without cities, and **is missing Jordan**.
- **Group figures:** founded 2011, **320+ completed projects**, **500+ partner companies**.
- **Headquarters contact:** +974 44 124 292, info@gharnata.net, Aramex Building, 2nd Floor, Wholesale Market Street, Doha (18880).
- **Brand red `#c8090e` and the GCE logo.** Ask the company whether the Kabul site should follow the group red exactly. The current burgundy came from the brief "not red and not dark red".

## Proposed direction (to confirm when the files arrive)
- **Hero:** a full-screen hero with a short, light video (an aerial or 3D render, or Kabul site footage) or the photo slider. It needs a poster image so it shows immediately on slow connections, and a headline that appears line by line.
- **Brand:** the GCE logo and group red as the accent. Deep charcoal and white instead of cream. One typeface family across English, Dari and Pashto: a DIN-like geometric for English, paired with a matching Persian-script face.
- **Projects first:** large photo cards with hover zoom and reveal, a filterable project grid, and project pages with full-width galleries and before/after or progress images.
- **Motion** (smooth, purposeful and fast):
  - smooth scrolling
  - scroll-triggered reveals that never hide content for long
  - animated counters (320+, 500+, 2011)
  - light parallax on large photos
  - a moving client-logo marquee
  - page transitions
  - an animated map line linking Kabul with the group's offices

  Every effect respects "reduced motion" settings and stays light on phones. Likely tools: Motion for React, GSAP ScrollTrigger and Lenis.
- **Trust sections:** client and partner logos, awards and news, the General Manager's or the Kabul lead's message, and certificates.
- **Remove the current "AI-looking" signs:**
  - the cream background
  - fake technical labels (coordinates, "Ø 540", the "drawing register")
  - repeated identical section layouts
  - generic copy

  Use the company's own words from the checklist instead.
- **Credit:** "Designed & developed by Mohammad Kamal Noori" in the footer, with a link (wording and link to be confirmed).

## Waiting for
- The filled-in **checklist** (`docs/Gharnata-Kabul-Website-Information-Checklist.docx`).
- The **GCE logo** files (SVG/PDF, plus a white version) and any brand guide.
- **Photos:** projects, team, office and site work. **Videos:** an aerial or 3D render or site footage, if available.
- **Client and partner logos** the company is allowed to show.
- Mohammad's decisions on: the credit wording and link; cleaning up the repository (planning files, `AGENTS.md`); and commits under his name.
