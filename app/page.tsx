"use client";
import { useState, useEffect, useRef, useCallback } from "react";

const C = {
  bg: "#050810", bg2: "#080d1a", surface: "#0d1526", border: "#1a2540",
  accent: "#00d4ff", accent2: "#7c3aed", accent3: "#f59e0b",
  text: "#e8edf5", muted: "#8892a4",
};
const syne = "'Syne', sans-serif";
const dm = "'DM Sans', sans-serif";

const skills = {
  Backend: ["Node.js", "Express.js", "TypeScript", "PostGraphile", "REST APIs", "DDD Architecture"],
  Frontend: ["React.js", "Next.js", "TypeScript", "Redux", "Redux Toolkit", "Material UI", "Tailwind CSS", "Vite"],
  Database: ["PostgreSQL", "MongoDB"],
  "Integrations & Tools": ["RabbitMQ", "Redis", "Socket.IO", "SSE", "JWT", "Cloudinary", "Stripe", "Razorpay"],
  "DevOps & Cloud": ["Docker", "NGINX", "AWS EC2", "Route53", "Cloudflare", "GitHub Actions"],
};

const experience = [
  {
    role: "Freelance Full-Stack Developer",
    company: "Skillspot",
    location: "Remote (Kannur, India)",
    period: "Apr 2026 – Present",
    isFreelance: true,
    points: [
      "Build and deploy client-facing full-stack web applications end-to-end using React.js, Node.js, MongoDB, and Next.js with responsive UI practices.",
      "Develop SEO-friendly business and tourism websites with package listings, inquiry forms, booking workflows, and live production deployments.",
      "Worked with ERP and billing platforms, building and integrating modules for invoicing, billing, and business process management for clients.",
      "Work directly with clients to gather requirements, design user flows, implement features, handle feedback, and maintain live applications.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Packapeer Academy Pvt. Ltd.",
    location: "Bangalore",
    period: "Oct 2024 – April 2026",
    points: [
      "Full-stack development of scalable enterprise-grade web apps with TypeScript, React, Node.js, PostgreSQL.",
      "Designed PostgreSQL schemas with complex functions, views, CTEs, and advanced SQL techniques.",
      "Built and maintained backend APIs using Node.js, Express, and PostGraphile with modular architecture.",
      "Developed interactive UI components with React and Material UI following Atomic Design patterns.",
      "Integrated RabbitMQ for inter-service communication with producers, consumers, retry & DLQ mechanisms.",
      "Improved security with nonce mechanisms and rate limiting across application modules.",
      "Worked on enterprise ERP platform — student tools, employee portal, finance apps, and LMS.",
    ],
  },
];

const projects = [
  {
    name: "THREADCO",
    subtitle: "Clothing E-Commerce Platform",
    description: "A full-featured modern clothing e-commerce web platform designed for seamless shopping experience, product catalog navigation, and secure checkout workflows.",
    tech: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    features: [
      "Dynamic clothing product catalog & category filtering",
      "Interactive cart, checkout & user management",
      "Responsive, modern storefront design with smooth UI transitions",
    ],
    live: process.env.NEXT_PUBLIC_THREADCO_LIVE_URL,
    github: process.env.NEXT_PUBLIC_THREADCO_GITHUB_URL,
    color: "#ec4899", icon: "🛍️",
  },
  {
    name: "ELEARN",
    subtitle: "Learning Platform",
    description: "A scalable full-stack learning platform offering video-based courses, live tutor interaction, and personalized progress tracking with real-time communication.",
    tech: ["TypeScript", "Node.js", "Express", "React", "MongoDB", "Redis", "Socket.IO", "Stripe", "Tailwind"],
    features: [
      "Real-time chat & video communication for virtual classrooms",
      "JWT + Google OAuth 2.0 + OTP-based authentication",
      "Stripe payment processing with transactional workflows",
      "Course management, enrollment, reviews & progress tracking",
    ],
    live: process.env.NEXT_PUBLIC_ELEARN_LIVE_URL,
    github: process.env.NEXT_PUBLIC_ELEARN_GITHUB_URL,
    color: "#00d4ff", icon: "🎓",
  },
  {
    name: "Blossom Makeup Studio",
    subtitle: "Professional Beauty & Makeup Website",
    description: "An elegant, high-conversion website for Blossom Makeup Studio highlighting bridal services, portfolios, client testimonials, and direct service inquiries.",
    tech: ["React", "JavaScript", "CSS3", "HTML5"],
    features: [
      "Visual gallery portfolio showcasing beauty transformations",
      "Detailed service menu & appointment inquiry integration",
      "Fully responsive luxury design tailored for mobile & desktop",
    ],
    live: process.env.NEXT_PUBLIC_BLOSSOM_LIVE_URL,
    github: process.env.NEXT_PUBLIC_BLOSSOM_GITHUB_URL,
    color: "#f43f5e", icon: "💄",
    isFreelance: true,
  },
  {
    name: "Visit Munroe Island",
    subtitle: "Tourism & Experience Booking Website",
    description: "A travel & tourism platform showcasing backwater tours, homestays, canoe cruises, and authentic local experiences at Munroe Island.",
    tech: ["React", "Next.js", "CSS3"],
    features: [
      "Canoe tour showcase & homestay experience packages",
      "Direct WhatsApp / Call booking integration for travelers",
      "Optimized performance and SEO for local tourism discovery",
    ],
    live: process.env.NEXT_PUBLIC_VISIT_MUNROE_LIVE_URL,
    github: process.env.NEXT_PUBLIC_VISIT_MUNROE_GITHUB_URL,
    color: "#10b981", icon: "🌴",
    isFreelance: true,
  },
  {
    name: "The Royal Island",
    subtitle: "Resort & Retreat Hospitality Website",
    description: "A premium hospitality website tailored for The Royal Island resort, spotlighting luxury stay options, amenities, backwater activities, and room reservations.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    features: [
      "Luxury room showcases and resort property highlights",
      "Interactive booking inquiries & location guide",
      "Sleek responsive design tailored for high-end hospitality branding",
    ],
    live: process.env.NEXT_PUBLIC_ROYAL_ISLAND_LIVE_URL,
    github: process.env.NEXT_PUBLIC_ROYAL_ISLAND_GITHUB_URL,
    color: "#8b5cf6", icon: "🏖️",
    isFreelance: true,
  },
  {
    name: "GEAR4RIDERS",
    subtitle: "E-Commerce Platform",
    description: "A full-stack e-commerce platform for purchasing riding gear with complete user and admin management, multiple payment methods and advanced features.",
    tech: ["Node.js", "Express", "MongoDB", "EJS", "JavaScript", "Bootstrap", "Razorpay"],
    features: [
      "Product catalog, cart, wishlist & order tracking",
      "Session auth, OTP verification & password recovery",
      "Multi-payment: COD, Razorpay, wallet transactions",
      "Coupon system, referral program, return/refund workflows",
    ],
    live: process.env.NEXT_PUBLIC_GEAR4RIDERS_LIVE_URL,
    github: process.env.NEXT_PUBLIC_GEAR4RIDERS_GITHUB_URL,
    color: "#f59e0b", icon: "🏍️",
  },
];

