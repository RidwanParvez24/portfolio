import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

const STATS = [
  { value: "35+", label: "Global Clients" },
  { value: "8+", label: "Years Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "40%", label: "Avg ROAS Improvement" },
  { value: "90%", label: "Report Time Saved" },
  { value: "3", label: "Continents Served" },
];

const SKILLS = [
  {
    category: "Analytics & BI",
    icon: "📊",
    tools: [
      { name: "Power BI", level: 95 },
      { name: "DAX", level: 90 },
      { name: "Tableau", level: 80 },
      { name: "Excel", level: 95 },
    ],
  },
  {
    category: "Data Engineering",
    icon: "⚙️",
    tools: [
      { name: "SQL / MySQL", level: 92 },
      { name: "Python", level: 85 },
      { name: "ETL Pipelines", level: 88 },
      { name: "n8n Automation", level: 75 },
    ],
  },
  {
    category: "E-commerce & Ads",
    icon: "🛒",
    tools: [
      { name: "Meta Ads API", level: 85 },
      { name: "Shopify Analytics", level: 88 },
      { name: "Google Ads", level: 80 },
      { name: "COD Reconciliation", level: 92 },
    ],
  },
  {
    category: "Data Science",
    icon: "🧠",
    tools: [
      { name: "Pandas / NumPy", level: 85 },
      { name: "Scikit-learn", level: 75 },
      { name: "ARIMA Forecasting", level: 78 },
      { name: "RFM / LTV Modeling", level: 90 },
    ],
  },
];

const TECH_BADGES = [
  { name: "SQL", color: "from-blue-600 to-blue-800", icon: "🗄️" },
  { name: "Python", color: "from-yellow-500 to-yellow-700", icon: "🐍" },
  { name: "Power BI", color: "from-amber-500 to-orange-600", icon: "📊" },
  { name: "DAX", color: "from-orange-500 to-red-600", icon: "⚡" },
  { name: "Excel", color: "from-green-600 to-green-800", icon: "📗" },
  { name: "n8n", color: "from-red-500 to-pink-600", icon: "🔄" },
  { name: "Meta API", color: "from-blue-500 to-indigo-600", icon: "📱" },
  { name: "Tableau", color: "from-cyan-500 to-blue-600", icon: "📈" },
  { name: "Pandas", color: "from-indigo-500 to-purple-600", icon: "🐼" },
  { name: "Shopify", color: "from-green-500 to-teal-600", icon: "🛒" },
];

const PROJECTS = [
  {
    title: "Amazon Sales Analytics Engine",
    subtitle: "E-commerce Revenue Intelligence",
    description:
      "Deep-dive sales pattern analysis uncovering high-value customer segments, seasonal trends, and untapped revenue opportunities across Amazon's catalogue.",
    tags: ["Python", "SQL", "Power BI"],
    metrics: [
      { label: "Revenue Uplift", value: "27%" },
      { label: "Segments Found", value: "8" },
    ],
    github: "https://github.com/RidwanParvez24/Amazon_sales_Analysis",
    color: "from-blue-500/10 to-indigo-500/5",
    border: "border-blue-500/20 hover:border-blue-400/50",
    accent: "text-blue-400",
    badge: "E-commerce",
  },
  {
    title: "Retail Analytics Engine",
    subtitle: "Coffee Shop Sales Optimization",
    description:
      "Identified peak hour patterns, product mix inefficiencies, and pricing opportunities through advanced retail analytics — transforming operational decisions.",
    tags: ["Python", "Power BI", "SQL"],
    metrics: [
      { label: "Revenue Uplift", value: "15–20%" },
      { label: "Peak Hours ID'd", value: "✓" },
    ],
    github:
      "https://github.com/RidwanParvez24/Retail_Analytics_Engine_Coffee_Shops_Sales",
    color: "from-amber-500/10 to-orange-500/5",
    border: "border-amber-500/20 hover:border-amber-400/50",
    accent: "text-amber-400",
    badge: "Retail",
  },
  {
    title: "Credit Card Financial Dashboard",
    subtitle: "Transaction Intelligence & Variance Reduction",
    description:
      "Real-time financial monitoring dashboard with DAX-powered KPIs, spending variance tracking, and anomaly detection for smarter budget decisions.",
    tags: ["Power BI", "DAX", "SQL"],
    metrics: [
      { label: "Variance Reduced", value: "25%" },
      { label: "KPIs Tracked", value: "12+" },
    ],
    github:
      "https://github.com/RidwanParvez24/Financial_Dashboard_Credit_Card_Analytics",
    color: "from-emerald-500/10 to-teal-500/5",
    border: "border-emerald-500/20 hover:border-emerald-400/50",
    accent: "text-emerald-400",
    badge: "Finance",
  },
  {
    title: "HR Attrition Dashboard",
    subtitle: "Employee Retention Intelligence",
    description:
      "Predictive attrition model identifying at-risk employees by department, tenure, and performance band — enabling targeted, cost-effective retention strategies.",
    tags: ["Power BI", "SQL", "Python"],
    metrics: [
      { label: "Attrition Reduced", value: "18%" },
      { label: "Risk Factors", value: "9" },
    ],
    github:
      "https://github.com/RidwanParvez24/HR_Analytic_Dashboard_Employee_Attrition",
    color: "from-purple-500/10 to-violet-500/5",
    border: "border-purple-500/20 hover:border-purple-400/50",
    accent: "text-purple-400",
    badge: "HR Analytics",
  },
  {
    title: "Inventory Management System",
    subtitle: "Supply Chain Cost Optimization",
    description:
      "ARIMA-powered demand forecasting engine with real-time inventory monitoring — eliminating overstock, preventing stockouts, and compressing carrying costs.",
    tags: ["Python", "SQL", "Power BI"],
    metrics: [
      { label: "Carrying Costs", value: "–30%" },
      { label: "Forecast Accuracy", value: "89%" },
    ],
    github:
      "https://github.com/RidwanParvez24/Inventory_Management_System_Supply_Chain_Optimization",
    color: "from-cyan-500/10 to-sky-500/5",
    border: "border-cyan-500/20 hover:border-cyan-400/50",
    accent: "text-cyan-400",
    badge: "Supply Chain",
  },
  {
    title: "Blinkit Quick Commerce Analytics",
    subtitle: "Product Mix & Pricing Strategy",
    description:
      "Market analysis for quick-commerce platform revealing product positioning opportunities, SKU-level profitability, and demand elasticity across categories.",
    tags: ["Python", "SQL", "Tableau"],
    metrics: [
      { label: "SKUs Analyzed", value: "500+" },
      { label: "Pricing Opps", value: "Found" },
    ],
    github: "https://github.com/RidwanParvez24/Blinkit_Data_Analytics",
    color: "from-yellow-500/10 to-lime-500/5",
    border: "border-yellow-500/20 hover:border-yellow-400/50",
    accent: "text-yellow-400",
    badge: "Quick Commerce",
  },
];

const EXPERIENCE = [
  {
    role: "Founder & Senior Data Analyst",
    company: "InsightEdge Analytics",
    period: "Sep 2024 – Present",
    location: "Bangladesh · Remote (UAE, UK, USA)",
    type: "current",
    bullets: [
      "Built custom Power BI & Excel dashboards delivering real-time clarity on ROAS, sales trends, and conversion tracking for 35+ global clients",
      "Engineered automated Python & SQL pipelines — cutting client manual reporting time by 30% on average",
      "Helped a Shopify store achieve 27% sales growth and a UAE fashion brand improve ROAS by 40% via deep-dive marketing analytics",
      "Implemented RFM segmentation and predictive LTV modeling to identify high-value segments and reduce churn",
    ],
  },
  {
    role: "Market Research Analyst",
    company: "Silverlight Research Group",
    period: "Dec 2023 – May 2025",
    location: "Remote",
    type: "past",
    bullets: [
      "Conducted comprehensive market research connecting global industry experts with strategic consulting projects",
      "Generated actionable insights that directly informed strategic decisions for international clients",
      "Streamlined cross-functional research workflows, improving team efficiency by 20%",
    ],
  },
  {
    role: "Data Analyst",
    company: "Data Solution-360",
    period: "Jan 2023 – Nov 2023",
    location: "Bangladesh",
    type: "past",
    bullets: [
      "Reduced reporting time by 25% through SQL query optimization and ETL pipeline improvements",
      "Developed advanced Power BI dashboards that cut meeting preparation time by 20%",
      "Enhanced data integrity by 15% using Python-based validation and cleaning workflows",
    ],
  },
  {
    role: "Freelance Data Analyst",
    company: "Fiverr",
    period: "Mar 2016 – Nov 2022",
    location: "Chattogram, Bangladesh",
    type: "past",
    bullets: [
      "Served 50+ international clients across 6+ years as a Power BI and analytics specialist",
      "Delivered custom dashboards, DAX models, and data visualizations to businesses in USA, UK, and beyond",
      "Built reputation for fast turnaround and clear insight communication across diverse industries",
    ],
  },
];

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.15, ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function useCountUp(target, inView, duration = 1500) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const numTarget = parseInt(target.replace(/\D/g, ""), 10);
    if (isNaN(numTarget)) return;
    let start = 0;
    const step = Math.ceil(numTarget / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, numTarget);
      setCount(start);
      if (start >= numTarget) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  const suffix = target.replace(/[0-9]/g, "").trim();
  return isNaN(parseInt(target.replace(/\D/g, ""), 10)) ? target : `${count}${suffix}`;
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-gray-950/90 backdrop-blur-xl border-b border-white/5 shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-bold text-lg tracking-tight">
          <span className="text-blue-400">Ridwan</span>
          <span className="text-white">Parvez</span>
        </span>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className="text-sm text-gray-400 hover:text-blue-400 transition-colors tracking-wide"
            >
              {l}
            </button>
          ))}
          <a
            href="mailto:ridwanparvez24@gmail.com"
            className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-950/95 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((l) => (
            <button key={l} onClick={() => scrollTo(l)} className="text-gray-300 hover:text-blue-400 text-left text-sm py-1 transition-colors">
              {l}
            </button>
          ))}
          <a href="mailto:ridwanparvez24@gmail.com" className="px-4 py-2 bg-blue-500 text-white text-sm font-semibold rounded-lg text-center mt-2">
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for Remote Projects · UAE / UK / USA / BD
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6">
          <span className="text-white">Turning Raw Data</span>
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Into E-commerce Growth
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Senior Data Analyst & BI Developer with{" "}
          <span className="text-white font-medium">8+ years</span> and{" "}
          <span className="text-white font-medium">35+ global clients</span>. I build
          Power BI systems, Python automations, and SQL pipelines that move e-commerce
          brands from data chaos to{" "}
          <span className="text-blue-400 font-medium">profit-focused decisions</span>.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#projects"
            onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-8 py-3.5 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/20 hover:shadow-blue-400/30"
          >
            View Projects
          </a>
          <a
            href="https://www.linkedin.com/in/ridwan-parvez/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 border border-white/10 hover:border-blue-500/50 text-gray-300 hover:text-white font-semibold rounded-xl transition-all duration-200 bg-white/5 hover:bg-blue-500/5"
          >
            LinkedIn Profile →
          </a>
        </div>

        {/* Mini-brand row */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500 tracking-widest uppercase">
          <span>Power BI</span><span className="text-gray-700">·</span>
          <span>SQL</span><span className="text-gray-700">·</span>
          <span>Python</span><span className="text-gray-700">·</span>
          <span>Meta Ads</span><span className="text-gray-700">·</span>
          <span>Shopify</span><span className="text-gray-700">·</span>
          <span>n8n</span>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}

