# vibecheck

> A lightweight, zero-cost daily 30-second *kumustahan* web app designed to replace performative *"Okay lang"* replies with honest, low-friction peer check-ins.

[![Status](https://img.shields.io/badge/status-live%20on%20Vercel-brightgreen.svg)](#features--status)
[![Deployment](https://img.shields.io/badge/deployed-Vercel-black.svg)](https://vibecheck3csc.vercel.app)
[![Backend](https://img.shields.io/badge/backend-Upstash%20Redis-00E9A3.svg)](#architecture--tech-stack)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Live App:** [vibecheck3csc.vercel.app](https://vibecheck3csc.vercel.app)

---

## Problem

In everyday college life, students, friends, and family members frequently experience intense academic pressure, emotional exhaustion, and silent struggles. Although we constantly interact within shared digital spaces and group chats, genuine emotional check-ins rarely happen. Bound by propriety (*hiya*) and the tendency to suppress one's opinions, individuals routinely default to saying *"Okay lang"* ("I am fine") to avoid social disapproval or burdening others. Furthermore, the Filipino cultural trait of passive resiliency paired with a lack of self-analysis and self-reflection often leads peers to merely endure internal distress without examining what lies beneath. Over time, this habit of projecting a fabricated image of wellness creates a barrier between individuals, leaving many to suffer in isolation despite being surrounded by peers.

---

## Proposed Solution

To address this everyday problem, our group developed and deployed **"vibecheck,"** a lightweight, zero-cost web application hosted on Vercel that facilitates a daily 30-second *kumustahan*. Rather than adding another noisy chat feed, the app presents one simple daily prompt—such as *"Kumusta ka today?"* or *"Anong pinakamabigat sa'yo ngayon?"*—allowing groupmates, classmates, and family members to tap an honest 1–5 response in seconds. The interface displays a clean, non-intrusive Pulse Board showing who is doing well and who needs support. Because the web app requires zero login friction, supports shareable private room links, and takes less than half a minute to answer, it is practical and sustainable for daily use. Whenever a member's status indicates they are struggling, the rest of the group immediately initiates a genuine, offline or one-on-one *kumustahan*.

---

## Ethical & Philosophical Framework

Built for our undergraduate **Ethics Proposal-for-Change Project (`026.26.ETHICS`)** at the **University of Santo Tomas — College of Information and Computing Sciences (3CSC, Group 2)**, `vibecheck` translates core course frameworks into a repeatable daily habit:

- **The Elements of the Interhuman — Buber (1957/1965):** Moves group life beyond *"The Social"* to *"The Interhuman"* by dismantling *"Seeming"* (projecting a false *"I'm fine"* image) in favor of authentic *"Being."* Reaching out when a peer signals distress practices *"Personal Making Present"* and *"Confirmation,"* creating space for genuine *"Unfolding"* without judgment.
- **Filipino Culture & Ethics — Enriquez (1992); Licuanan (1994):** Addresses the tension between *pakikisama* (mere outward conformity) and true *pakikipagkapwa-tao* (recognizing a shared identity and inner self). Transforming *hiya* and *kanya-kanya* syndrome into personal initiative and active solidarity honors a collectivistic understanding of self rooted in community.
- **Moral Character & Development — Vessels (1998); Narvaez & Rest (1995):** Cultivates compassionate commitment to individual and group welfare (Vessels) while operationalizing the Four Ethical Components (Narvaez & Rest): sharpening *Ethical Sensitivity*, guiding *Ethical Judgment* and *Ethical Motivation*, and culminating in *Ethical Action*.
- **Human Freedom & Reflective Morality — Kavanaugh (1970); Aguas (2020); Scheler (1913–1916/1973):** Exercises Kavanaugh's *Power of Distance* to step back from automatic routine, elevating daily greetings from *Customary Morality* into *Reflective Morality*—a deliberate *Human Act* performed with knowledge, freedom, and voluntariness (Aguas) that honors Scheler's *Spiritual Values* over fleeting distractions.

<details>
<summary><strong>References (APA 7th)</strong></summary>

- Aguas, J. J. S. (2020, June 26). *Lectures in Ethics - 2 Nature of Ethics - Jove S Aguas* [Video]. YouTube. https://youtu.be/qjHeHh597aY
- Buber, M. (1965). Elements of the interhuman (R. G. Smith, Trans.). In M. Friedman (Ed.), *The knowledge of man: Selected essays* (pp. 72–88). Harper & Row. (Original work published 1957)
- Enriquez, V. G. (1992). *From colonial to liberation psychology: The Philippine experience*. University of the Philippines Press.
- Kavanaugh, J. F. (1970). *Human realization: An introduction to the philosophy of man*. Corpus Books.
- Licuanan, P. B. (1994). A moral recovery program: Building a people—building a nation. In M. B. Dy Jr. (Ed.), *Values in Philippine culture and education: Philippine philosophical studies I* (pp. 35–54). Council for Research in Values and Philosophy.
- Narvaez, D., & Rest, J. R. (1995). The four components of acting morally. In W. Kurtines & J. Gewirtz (Eds.), *Moral behavior and moral development: An introduction* (pp. 385–400). McGraw-Hill.
- Scheler, M. (1973). *Formalism in ethics and non-formal ethics of values: A new attempt toward the foundation of an ethical personalism* (M. S. Frings & R. L. Funk, Trans.). Northwestern University Press. (Original work published 1913–1916)
- Vessels, G. G. (1998). *Character and community development: A school planning and teacher training handbook*. Praeger.

</details>

---

## Features & Status

**v1.0 Live on Vercel** — [vibecheck3csc.vercel.app](https://vibecheck3csc.vercel.app)

- [x] Compartmentalized tabbed interface (`Check In` and `Pulse Board`) with monochrome line icons
- [x] 30-second daily check-in flow (1–5 mood scale, contextual tags, and optional one-line reflection)
- [x] Programmatic 5-level brand octopus mascot SVG with unified gradients and continuous idle/ambient physics
- [x] Dynamic room scoping (`?room=<code`) with 1-click shareable GC invite links and lightweight saved profiles
- [x] Real-time multi-device sync via Upstash Redis with dynamic `Live` / `Offline` indicator and background polling
- [x] Light and Dark mode toggle (with system preference detection and `localStorage` persistence)
- [x] Zero-dependency 8-bit micro-sound effects synthesized via the Web Audio API (with mute toggle)
- [x] Weekly Vercel Cron keep-alive to prevent free-tier database inactivity archiving
- [ ] Automated 24-hour prompt rotation and daily board reset

---

## Architecture & Tech Stack

- **Frontend (`/public`):** Static HTML5, CSS3, and Vanilla JavaScript (`index.html`, `styles.css`, `app.js`) with inline SVG iconography and Web Audio API sound synthesis
- **Backend (`/api/pulses.js`):** Vercel Serverless Function (Node.js) handling room-scoped `GET` and `POST` endpoints, member profiles, per-user status replacement, and graceful `localStorage` fallback
- **Database:** Upstash Redis (`@upstash/redis`), supporting both `KV_REST_API_*` and `UPSTASH_REDIS_REST_*` environment variables
- **Hosting & CI/CD:** Vercel (auto-deployed from `main`, with a weekly keep-alive cron job in `vercel.json`)

```text
vibecheck/
├── api/
│   └── pulses.js             # Serverless API endpoint (room-scoped Upstash Redis sync)
├── public/
│   ├── app.js                # State management, dynamic SVG mascot, Web Audio SFX, & API sync
│   ├── index.html            # Compartmentalized Check In / Pulse Board UI & Ethics modal
│   ├── styles.css            # Light/Dark theming, responsive layout, & mascot animations
│   └── favicon_vibecheck.svg # Brand mascot vector asset
├── package.json              # Dependencies (@upstash/redis)
├── vercel.json               # Routing & weekly Redis keep-alive cron configuration
└── README.md
```

---

## Local Development

```bash
# 1. Clone the repository
git clone [https://github.com/anton-buen/vibecheck.git](https://github.com/anton-buen/vibecheck.git)

# 2. Install dependencies
cd vibecheck
npm install

# 3. Configure environment variables (optional for live Redis sync)
# Create a .env.local file with either KV_REST_API_* or UPSTASH_REDIS_REST_* credentials:
# KV_REST_API_URL="your_upstash_rest_url"
# KV_REST_API_TOKEN="your_upstash_rest_token"

# 4. Run locally with Vercel CLI (serves both /public and /api/pulses)
npx vercel dev
```

*(Note: If Redis credentials are omitted locally, `/api/pulses` returns a `503` fallback flag so the frontend runs cleanly in local-only mode.)*

---

## Team — 3CSC Group 2 🐯🐯🐯

- [@anton-buen](https://github.com/anton-buen) — Buenafe, Antonio III B.
- [@eafian](https://github.com/eafian) — Fian, Althea Kate P.
- [@dwun03](https://github.com/dwun03) — Ilano, Dwayne Anthony E.
- [@stephenctrl](https://github.com/stephenctrl) — Pangan, Marc Stephen S.

---

## License

Distributed under the MIT License. See `LICENSE` for details.