const miniProjects = [
  { name: "Note Zipper", description: "MERN stack note application with authentication and full CRUD operations.", tech: ["MongoDB", "Express", "React", "Node.js"], icon: "📝", github: process.env.NEXT_PUBLIC_NOTE_ZIPPER_GITHUB_URL ?? "#" },
  { name: "CRUD App", description: "User management system with robust authentication and authorization using MERN stack.", tech: ["MongoDB", "Express", "React", "Node.js"], icon: "👥", github: process.env.NEXT_PUBLIC_CRUD_APP_GITHUB_URL ?? "#" },
  { name: "Nalanda LMS", description: "Library management with book CRUD, borrowing/return features using GraphQL.", tech: ["GraphQL", "Node.js", "MongoDB"], icon: "📚", github: process.env.NEXT_PUBLIC_NALANDA_LMS_GITHUB_URL ?? "#" },
  { name: "Taskify", description: "Task management app with assignment, priority tracking, and project management.", tech: ["MongoDB", "Express", "React", "Node.js"], icon: "✅", github: process.env.NEXT_PUBLIC_TASKIFY_GITHUB_URL ?? "#" },
];

function SectionHeader({ eyebrow, title, highlight }: { eyebrow: string; title: string; highlight: string }) {
  return (
    <div style={{ marginBottom: 64 }}>
      <div style={{ width: 48, height: 3, background: `linear-gradient(90deg, ${C.accent}, ${C.accent2})`, borderRadius: 2, marginBottom: 12 }} />
      <p style={{ fontFamily: dm, fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", color: C.accent, textTransform: "uppercase", marginBottom: 12 }}>{eyebrow}</p>
      <h2 style={{ fontFamily: syne, fontSize: "clamp(32px,4vw,52px)", fontWeight: 800, color: C.text, letterSpacing: "-0.02em" }}>
        {title} <span className="gradient-text">{highlight}</span>
      </h2>
    </div>
  );
}

function Nav({ onOpenModal }: { onOpenModal: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = ["About", "Skills", "Experience", "Projects", "Contact"];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(5,8,16,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid #1a2540" : "none",
      transition: "all 0.3s",
    }}>
      <div className="r-nav-inner">
        <span style={{ fontFamily: syne, fontSize: 22, fontWeight: 800, color: "#00d4ff" }}>RKT<span style={{ color: "#e8edf5" }}>.</span></span>
        {/* Desktop links */}
        <div className="r-nav-links">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ color: "#8892a4", fontFamily: dm, fontSize: 14, fontWeight: 500, textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#00d4ff")}
              onMouseLeave={e => (e.currentTarget.style.color = "#8892a4")}>{l}</a>
          ))}
          <button onClick={onOpenModal} style={{ padding: "9px 22px", borderRadius: 999, fontFamily: dm, fontSize: 13, fontWeight: 600, background: "linear-gradient(135deg, #00d4ff, #7c3aed)", color: "#fff", border: "none", cursor: "pointer" }}>Hire Me</button>
        </div>
        {/* Hamburger */}
        <button className="r-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
      {/* Mobile menu */}
      <div className={`r-mobile-menu${menuOpen ? " open" : ""}`} style={{ background: "rgba(5,8,16,0.98)", borderTop: "1px solid #1a2540" }}>
        {links.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{l}</a>
        ))}
        <button onClick={() => { setMenuOpen(false); onOpenModal(); }} style={{ color: "#00d4ff", fontWeight: 600, background: "none", border: "none", cursor: "pointer", padding: "14px 24px 20px", fontFamily: dm, fontSize: 14, textAlign: "left" }}>Hire Me →</button>
      </div>
    </nav>
  );
}

