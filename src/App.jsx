import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle,
  ChevronDown,
  Database,
  FileStack,
  Gauge,
  Globe,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from "./components/Icons.jsx";

const BRAND = {
  name: "Company Dataloader",
  tagline: "Turn data entropy into trusted context.",
};

function useActiveSection(sectionIds = []) {
  const [active, setActive] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));
        if (visible[0]?.target?.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.1, 0.2, 0.35, 0.5] },
    );

    for (const n of nodes) observer.observe(n);
    return () => observer.disconnect();
  }, [sectionIds]);

  return active;
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Pill({ children }) {
  return <span className="pill">{children}</span>;
}

function Button({
  as = "button",
  type = "button",
  className = "",
  href,
  onClick,
  children,
  variant = "primary",
  ...rest
}) {
  const cls = `btn btn--${variant} ${className}`.trim();
  if (as === "a") {
    return (
      <a className={cls} href={href} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} onClick={onClick} type={type} {...rest}>
      {children}
    </button>
  );
}

function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  return (
    <header className={`sectionHeading sectionHeading--${align}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="h2">{title}</h2>
      {subtitle ? <p className="subhead">{subtitle}</p> : null}
    </header>
  );
}

function LogoMark() {
  return (
    <div className="logoMark" aria-hidden="true">
      <span className="logoMark__dot" />
      <span className="logoMark__ring" />
    </div>
  );
}

function NavLink({ id, label, activeId, onNavigate }) {
  const isActive = activeId === id;
  return (
    <button
      type="button"
      className={`navLink ${isActive ? "navLink--active" : ""}`}
      onClick={() => onNavigate(id)}
    >
      {label}
    </button>
  );
}

function TopNav({ activeId }) {
  const [open, setOpen] = useState(false);
  const links = useMemo(
    () => [
      { id: "problem", label: "Problem" },
      { id: "solution", label: "Solution" },
      { id: "features", label: "Features" },
      { id: "use-cases", label: "Use cases" },
      { id: "how-it-works", label: "How it works" },
      { id: "pricing", label: "Pricing" },
      { id: "faq", label: "FAQ" },
    ],
    [],
  );

  function handleNavigate(id) {
    setOpen(false);
    scrollToId(id);
  }

  return (
    <header className="topNav" role="banner">
      <div className="container topNav__inner">
        <a className="brand" href="#top" onClick={(e) => e.preventDefault() || scrollToId("top")}>
          <LogoMark />
          <span className="brand__name">{BRAND.name}</span>
        </a>

        <nav className="navDesktop" aria-label="Primary">
          {links.map((l) => (
            <NavLink key={l.id} id={l.id} label={l.label} activeId={activeId} onNavigate={handleNavigate} />
          ))}
        </nav>

        <div className="topNav__actions">
          <Button
            as="a"
            href="#demo"
            variant="secondary"
            className="hideSm"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("demo");
            }}
          >
            Request a demo <ArrowRight />
          </Button>

          <button
            className="iconBtn showSm"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`hamburger ${open ? "hamburger--open" : ""}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="navMobile" role="dialog" aria-label="Menu">
          <div className="container navMobile__inner">
            {links.map((l) => (
              <button key={l.id} className="navMobile__link" type="button" onClick={() => handleNavigate(l.id)}>
                {l.label}
              </button>
            ))}
            <Button
              as="a"
              href="#demo"
              variant="primary"
              className="navMobile__cta"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate("demo");
              }}
            >
              Request a demo <ArrowRight />
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <div className="hero__pills">
            <Pill>
              <Sparkles /> Multimodal • Continuous • Governed
            </Pill>
            <Pill>
              <ShieldCheck /> Built for enterprise trust
            </Pill>
          </div>
          <h1 className="h1">
            {BRAND.tagline}
            <span className="h1__sub">
              Clean, structure, validate, and govern unstructured data—so your RAG systems and agents stop breaking in subtle,
              expensive ways.
            </span>
          </h1>

          <div className="hero__ctaRow">
            <Button
              as="a"
              href="#demo"
              variant="primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("demo");
              }}
            >
              Request a demo <ArrowRight />
            </Button>
            <Button
              as="a"
              href="#features"
              variant="ghost"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("features");
              }}
            >
              See features <ChevronDown />
            </Button>
          </div>

          <div className="hero__trust">
            <p className="muted">Works with your existing stack:</p>
            <div className="logoRow" aria-label="Compatibility">
              <span className="logoChip">
                <Database /> Data warehouses
              </span>
              <span className="logoChip">
                <Search /> Vector DBs
              </span>
              <span className="logoChip">
                <Globe /> APIs & web
              </span>
              <span className="logoChip">
                <Lock /> SSO & RBAC
              </span>
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="glassCard glassCard--big">
            <div className="glassCard__top">
              <span className="statusDot" />
              <span className="glassCard__title">Continuous Data Quality Pipeline</span>
              <span className="glassCard__badge">Live</span>
            </div>
            <div className="flow">
              <div className="flow__step">
                <FileStack />
                <div>
                  <div className="flow__name">Ingest</div>
                  <div className="flow__desc">PDFs, screenshots, emails, logs, video frames</div>
                </div>
              </div>
              <div className="flow__step">
                <Sparkles />
                <div>
                  <div className="flow__name">Extract structure</div>
                  <div className="flow__desc">Entities, tables, sections, timestamps, provenance</div>
                </div>
              </div>
              <div className="flow__step">
                <ShieldCheck />
                <div>
                  <div className="flow__name">Validate & reconcile</div>
                  <div className="flow__desc">Conflict checks, schema rules, human-in-loop gates</div>
                </div>
              </div>
              <div className="flow__step">
                <Zap />
                <div>
                  <div className="flow__name">Serve</div>
                  <div className="flow__desc">Fresh, retrievable truth for RAG, agents, analytics</div>
                </div>
              </div>
            </div>
            <div className="glassCard__bottom">
              <div className="kpi">
                <div className="kpi__num">-63%</div>
                <div className="kpi__label">hallucinations (target)</div>
              </div>
              <div className="kpi">
                <div className="kpi__num">24/7</div>
                <div className="kpi__label">freshness monitoring</div>
              </div>
              <div className="kpi">
                <div className="kpi__num">SOC2-ready</div>
                <div className="kpi__label">controls & audit trails</div>
              </div>
            </div>
          </div>
          <div className="glow glow--a" />
          <div className="glow glow--b" />
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="section section--tight" id="problem">
      <div className="container">
        <SectionHeading
          eyebrow="The bottleneck"
          title="Enterprise knowledge is trapped in unstructured chaos."
          subtitle="PDFs, screenshots, videos, logs, emails, and semi-structured sludge keep decaying—while your AI stack depends on freshness and truth."
        />

        <div className="grid3">
          <div className="card">
            <div className="card__icon">
              <Gauge />
            </div>
            <h3 className="h3">RAG breaks quietly</h3>
            <p className="p">
              Models are smarter, inputs are messier. Retrieval pulls stale, partial, or conflicting context—hallucinations look
              “confident”.
            </p>
          </div>
          <div className="card">
            <div className="card__icon">
              <ShieldCheck />
            </div>
            <h3 className="h3">Workflows need human QA</h3>
            <p className="p">
              Critical processes still rely on manual checks because the underlying data isn’t structured, validated, or governed.
            </p>
          </div>
          <div className="card">
            <div className="card__icon">
              <Database />
            </div>
            <h3 className="h3">Data entropy compounds</h3>
            <p className="p">
              Freshness and truth decay over time. Every new source adds more inconsistency unless you continuously reconcile it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Solution() {
  return (
    <section className="section" id="solution">
      <div className="container">
        <SectionHeading
          eyebrow="The platform"
          title="A continuous system to extract structure—and keep it true."
          subtitle="A governed pipeline that turns multimodal inputs into verified, retrievable knowledge with provenance and auditability."
        />

        <div className="split">
          <div className="split__left">
            <div className="featureList">
              <div className="featureList__item">
                <CheckCircle />
                <div>
                  <div className="featureList__title">Structure</div>
                  <div className="featureList__desc">Schema-aware extraction from documents, images, and video frames.</div>
                </div>
              </div>
              <div className="featureList__item">
                <CheckCircle />
                <div>
                  <div className="featureList__title">Validate</div>
                  <div className="featureList__desc">Rules, constraints, cross-source checks, and confidence thresholds.</div>
                </div>
              </div>
              <div className="featureList__item">
                <CheckCircle />
                <div>
                  <div className="featureList__title">Reconcile</div>
                  <div className="featureList__desc">Resolve conflicts across time, sources, and modalities with traceability.</div>
                </div>
              </div>
              <div className="featureList__item">
                <CheckCircle />
                <div>
                  <div className="featureList__title">Govern</div>
                  <div className="featureList__desc">Access controls, audit trails, retention policies, and compliance-ready logs.</div>
                </div>
              </div>
            </div>
            <div className="callout">
              <div className="callout__title">Outcome</div>
              <p className="callout__p">
                Your downstream AI workflows stop “guessing”—because they run on continuously maintained context, not decaying
                scraps.
              </p>
            </div>
          </div>

          <div className="split__right">
            <div className="codeCard" aria-label="Example output">
              <div className="codeCard__bar">
                <span className="dot dot--r" />
                <span className="dot dot--y" />
                <span className="dot dot--g" />
                <span className="codeCard__label">Structured knowledge object</span>
              </div>
              <pre className="codeCard__pre">
                <code>
{`{
  "document": "Master Services Agreement",
  "entities": [
    { "name": "Acme Corp", "type": "customer", "source": "pdf:p12" },
    { "name": "Contoso LLC", "type": "vendor", "source": "pdf:p1" }
  ],
  "facts": [
    { "field": "term_months", "value": 24, "confidence": 0.94 },
    { "field": "renewal", "value": "auto", "confidence": 0.91 }
  ],
  "provenance": { "hash": "…", "timestamp": "2025-12-17T18:04Z" },
  "policy": { "retention_days": 365, "access": ["legal", "procurement"] }
}`}
                </code>
              </pre>
              <div className="codeCard__footer">
                <span className="miniStat">
                  <ShieldCheck /> Verified by rules + review gates
                </span>
                <span className="miniStat">
                  <Search /> Indexed for retrieval & traceability
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: <FileStack />,
      title: "Multimodal ingestion",
      desc: "Pull from PDFs, screenshots, emails, logs, and video frames—then normalize into a unified pipeline.",
    },
    {
      icon: <Sparkles />,
      title: "Structure extraction",
      desc: "Turn messy inputs into entities, tables, sections, and timelines with schema-aware outputs.",
    },
    {
      icon: <ShieldCheck />,
      title: "Validation & conflict checks",
      desc: "Rules, constraints, and cross-source reconciliation to protect truth and reduce hallucinations.",
    },
    {
      icon: <Search />,
      title: "Retrieval that explains itself",
      desc: "Provenance links and traceability so every answer can cite the underlying source and timestamp.",
    },
    {
      icon: <Lock />,
      title: "Governance by default",
      desc: "RBAC/SSO hooks, audit trails, retention controls, and policy enforcement for enterprise data.",
    },
    {
      icon: <Zap />,
      title: "Freshness monitoring",
      desc: "Continuous checks for drift, staleness, and pipeline regressions—before downstream agents degrade.",
    },
  ];

  return (
    <section className="section" id="features">
      <div className="container">
        <SectionHeading
          eyebrow="Capabilities"
          title="Everything you need to make unstructured data dependable."
          subtitle="Not just extraction—continuous structure, validation, governance, and serving for real workloads."
        />

        <div className="grid3">
          {features.map((f) => (
            <div key={f.title} className="card card--feature">
              <div className="card__icon">{f.icon}</div>
              <h3 className="h3">{f.title}</h3>
              <p className="p">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="banner">
          <div className="banner__left">
            <h3 className="h3">Designed for real enterprise workflows</h3>
            <p className="p muted">
              Compliance, support, onboarding, procurement, engineering search, sales enablement—any workflow that depends on reliable
              context.
            </p>
          </div>
          <div className="banner__right">
            <Button
              as="a"
              href="#demo"
              variant="primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("demo");
              }}
            >
              Talk to us <ArrowRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function UseCases() {
  const items = [
    {
      title: "Contract analysis",
      desc: "Extract key terms, obligations, renewal clauses, and exceptions—with citations and validation rules.",
    },
    {
      title: "Onboarding & ops runbooks",
      desc: "Keep knowledge bases consistent as docs change, screenshots drift, and tribal knowledge spreads.",
    },
    { title: "Claims & compliance", desc: "Turn evidence into structured timelines, checks, and auditable decisions." },
    { title: "Support & QA", desc: "Reduce escalations with traceable answers grounded in the latest policies and logs." },
    { title: "Procurement", desc: "Normalize vendor docs, security reviews, and approvals into structured, searchable objects." },
    { title: "Engineering search", desc: "Make logs, tickets, and docs retrievable with provenance and freshness guarantees." },
  ];

  return (
    <section className="section section--alt" id="use-cases">
      <div className="container">
        <SectionHeading
          eyebrow="Use cases"
          title="Where data entropy hurts most."
          subtitle="Start with one workflow. Expand as you prove reliability across the organization."
        />
        <div className="grid3">
          {items.map((u) => (
            <div className="card" key={u.title}>
              <h3 className="h3">{u.title}</h3>
              <p className="p">{u.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Connect sources",
      desc: "Point us at your docs, storage, tools, and feeds. We ingest continuously and keep everything versioned.",
      icon: <Globe />,
    },
    {
      title: "Define structure + rules",
      desc: "Pick schemas and checks: what fields matter, what must be true, and what should trigger review.",
      icon: <ShieldCheck />,
    },
    {
      title: "Serve trusted context",
      desc: "Output verified objects, indexes, and audit trails—ready for RAG, agents, analytics, and monitoring.",
      icon: <Zap />,
    },
  ];

  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <SectionHeading
          eyebrow="How it works"
          title="A pipeline that stays correct as the world changes."
          subtitle="Continuous ingestion, validation, reconciliation, and governance—so downstream systems don’t silently decay."
        />

        <div className="timeline">
          {steps.map((s, idx) => (
            <div key={s.title} className="timeline__item">
              <div className="timeline__badge">
                <span className="timeline__num">{idx + 1}</span>
              </div>
              <div className="timeline__card">
                <div className="timeline__icon">{s.icon}</div>
                <div>
                  <h3 className="h3">{s.title}</h3>
                  <p className="p">{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="stats">
          <div className="stat">
            <div className="stat__big">Provenance</div>
            <div className="stat__small">Every field links back to source + time.</div>
          </div>
          <div className="stat">
            <div className="stat__big">Controls</div>
            <div className="stat__small">Policies, roles, audit logs, retention.</div>
          </div>
          <div className="stat">
            <div className="stat__big">Freshness</div>
            <div className="stat__small">Detect drift, stale docs, and regressions.</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    {
      name: "Pilot",
      price: "$",
      tagline: "Prove value in one workflow",
      bullets: ["1–2 source connectors", "Schema + validation rules", "Basic governance + audit trails", "Email support"],
      cta: "Start a pilot",
      featured: false,
    },
    {
      name: "Growth",
      price: "$$",
      tagline: "Expand across teams",
      bullets: ["More sources + continuous refresh", "Conflict reconciliation", "Review queues + approvals", "Slack support"],
      cta: "Talk to sales",
      featured: true,
    },
    {
      name: "Enterprise",
      price: "$$$",
      tagline: "Govern at scale",
      bullets: ["SSO/RBAC, retention policies", "Advanced monitoring + SLAs", "Custom integrations", "Dedicated success"],
      cta: "Request pricing",
      featured: false,
    },
  ];

  return (
    <section className="section section--alt" id="pricing">
      <div className="container">
        <SectionHeading
          eyebrow="Pricing"
          title="Start small, then scale trust across the org."
          subtitle="We’ll tailor pricing to your data volume, modalities, and governance needs."
        />

        <div className="pricing">
          {tiers.map((t) => (
            <div key={t.name} className={`priceCard ${t.featured ? "priceCard--featured" : ""}`}>
              <div className="priceCard__top">
                <div className="priceCard__name">{t.name}</div>
                <div className="priceCard__tagline">{t.tagline}</div>
              </div>
              <div className="priceCard__price">
                <span className="priceCard__dollar">{t.price}</span>
                <span className="priceCard__note">custom</span>
              </div>
              <ul className="priceCard__list">
                {t.bullets.map((b) => (
                  <li key={b}>
                    <CheckCircle /> {b}
                  </li>
                ))}
              </ul>
              <Button
                as="a"
                href="#demo"
                variant={t.featured ? "primary" : "secondary"}
                className="priceCard__cta"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("demo");
                }}
              >
                {t.cta} <ArrowRight />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faqItem ${open ? "faqItem--open" : ""}`}>
      <button className="faqItem__q" type="button" onClick={() => setOpen((v) => !v)}>
        <span>{q}</span>
        <ChevronDown className="faqItem__chev" />
      </button>
      <div className="faqItem__a" aria-hidden={!open}>
        <p className="p muted">{a}</p>
      </div>
    </div>
  );
}

function FAQ() {
  const items = [
    {
      q: "Is this just OCR + extraction?",
      a: "No—extraction is the start. We focus on continuous structure, validation, reconciliation, provenance, and governance so downstream systems stay reliable over time.",
    },
    {
      q: "Does it work with existing RAG and agent stacks?",
      a: "Yes. We produce verified, traceable knowledge objects and indexes that can plug into your retrieval layer and agent tools with clean interfaces.",
    },
    {
      q: "How do you handle conflicts across sources?",
      a: "We apply validation rules and reconciliation policies (by time, authority, and confidence), with optional human-in-the-loop review queues for sensitive fields.",
    },
    {
      q: "What about security and compliance?",
      a: "We design for enterprise controls: access roles, audit logs, retention policies, and the ability to keep provenance for every field served downstream.",
    },
  ];
  return (
    <section className="section" id="faq">
      <div className="container">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions teams ask before trusting AI with workflows."
          subtitle="If you want, we can tailor a pilot around one workflow and one measurable reliability goal."
        />
        <div className="faqGrid">
          {items.map((it) => (
            <FAQItem key={it.q} q={it.q} a={it.a} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoForm() {
  const [status, setStatus] = useState("idle");
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  function updateField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    setStatus("sent");
    // Hook: connect to your backend / CRM later.
  }

  return (
    <section className="section section--cta" id="demo">
      <div className="container">
        <div className="cta">
          <div className="cta__left">
            <h2 className="h2">Ready to untangle your multimodal data?</h2>
            <p className="p muted">
              Tell us the workflow you want to fix first. We’ll propose a pilot with measurable reliability outcomes.
            </p>

            <div className="ctaBullets">
              <div className="ctaBullets__item">
                <CheckCircle /> Clear definition of “truth” (schema + rules)
              </div>
              <div className="ctaBullets__item">
                <CheckCircle /> Provenance + auditability for every field
              </div>
              <div className="ctaBullets__item">
                <CheckCircle /> Freshness monitoring to prevent silent decay
              </div>
            </div>
          </div>

          <div className="cta__right">
            <form className="form" onSubmit={onSubmit}>
              <div className="form__row">
                <label className="label">
                  Name
                  <input
                    className="input"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    autoComplete="name"
                    required
                  />
                </label>
                <label className="label">
                  Work email
                  <input
                    className="input"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    autoComplete="email"
                    type="email"
                    required
                  />
                </label>
              </div>

              <label className="label">
                Company
                <input
                  className="input"
                  value={form.company}
                  onChange={(e) => updateField("company", e.target.value)}
                  autoComplete="organization"
                  required
                />
              </label>

              <label className="label">
                What are you trying to make reliable?
                <textarea
                  className="input input--textarea"
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  placeholder="Example: contract analysis, support QA, compliance checks, claims workflow…"
                  rows={4}
                  required
                />
              </label>

              <Button className="form__submit" variant="primary" type="submit">
                {status === "sent" ? "Submitted — we’ll follow up" : "Request a demo"} <ArrowRight />
              </Button>
              <p className="tiny muted">No spam. We’ll reply with a short pilot proposal and timeline.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a className="brand" href="#top" onClick={(e) => e.preventDefault() || scrollToId("top")}>
            <LogoMark />
            <span className="brand__name">{BRAND.name}</span>
          </a>
          <p className="tiny muted">
            Continuous structure, validation, and governance for unstructured multimodal enterprise data.
          </p>
        </div>
        <div className="footer__cols">
          <div className="footer__col">
            <div className="footer__title">Product</div>
            <button className="footer__link" type="button" onClick={() => scrollToId("features")}>
              Features
            </button>
            <button className="footer__link" type="button" onClick={() => scrollToId("use-cases")}>
              Use cases
            </button>
            <button className="footer__link" type="button" onClick={() => scrollToId("pricing")}>
              Pricing
            </button>
          </div>
          <div className="footer__col">
            <div className="footer__title">Company</div>
            <button className="footer__link" type="button" onClick={() => scrollToId("demo")}>
              Contact
            </button>
            <span className="footer__link footer__link--muted">Privacy (soon)</span>
            <span className="footer__link footer__link--muted">Security (soon)</span>
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <span className="tiny muted">© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
        <span className="tiny muted">Built to reduce data entropy.</span>
      </div>
    </footer>
  );
}

export default function App() {
  const sectionIds = useMemo(() => ["problem", "solution", "features", "use-cases", "how-it-works", "pricing", "faq", "demo"], []);
  const activeId = useActiveSection(sectionIds);

  return (
    <div className="app">
      <TopNav activeId={activeId} />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <UseCases />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <DemoForm />
      </main>
      <Footer />
    </div>
  );
}


