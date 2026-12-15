import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Reveal from "../components/common/Reveal";
import "./Landing.css";

// Real category taxonomy from the app's seed data — used here so the
// marketing page previews the product's actual language, not placeholders.
const categories = [
  { name: "Salary", color: "#22c55e" },
  { name: "Food", color: "#f59e0b" },
  { name: "Shopping", color: "#8b5cf6" },
  { name: "Grocery", color: "#84cc16" },
  { name: "Travel", color: "#14b8a6" },
  { name: "Bills", color: "#3b82f6" },
  { name: "Rent", color: "#0ea5e9" },
  { name: "Entertainment", color: "#ec4899" },
  { name: "Investment", color: "#a855f7" },
  { name: "Healthcare", color: "#f43f5e" },
  { name: "Fuel", color: "#eab308" },
  { name: "Education", color: "#6366f1" },
];

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
        <path d="M7 15l3.5-4.5 3 3L19 6" />
      </svg>
    ),
    title: "Smart dashboard",
    desc: "See your income, spending and balance at a glance with live, auto-updating stats.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 2h6l1 4H8l1-4Z" />
        <path d="M4 6h16l-1.2 13.2A2 2 0 0 1 16.8 21H7.2a2 2 0 0 1-2-1.8L4 6Z" />
        <path d="M9 11h6M9 15h4" />
      </svg>
    ),
    title: "Effortless tracking",
    desc: "Log income and expenses in seconds and keep every transaction neatly organized.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 12 16 9" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    ),
    title: "Visual reports",
    desc: "Interactive charts break spending down by category and trend, so patterns jump out.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
    title: "Budgets & goals",
    desc: "Set monthly budgets per category and get a clear picture of where you stand.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 4 6v6c0 4.5 3.2 7.7 8 9 4.8-1.3 8-4.5 8-9V6l-8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    title: "Private & secure",
    desc: "Your financial data lives in your own account, accessible only to you.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
      </svg>
    ),
    title: "Fast & simple",
    desc: "A clean, distraction-free interface built to get in, log, and get on with your day.",
  },
];

const steps = [
  { n: "01", title: "Create your account", desc: "Sign up in under a minute — no credit card, no hassle." },
  { n: "02", title: "Add your transactions", desc: "Record income and expenses and tag them by category." },
  { n: "03", title: "Track & improve", desc: "Use reports and budgets to understand and improve your spending." },
];

export default function Landing() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="landing">
      {/* Navbar */}
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <div className="landing-brand">
            <span className="landing-brand-logo">💰</span>
            <span>Expense Tracker Pro</span>
          </div>

          <nav className="landing-nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
          </nav>

          <div className="landing-nav-actions">
            {isAuthenticated ? (
              <Link to="/app" className="btn-solid">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn-ghost">
                  Log in
                </Link>
                <Link to="/register" className="btn-solid">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="landing-hero">
        <div className="landing-hero-glow" aria-hidden="true" />

        <div className="landing-hero-text">
          <span className="landing-badge">Personal finance, simplified</span>
          <h1>
            Take control of your money,
            <span className="landing-gradient-text"> one transaction at a time</span>
          </h1>
          <p>
            Expense Tracker Pro helps you record income and expenses, visualize
            your spending, and stick to budgets — all in one clean, friendly
            dashboard.
          </p>

          <div className="landing-hero-actions">
            {isAuthenticated ? (
              <Link to="/app" className="btn-solid btn-lg">
                Go to Dashboard →
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn-solid btn-lg">
                  Create free account
                </Link>
                <Link to="/login" className="btn-outline btn-lg">
                  I already have an account
                </Link>
              </>
            )}
          </div>

          <div className="landing-hero-stats">
            <div>
              <strong>100%</strong>
              <span>Free to use</span>
            </div>
            <div>
              <strong>Real&#8209;time</strong>
              <span>Dashboard &amp; charts</span>
            </div>
            <div>
              <strong>Private</strong>
              <span>Your data, your account</span>
            </div>
          </div>
        </div>

        {/* Live-look product preview, built from the app's real category set */}
        <div className="landing-hero-visual" aria-hidden="true">
          <div className="preview-card preview-card-main">
            <div className="preview-card-head">
              <span>Total balance</span>
              <span className="preview-dot" />
            </div>
            <div className="preview-balance">₹24,500.00</div>
            <div className="preview-trend up">↑ 18.6% this month</div>

            <svg className="preview-chart" viewBox="0 0 240 64" preserveAspectRatio="none">
              <polyline
                points="0,46 30,40 60,50 90,30 120,36 150,18 180,26 210,10 240,16"
                fill="none"
                stroke="#22c55e"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="preview-card preview-card-mini">
            <div className="preview-card-head">
              <span>This month</span>
            </div>
            <div className="preview-mini-amount">₹8,450.00</div>
            <ul className="preview-legend">
              {categories.slice(1, 5).map((c) => (
                <li key={c.name}>
                  <span className="legend-dot" style={{ background: c.color }} />
                  {c.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Category strip — real taxonomy from the product, kept moving */}
      <div className="landing-marquee" role="presentation">
        <div className="landing-marquee-track">
          {[...categories, ...categories].map((c, i) => (
            <span className="marquee-chip" key={`${c.name}-${i}`}>
              <span className="marquee-dot" style={{ background: c.color }} />
              {c.name}
            </span>
          ))}
        </div>
      </div>

      {/* Features */}
      <section className="landing-features" id="features">
        <Reveal className="landing-section-head">
          <span className="landing-eyebrow">Features</span>
          <h2>Everything you need to manage your money</h2>
          <p>Built for people who want clarity without the spreadsheet headache.</p>
        </Reveal>

        <div className="landing-features-grid">
          {features.map((f, i) => (
            <Reveal className="feature-card" key={f.title} delay={i * 60}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="landing-steps" id="how-it-works">
        <Reveal className="landing-section-head">
          <span className="landing-eyebrow">How it works</span>
          <h2>Get started in three simple steps</h2>
        </Reveal>

        <div className="landing-steps-grid">
          {steps.map((s, i) => (
            <Reveal className="step-card" key={s.n} delay={i * 80}>
              <div className="step-number">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="landing-cta">
        <Reveal className="landing-cta-inner">
          <h2>Ready to see where your money goes?</h2>
          <p>Join now and get a clear picture of your finances in minutes.</p>
          {isAuthenticated ? (
            <Link to="/app" className="btn-solid btn-lg">
              Go to Dashboard →
            </Link>
          ) : (
            <Link to="/register" className="btn-solid btn-lg">
              Create your free account
            </Link>
          )}
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <div className="landing-brand">
            <span className="landing-brand-logo">💰</span>
            <span>Expense Tracker Pro</span>
          </div>
          <p>© {new Date().getFullYear()} Expense Tracker Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
