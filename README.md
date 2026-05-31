# Production-Grade SDE Developer Portfolio

This is a personal, SDE-focused systems and full-stack engineering portfolio. It is designed to demonstrate clean architectural principles, low-level systems understanding, telemetry instrumentation, and production-quality engineering to recruiters and hiring managers.

Live Site: [loveshah.vercel.app](https://loveshah.vercel.app)  
Resume: [Download PDF Portfolio Resume](public/resume.pdf)

---

## 🛠️ The Engineering Stack

- **Core Framework**: [Next.js 16 (App Router)](https://nextjs.org/) + [TypeScript](https://www.typescriptlang.org/) (Strictly Typed)
- **Styling & UI**: [Tailwind CSS v4](https://tailwindcss.com/) + [Framer Motion](https://www.framer.com/motion/) (A11y Compliant)
- **Database Layer**: [MongoDB](https://www.mongodb.com/) via [Mongoose ODM](https://mongoosejs.com/) (Connection caching)
- **Scroll Physics**: [Lenis](https://lenis.darkroom.engineering/) for sub-pixel smooth scrolling kinetics
- **Testing**: Native Node.js Assertion Suite (Zero dependency, high performance)
- **CI / CD Pipeline**: [GitHub Actions](https://github.com/features/actions) for automated syntax audits and static compiling

---

## 🚀 Advanced Production Capabilities

### 1. High-Signal SDE Intro & Positioning
- **Hero & Badge UI**: Repositions the candidate as someone who designs, ships, and sustains actual production systems. Emphasizes skills in Node.js/TypeScript, backend performance, and C++ systems code.
- **CTAs**: Instant smooth scroll anchors targeting detailed projects, interactive playgrounds, and contact channels.

### 2. Grouped Expertise & Light Timeline Journey
- **SDE-Explicit Skill Domains**: Categorizes expertise into Languages (C++, Python, Java, TS, SQL), Web & Frontend, and Backend & Infrastructure. 
- **Timelined Journey**: Uses lightweight, custom CSS brand indicators (Deloitte, AWS, Aqua Overseas) and action-driven resume bullet points representing concrete business impact.

### 3. Detailed Case Studies & Next.js Dynamic Routing
- **Featured Vertical Layout**: Replaces basic grids with highly readable, vertical **Featured Case Studies** (Leazo, bitAstra StackIT, House Price Predictor, SRRSS) detailing Problem Statements, role-specific SDE impact, and systems topology.
- **Dynamic Project Routes (`/projects/[slug]`)**: Clicking through a case study triggers a dynamic App Router page rendering detailed systems topologies, specific challenges, solutions, and glowing load-test metric benchmarks.
- **More Projects Grid**: Secondary workspace grid for simple prototypes and academic archives.

### 4. Interactive "Concurrency Visualizer" Playground
- **The Concept**: Visualizes a thread-safe Queue under a Multi-threaded Producer-Consumer scenario to prove deep understanding of systems programming (C/C++ `pthread_mutex_t`).
- **Sim Controls**: Slider to vary processing threads (1–6), duration delay, and a **Mutex Lock Toggle**.
- **Race Condition Mode**: Disabling locks visually showcases data double-allocation, thread collisions, and index pointer corruption with clear terminal logs and red warning alerts.

### 5. Secure Contact Form & Rate-Limited API Route (`/api/contact`)
- **Rate-Limiter**: Implements an in-memory IP sliding-window rate limiter (Max 3 submissions per minute) to prevent bot spam and DDoS attempts.
- **Validation**: Enforces strict server-side validation bounds (email regex, message and name length limits).
- **Dual-Persistence Pipeline**: Saves submissions directly to MongoDB via cached Mongoose connections if `MONGODB_URI` is present, falling back gracefully to writing JSON logs locally to avoid local development crashes.

### 6. Instrumentation & Quality Gates
- **Telemetry Analytics**: Includes a privacy-friendly telemetry helper that tracks pageviews and playground button clicks, fully respecting client `Do Not Track (DNT)` headers.
- **Native Test Runner**: Native Node.js assertions (`node run-tests.js`) verifying class merging and email validations.
- **CI Pipeline**: Automated GitHub Actions running native tests, ESLint syntax audits, and Next.js builds on every push/PR.

---

## 💻 Local Setup & Development

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/LoveShah21/Love-Shah-Portfolio.git
cd Love-Shah-Portfolio
npm install
```

### 2. Set Up Environment Variables (`.env`)
Create a `.env` file in the root directory:
```env
# Mandatory: SMTP Authentication credentials
SMTP_USER=loveshah4682@gmail.com
SMTP_PASS=your_email_app_password

# Optional: SMTP Server Details (defaults to Google SMTP secure configuration)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465

# Optional: PostHog Analytics Instrumentation Key
NEXT_PUBLIC_POSTHOG_KEY=your_posthog_key
```

### 3. Run Native Unit Tests
```bash
npm test
```

### 4. Boot Up Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to inspect.

### 5. Build for Production Release
```bash
npm run build
```

---

## 🔒 Security, SEO & Accessibility (A11y)
- **JSON-LD Schema**: Injects Google-compliant structural schema mappings defining a Software Engineer profile.
- **Sitemap & Robots**: Static index maps configured inside the public directory.
- **Accessibility**: Standard semantic HTML tags, keyboard navigation, and aria-labels active across LimelightNav and input buttons.