function StatCard({ value, label, inView }) {
  const displayed = useCountUp(value, inView);
  return (
    <div className="flex flex-col items-center gap-1 p-6 rounded-2xl bg-white/3 border border-white/5 hover:border-blue-500/20 transition-colors">
      <span className="text-4xl font-extrabold text-blue-400 tabular-nums">{displayed}</span>
      <span className="text-xs text-gray-500 tracking-widest uppercase text-center">{label}</span>
    </div>
  );
}

function StatsBar() {
  const [ref, inView] = useInView();
  return (
    <section className="py-16 border-y border-white/5 bg-gray-950/50">
      <div ref={ref} className="max-w-6xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {STATS.map((s) => <StatCard key={s.label} {...s} inView={inView} />)}
      </div>
    </section>
  );
}

function SkillBar({ name, level, inView }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-300">{name}</span>
        <span className="text-xs text-gray-500 font-mono">{inView ? level : 0}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-1000 ease-out"
          style={{ width: inView ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

function Skills() {
  const [ref, inView] = useInView();
  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          tag="Skills"
          title="Tech Stack & Expertise"
          sub="Eight years of honing a focused toolkit — every tool chosen because it moves the needle on business outcomes."
        />

        {/* Skill cards */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {SKILLS.map((cat) => (
            <div key={cat.category} className="p-6 rounded-2xl border border-white/5 bg-white/2 hover:border-blue-500/20 transition-colors">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="font-semibold text-white">{cat.category}</h3>
              </div>
              <div className="space-y-4">
                {cat.tools.map((t) => <SkillBar key={t.name} {...t} inView={inView} />)}
              </div>
            </div>
          ))}
        </div>

        {/* Badge cloud */}
        <div>
          <p className="text-center text-xs text-gray-600 tracking-widest uppercase mb-6">Core Technologies</p>
          <div className="flex flex-wrap justify-center gap-3">
            {TECH_BADGES.map((b) => (
              <div key={b.name} className={`flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${b.color} bg-opacity-10 border border-white/5 text-sm font-medium text-white`}>
                <span>{b.icon}</span> {b.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`group relative flex flex-col rounded-2xl border bg-gradient-to-br ${project.color} ${project.border} p-6 transition-all duration-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      style={{ transition: "opacity 0.5s ease, transform 0.5s ease, border-color 0.3s ease" }}
    >
      {/* Badge */}
      <div className="flex items-start justify-between mb-4">
        <span className={`text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full bg-white/5 ${project.accent}`}>
          {project.badge}
        </span>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-white transition-colors"
          aria-label="GitHub repo"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 .5C5.6.5.5 5.6.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 5.4 18.3 5.7 18.3 5.7c.7 1.6.3 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.2 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.6 18.4.5 12 .5Z" />
          </svg>
        </a>
      </div>

      <h3 className="text-lg font-bold text-white mb-1">{project.title}</h3>
      <p className={`text-xs font-medium mb-3 ${project.accent}`}>{project.subtitle}</p>
      <p className="text-sm text-gray-400 leading-relaxed mb-5 flex-1">{project.description}</p>

      {/* Metrics */}
      <div className="flex gap-4 mb-5">
        {project.metrics.map((m) => (
          <div key={m.label} className="flex flex-col">
            <span className={`text-xl font-extrabold ${project.accent}`}>{m.value}</span>
            <span className="text-xs text-gray-600">{m.label}</span>
          </div>
        ))}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span key={t} className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-gray-400 border border-white/5">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24 bg-gray-950/30">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          tag="Projects"
          title="Data Projects & Case Studies"
          sub="Every project starts with a business problem. Every deliverable ends with a measurable outcome."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
        <div className="text-center mt-10">
          <a
            href="https://github.com/RidwanParvez24"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 hover:border-blue-500/40 rounded-xl text-gray-400 hover:text-white text-sm font-medium transition-all duration-200 bg-white/3 hover:bg-blue-500/5"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 .5C5.6.5.5 5.6.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 5.4 18.3 5.7 18.3 5.7c.7 1.6.3 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.2 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.6 18.4.5 12 .5Z" />
            </svg>
            View all repositories on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({ exp, index }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`relative flex gap-6 transition-all duration-500 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Timeline spine */}
      <div className="flex flex-col items-center">
        <div className={`w-4 h-4 rounded-full border-2 mt-1.5 flex-shrink-0 ${exp.type === "current" ? "bg-blue-500 border-blue-400 shadow-lg shadow-blue-500/40" : "bg-gray-800 border-gray-600"}`} />
        {index < EXPERIENCE.length - 1 && <div className="w-px flex-1 bg-white/5 mt-2" />}
      </div>

      <div className="pb-12">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h3 className="font-bold text-white text-lg">{exp.role}</h3>
          {exp.type === "current" && (
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/20 font-medium">
              Current
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 mb-4">
          <span className="font-semibold text-blue-400">{exp.company}</span>
          <span>{exp.period}</span>
          <span>{exp.location}</span>
        </div>
        <ul className="space-y-2">
          {exp.bullets.map((b, i) => (
            <li key={i} className="flex gap-3 text-sm text-gray-400 leading-relaxed">
              <span className="text-blue-500 mt-0.5 flex-shrink-0">▸</span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeader
          tag="Experience"
          title="Career Timeline"
          sub="Eight years of progressive growth — from freelance analyst to founding a data consultancy serving clients across three continents."
        />
        <div>
          {EXPERIENCE.map((exp, i) => <ExperienceItem key={exp.company + exp.period} exp={exp} index={i} />)}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-3 block">Contact</span>
          <h2 className="text-4xl font-extrabold text-white mb-4">Let's Build Something</h2>
          <p className="text-gray-400 leading-relaxed">
            Open for freelance projects, remote full-time roles, and long-term contracts in data analytics, BI development, and e-commerce optimization.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {[
            {
              label: "Email",
              value: "ridwanparvez24@gmail.com",
              href: "mailto:ridwanparvez24@gmail.com",
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              ),
            },
            {
              label: "LinkedIn",
              value: "in/ridwan-parvez",
              href: "https://www.linkedin.com/in/ridwan-parvez/",
              icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              ),
            },
            {
              label: "GitHub",
              value: "RidwanParvez24",
              href: "https://github.com/RidwanParvez24",
              icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 .5C5.6.5.5 5.6.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 5.4 18.3 5.7 18.3 5.7c.7 1.6.3 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.2 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.6 18.4.5 12 .5Z" />
                </svg>
              ),
            },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-white/5 bg-white/2 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all duration-200 group"
            >
              <div className="text-gray-500 group-hover:text-blue-400 transition-colors">{c.icon}</div>
              <div className="text-center">
                <div className="text-xs text-gray-600 uppercase tracking-widest mb-1">{c.label}</div>
                <div className="text-sm text-gray-300 group-hover:text-white transition-colors font-medium">{c.value}</div>
              </div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <div>
            © 2025{" "}
            <span className="text-blue-400 font-semibold">InsightEdge Analytics</span>{" "}
            · Ridwan Parvez
          </div>
          <div className="flex items-center gap-1">
            Built with React + Tailwind CSS
            <span className="mx-2 text-gray-800">·</span>
            <a href="https://insightedge24.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
              insightedge24.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ tag, title, sub }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`text-center mb-14 transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-3 block">{tag}</span>
      <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">{title}</h2>
      {sub && <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">{sub}</p>}
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 antialiased">
      <NavBar />
      <Hero />
      <StatsBar />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </div>
  );
}