function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="about" className="hero-grid" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: C.bg }}>
      {/* Orbs */}
      <div style={{ position: "absolute", width: 500, height: 500, top: "10%", left: "-150px", borderRadius: "50%", background: C.accent, filter: "blur(100px)", opacity: 0.12, pointerEvents: "none" }} />
      <div style={{ position: "absolute", width: 400, height: 400, bottom: "10%", right: "-100px", borderRadius: "50%", background: C.accent2, filter: "blur(100px)", opacity: 0.1, pointerEvents: "none" }} />

      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "130px 32px 80px", display: "grid", gridTemplateColumns: "1fr auto", gap: 80, alignItems: "center", position: "relative", zIndex: 1, width: "100%" }}>
        <div>
          <span className="availability-tag">Available for opportunities</span>
          <h1 style={{ fontFamily: syne, fontSize: "clamp(52px,7vw,88px)", fontWeight: 800, lineHeight: 1.02, margin: "24px 0 16px", letterSpacing: "-0.03em" }}>
            <span style={{ color: C.text }}>Rishikesh</span><br />
            <span className="gradient-text">K T</span>
          </h1>
          <p style={{ fontFamily: syne, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: C.accent, textTransform: "uppercase", marginBottom: 20 }}>MERN Stack Developer</p>
          <p style={{ fontFamily: dm, fontSize: 15, lineHeight: 1.8, color: C.muted, maxWidth: 460, marginBottom: 40 }}>
            Full-Stack Engineer with 2+ years building scalable web applications. Specializing in TypeScript, Node.js, React, and PostgreSQL with a focus on clean architecture and exceptional UX.
          </p>
          <div style={{ display: "flex", gap: 16, marginBottom: 40, flexWrap: "wrap" }}>
            <a href="#projects" style={{ padding: "13px 30px", borderRadius: 999, fontFamily: dm, fontSize: 14, fontWeight: 600, background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})`, color: "#fff", textDecoration: "none" }}>View Projects →</a>
            <button onClick={onOpenModal} style={{ padding: "13px 30px", borderRadius: 999, fontFamily: dm, fontSize: 14, fontWeight: 600, border: `1px solid ${C.border}`, color: C.text, background: "rgba(255,255,255,0.02)", cursor: "pointer", transition: "border-color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = C.accent}
              onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>Get In Touch</button>
          </div>
          <div style={{ display: "flex", gap: 28 }}>
            {[
              ...(process.env.NEXT_PUBLIC_GITHUB_URL ? [{ l: "GitHub", h: process.env.NEXT_PUBLIC_GITHUB_URL }] : []),
              ...(process.env.NEXT_PUBLIC_LINKEDIN_URL ? [{ l: "LinkedIn", h: process.env.NEXT_PUBLIC_LINKEDIN_URL }] : []),
              ...(process.env.NEXT_PUBLIC_PHONE ? [{ l: process.env.NEXT_PUBLIC_PHONE, h: `tel:${process.env.NEXT_PUBLIC_PHONE}` }] : []),
            ].map(s => (
              <a key={s.l} href={s.h} target="_blank" rel="noopener noreferrer" style={{ fontFamily: dm, fontSize: 13, color: C.muted, textDecoration: "none", fontWeight: 500 }}
                onMouseEnter={e => (e.currentTarget.style.color = C.accent)}
                onMouseLeave={e => (e.currentTarget.style.color = C.muted)}>{s.l}</a>
            ))}
          </div>
        </div>

        {/* Profile card */}
        <div className="animate-float" style={{ width: 290, flexShrink: 0 }}>
          <div style={{ position: "relative", height: 360, borderRadius: 24, background: `linear-gradient(135deg, rgba(0,212,255,0.1), rgba(124,58,237,0.07))`, border: `1px solid rgba(0,212,255,0.18)`, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 12, borderRadius: 16, background: "rgba(13,21,38,0.85)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
              <div style={{ width: 88, height: 88, borderRadius: "50%", background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, fontWeight: 800, fontFamily: syne, color: "#fff" }}>R</div>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontFamily: syne, fontWeight: 700, fontSize: 17, color: C.text }}>Rishikesh K T</p>
                <p style={{ fontFamily: dm, fontSize: 12, color: C.muted, marginTop: 4 }}>Full-Stack Engineer • Kerala, IN</p>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", padding: "0 12px" }}>
                {["TypeScript", "React", "Node.js"].map(t => (
                  <span key={t} className="tech-tag" style={{ background: `${C.accent}15`, border: `1px solid ${C.accent}40`, color: C.accent }}>{t}</span>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 18px", borderRadius: 999, background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)", color: C.accent, fontFamily: dm, fontSize: 12, fontWeight: 600 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#4ade80", display: "inline-block" }} />
                2+ Years Experience
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: C.muted }}>
        <span style={{ fontFamily: dm, fontSize: 11, letterSpacing: "0.1em" }}>SCROLL</span>
        <div style={{ width: 1, height: 44, background: `linear-gradient(180deg, ${C.accent}, transparent)` }} />
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ padding: "100px 0", background: C.bg2, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 400, height: 400, top: "-100px", right: "-100px", borderRadius: "50%", background: C.accent2, filter: "blur(100px)", opacity: 0.06, pointerEvents: "none" }} />
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 32px" }}>
        <SectionHeader eyebrow="Technical Expertise" title="Skills &" highlight="Technologies" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
          {Object.entries(skills).map(([cat, items]) => (
            <div key={cat} className="card-hover" style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, padding: "28px 28px 24px" }}>
              <h3 style={{ fontFamily: dm, fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: C.accent, textTransform: "uppercase", marginBottom: 18 }}>{cat}</h3>
              {/* KEY FIX: explicit flex container with gap */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {items.map(s => (
                  <span key={s} className="skill-badge">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const showFreelanceExp = process.env.NEXT_PUBLIC_SHOW_FREELANCE_EXPERIENCE !== "false";
  const filteredExperience = experience.filter(job => !job.isFreelance || showFreelanceExp);

  return (
    <section id="experience" style={{ padding: "100px 0", background: C.bg, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 500, height: 500, bottom: "-150px", left: "-150px", borderRadius: "50%", background: C.accent, filter: "blur(120px)", opacity: 0.05, pointerEvents: "none" }} />
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 32px" }}>
        <SectionHeader eyebrow="Where I've Worked" title="Work" highlight="Experience" />
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {filteredExperience.map(job => (
            <div key={job.company} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, padding: "44px 44px 44px 48px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: `linear-gradient(180deg, ${C.accent}, ${C.accent2})`, borderRadius: "20px 0 0 20px" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32, gap: 16, flexWrap: "wrap" }}>
                <div>
                  <h3 style={{ fontFamily: syne, fontSize: 26, fontWeight: 800, color: C.text, marginBottom: 6 }}>{job.role}</h3>
                  <p style={{ fontFamily: dm, fontSize: 15, fontWeight: 600, color: C.accent, marginBottom: 4 }}>{job.company}</p>
                  <p style={{ fontFamily: dm, fontSize: 13, color: C.muted }}>{job.location}</p>
                </div>
                <span style={{ padding: "8px 20px", borderRadius: 999, fontSize: 12, fontWeight: 600, background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.22)", color: C.accent, fontFamily: dm, whiteSpace: "nowrap" }}>{job.period}</span>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {job.points.map((p, i) => (
                  <li key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: i < job.points.length - 1 ? 14 : 0 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.accent, flexShrink: 0, marginTop: 8 }} />
                    <span style={{ fontFamily: dm, fontSize: 14, lineHeight: 1.75, color: C.muted }}>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p }: { p: typeof projects[0] }) {
  const buttons = [
    ...(p.live && p.live !== "#" ? [{ label: "Live ↗", href: p.live }] : []),
    ...(p.github && p.github !== "#" ? [{ label: "GitHub ↗", href: p.github }] : []),
  ];

  return (
    <div className="card-hover" style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, overflow: "hidden" }}>
      <div style={{ padding: 32, background: `linear-gradient(135deg, ${p.color}16, ${p.color}06)`, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <span style={{ fontSize: 42 }}>{p.icon}</span>
          <div style={{ display: "flex", gap: 10 }}>
            {buttons.map(btn => (
              <a key={btn.label} href={btn.href} target="_blank" rel="noopener noreferrer" style={{ padding: "7px 15px", borderRadius: 9, fontSize: 12, fontWeight: 600, background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.18)", textDecoration: "none", fontFamily: dm }}>{btn.label}</a>
            ))}
          </div>
        </div>
        <p style={{ fontFamily: dm, fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: p.color, textTransform: "uppercase", marginBottom: 8 }}>{p.subtitle}</p>
        <h3 style={{ fontFamily: syne, fontSize: 28, fontWeight: 800, color: "#fff" }}>{p.name}</h3>
      </div>
      <div style={{ padding: 32 }}>
        <p style={{ fontFamily: dm, fontSize: 14, lineHeight: 1.8, color: C.muted, marginBottom: 24 }}>{p.description}</p>
        <ul style={{ listStyle: "none", padding: 0, marginBottom: 24 }}>
          {p.features.map((f, i) => (
            <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: i < p.features.length - 1 ? 12 : 0 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: p.color, flexShrink: 0, marginTop: 8 }} />
              <span style={{ fontFamily: dm, fontSize: 13, lineHeight: 1.65, color: C.text }}>{f}</span>
            </li>
          ))}
        </ul>
        {/* Tech tags with explicit flex */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {p.tech.map(t => (
            <span key={t} className="tech-tag" style={{ background: `${p.color}15`, border: `1px solid ${p.color}40`, color: p.color }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const showFreelanceProjects = process.env.NEXT_PUBLIC_SHOW_FREELANCE_PROJECTS !== "false";
  const filteredProjects = projects.filter(p => !p.isFreelance || showFreelanceProjects);

  
  return (
    <section id="projects" style={{ padding: "100px 0", background: C.bg2 }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 32px" }}>
        <SectionHeader eyebrow="What I've Built" title="Featured" highlight="Projects" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(500px, 1fr))", gap: 32, marginBottom: 88 }}>
          {filteredProjects.map(p => <ProjectCard key={p.name} p={p} />)}
        </div>

        <h3 style={{ fontFamily: syne, fontSize: 30, fontWeight: 800, color: C.text, marginBottom: 8 }}>Mini Projects</h3>
        <p style={{ fontFamily: dm, fontSize: 14, color: C.muted, marginBottom: 40 }}>Smaller experiments and learning projects</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 20 }}>
          {miniProjects.map(mp => (
            <a key={mp.name} href={mp.github} target="_blank" rel="noopener noreferrer" style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, padding: 26, textDecoration: "none", display: "flex", flexDirection: "column", gap: 16, transition: "transform 0.3s, box-shadow 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,212,255,0.07)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 34 }}>{mp.icon}</span>
                <span style={{ fontSize: 18, color: C.muted }}>↗</span>
              </div>
              <div>
                <h4 style={{ fontFamily: syne, fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 8 }}>{mp.name}</h4>
                <p style={{ fontFamily: dm, fontSize: 12, lineHeight: 1.65, color: C.muted }}>{mp.description}</p>
              </div>
              {/* Mini tech tags with explicit flex */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "auto" }}>
                {mp.tech.map(t => (
                  <span key={t} className="mini-tech-tag">{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact Modal ─────────────────────────────────── */
function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }, []);

  const handleSubmit = async (type: "email" | "hire", e?: React.FormEvent) => {
    e?.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrMsg("All fields are required.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setErrMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setErrMsg("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  const handleClose = () => {
    setStatus("idle");
    setErrMsg("");
    onClose();
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "13px 16px", borderRadius: 12,
    background: "rgba(5,8,16,0.6)", border: `1px solid ${C.border}`,
    color: C.text, fontFamily: dm, fontSize: 14, outline: "none",
    boxSizing: "border-box", transition: "border-color 0.2s",
  };

  if (!open) return null;

  return (
    <div
      onClick={handleClose}
      style={{
        position: "fixed", inset: 0, zIndex: 999,
        background: "rgba(5,8,16,0.75)",
        backdropFilter: "blur(12px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "20px",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: "100%", maxWidth: 560,
          background: "rgba(13,21,38,0.95)",
          border: `1px solid ${C.border}`,
          borderRadius: 24,
          padding: "40px",
          position: "relative",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,212,255,0.08)",
          animation: "scaleIn 0.25s cubic-bezier(0.34,1.56,0.64,1)",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        {/* Close button */}
        <button onClick={handleClose} style={{
          position: "absolute", top: 18, right: 18,
          width: 32, height: 32, borderRadius: "50%",
          background: "rgba(255,255,255,0.06)", border: `1px solid ${C.border}`,
          color: C.muted, fontSize: 16, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          lineHeight: 1, transition: "all 0.2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = C.text; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = C.muted; }}
        >✕</button>

        {/* Modal header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ width: 36, height: 3, background: `linear-gradient(90deg, ${C.accent}, ${C.accent2})`, borderRadius: 2, marginBottom: 14 }} />
          <h2 style={{ fontFamily: syne, fontSize: 26, fontWeight: 800, color: C.text, marginBottom: 6, letterSpacing: "-0.02em" }}>
            Let&apos;s <span className="gradient-text">Work Together</span>
          </h2>
          <p style={{ fontFamily: dm, fontSize: 13, color: C.muted, lineHeight: 1.6 }}>
            Fill in the details below and I&apos;ll get back to you as soon as possible.
          </p>
        </div>

        {status === "success" ? (
          <div style={{ textAlign: "center", padding: "40px 20px" }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>🎉</div>
            <h3 style={{ fontFamily: syne, fontSize: 22, fontWeight: 700, color: C.text, marginBottom: 10 }}>Message Sent!</h3>
            <p style={{ fontFamily: dm, fontSize: 14, color: C.muted, marginBottom: 28, lineHeight: 1.7 }}>
              Thanks for reaching out. I&apos;ll review your message and get back to you soon.
            </p>
            <button onClick={handleClose} style={{ padding: "12px 32px", borderRadius: 999, fontFamily: dm, fontSize: 14, fontWeight: 600, background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})`, color: "#fff", border: "none", cursor: "pointer" }}>
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={e => handleSubmit("email", e)}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <div>
                <label style={{ fontFamily: dm, fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", color: C.accent, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required style={inputStyle}
                  onFocus={e => e.target.style.borderColor = C.accent}
                  onBlur={e => e.target.style.borderColor = C.border} />
              </div>
              <div>
                <label style={{ fontFamily: dm, fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", color: C.accent, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required style={inputStyle}
                  onFocus={e => e.target.style.borderColor = C.accent}
                  onBlur={e => e.target.style.borderColor = C.border} />
              </div>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontFamily: dm, fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", color: C.accent, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Message</label>
              <textarea name="message" value={form.message} onChange={handleChange}
                placeholder="Tell me about your project or opportunity..." required rows={4}
                style={{ ...inputStyle, resize: "vertical", minHeight: 110 }}
                onFocus={e => e.target.style.borderColor = C.accent}
                onBlur={e => e.target.style.borderColor = C.border} />
            </div>

            {status === "error" && (
              <div style={{ padding: "11px 16px", borderRadius: 10, background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.25)", color: "#f87171", fontFamily: dm, fontSize: 13, marginBottom: 18, textAlign: "center" }}>
                ✗ {errMsg}
              </div>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <button type="submit" disabled={status === "loading"}
                style={{ flex: 1, padding: "13px 20px", borderRadius: 999, fontFamily: dm, fontSize: 14, fontWeight: 600, background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})`, color: "#fff", border: "none", cursor: status === "loading" ? "not-allowed" : "pointer", opacity: status === "loading" ? 0.7 : 1, transition: "opacity 0.2s" }}>
                {status === "loading" ? "Sending…" : "Send Message →"}
              </button>
              <button type="button" disabled={status === "loading"}
                onClick={() => handleSubmit("hire")}
                style={{ flex: 1, padding: "13px 20px", borderRadius: 999, fontFamily: dm, fontSize: 14, fontWeight: 600, background: "transparent", color: C.text, border: `1px solid ${C.border}`, cursor: status === "loading" ? "not-allowed" : "pointer", opacity: status === "loading" ? 0.7 : 1, transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = C.accent2; e.currentTarget.style.color = C.accent2; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.text; }}>
                Hire Me ✦
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* ─── Contact section (info only, triggers modal) ─── */
function Contact({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="contact" style={{ padding: "110px 0", background: C.bg, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 600, height: 600, top: "50%", left: "50%", transform: "translate(-50%,-50%)", borderRadius: "50%", background: C.accent2, filter: "blur(130px)", opacity: 0.07, pointerEvents: "none" }} />
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 32px", position: "relative", zIndex: 1, textAlign: "center" }}>

        <div style={{ width: 48, height: 3, background: `linear-gradient(90deg, ${C.accent}, ${C.accent2})`, borderRadius: 2, margin: "0 auto 16px" }} />
        <p style={{ fontFamily: dm, fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", color: C.accent, textTransform: "uppercase", marginBottom: 22 }}>Let&apos;s Talk</p>
        <h2 style={{ fontFamily: syne, fontSize: "clamp(38px,5vw,62px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 20, lineHeight: 1.1 }}>
          <span style={{ color: C.text }}>Got a project</span><br />
          <span className="gradient-text">in mind?</span>
        </h2>
        <p style={{ fontFamily: dm, fontSize: 15, lineHeight: 1.8, color: C.muted, maxWidth: 460, margin: "0 auto 48px" }}>
          Open to new opportunities and collaborations. Whether a full-time role, freelance project, or just a chat — I&apos;d love to hear from you.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 56 }}>
          <button onClick={onOpenModal}
            style={{ padding: "14px 36px", borderRadius: 999, fontFamily: dm, fontSize: 15, fontWeight: 600, background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})`, color: "#fff", border: "none", cursor: "pointer", transition: "opacity 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
            Send a Message →
          </button>
        </div>

        {/* Info cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, maxWidth: 720, margin: "0 auto" }}>
          {[
            ...(process.env.NEXT_PUBLIC_EMAIL ? [{ label: "Email", value: process.env.NEXT_PUBLIC_EMAIL, href: `mailto:${process.env.NEXT_PUBLIC_EMAIL}` }] : []),
            ...(process.env.NEXT_PUBLIC_PHONE ? [{ label: "Phone", value: process.env.NEXT_PUBLIC_PHONE, href: `tel:${process.env.NEXT_PUBLIC_PHONE}` }] : []),
            { label: "Location", value: "Kerala, India", href: "#" },
          ].map(c => (
            <a key={c.label} href={c.href} style={{ padding: "20px 16px", borderRadius: 16, background: C.surface, border: `1px solid ${C.border}`, textAlign: "center", textDecoration: "none", transition: "border-color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = C.accent}
              onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>
              <p style={{ fontFamily: dm, fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", color: C.accent, textTransform: "uppercase", marginBottom: 8 }}>{c.label}</p>
              <p style={{ fontFamily: dm, fontSize: 12, fontWeight: 500, color: C.text, wordBreak: "break-word" }}>{c.value}</p>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ padding: "28px 24px", textAlign: "center", borderTop: `1px solid ${C.border}`, background: C.bg }}>
      <p style={{ fontFamily: dm, fontSize: 12, color: C.muted }}>© {new Date().getFullYear()} Rishikesh K T — Built with Next.js &amp; TypeScript</p>
    </footer>
  );
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <>
      <Nav onOpenModal={openModal} />
      <main>
        <Hero onOpenModal={openModal} />
        <Skills />
        <Experience />
        <Projects />
        <Contact onOpenModal={openModal} />
      </main>
      <Footer />
      <ContactModal open={modalOpen} onClose={closeModal} />
    </>
  );
}

