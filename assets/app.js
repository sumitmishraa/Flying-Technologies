const company = {
  name: "FLYING TECHNOLOGIES CO LTD",
  registration: "0105569042180",
  email: "info@flyingtechnologiess.com",
  phone: "+66 811304710",
  address: "NO 140 ONE PACIFIC PLACE BUILDING SUITE NO 1705 17TH FLOOR SUKHUMVIT ROAD KHLONG TOEI SUB DISTRICT BANGKOK THAILAND"
};

const serviceList = [
  {
    key: "data-analytics",
    title: "Data Analytics",
    icon: "bar-chart-3",
    summary: "Turn scattered business data into clear reporting, forecasts, and decisions.",
    href: "services/data-analytics.html"
  },
  {
    key: "it-services",
    title: "IT Services",
    icon: "server-cog",
    summary: "Keep networks, systems, endpoints, and support operations reliable.",
    href: "services/it-services.html"
  },
  {
    key: "devops",
    title: "DevOps",
    icon: "workflow",
    summary: "Automate release pipelines and improve software delivery speed.",
    href: "services/devops.html"
  },
  {
    key: "cloud-solutions",
    title: "Cloud Solutions",
    icon: "cloud-cog",
    summary: "Design, migrate, and optimize secure cloud environments.",
    href: "services/cloud-solutions.html"
  },
  {
    key: "cyber-security",
    title: "Cyber Security",
    icon: "shield-check",
    summary: "Protect users, infrastructure, applications, and business-critical data.",
    href: "services/cyber-security.html"
  },
  {
    key: "it-consulting",
    title: "IT Consulting",
    icon: "compass",
    summary: "Create practical technology roadmaps for better business outcomes.",
    href: "services/it-consulting.html"
  }
];

const serviceDetails = {
  "data-analytics": {
    eyebrow: "Data analytics",
    title: "Turn scattered data into measurable decisions.",
    intro: "FLYING TECHNOLOGIES CO LTD helps organizations collect, clean, connect, and visualize business data so leaders can act with confidence.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=80",
    proof: ["BI dashboards", "ETL pipelines", "Predictive models", "KPI strategy"],
    problems: [
      "Reports live across disconnected spreadsheets and systems.",
      "Leadership cannot trust the freshness or accuracy of business metrics.",
      "Teams spend more time preparing data than using it.",
      "Forecasting and planning rely on guesswork instead of trends."
    ],
    subcategories: [
      "Business intelligence dashboards",
      "Data warehousing",
      "ETL and ELT pipelines",
      "Predictive analytics",
      "Reporting automation",
      "KPI strategy"
    ],
    process: ["Audit data sources", "Design the data model", "Automate pipelines", "Launch dashboards", "Improve metrics over time"],
    useCases: ["Executive KPI dashboards", "Sales and revenue forecasting", "Operations performance reporting", "Customer behavior analysis"],
    value: "Cleaner data flows, faster reporting cycles, and decision makers who can see what is happening before it becomes expensive."
  },
  "it-services": {
    eyebrow: "IT services",
    title: "Reliable technology operations for growing organizations.",
    intro: "We support the systems, networks, devices, and operational workflows that keep daily business moving.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80",
    proof: ["Managed support", "Network operations", "Endpoint care", "System maintenance"],
    problems: [
      "Internal teams lose time to recurring technical issues.",
      "Systems are maintained reactively instead of proactively.",
      "Device, software, and network setups are inconsistent.",
      "Support requests do not have a clear ownership path."
    ],
    subcategories: [
      "Managed IT support",
      "Infrastructure management",
      "Network setup",
      "Endpoint support",
      "Software installation",
      "Helpdesk services",
      "System maintenance"
    ],
    process: ["Map current systems", "Stabilize recurring issues", "Document support flows", "Monitor operations", "Review performance"],
    useCases: ["Office technology setup", "Remote workforce support", "Network reliability improvement", "IT maintenance planning"],
    value: "Less downtime, clearer support processes, and technology operations that feel controlled instead of improvised."
  },
  "devops": {
    eyebrow: "DevOps",
    title: "Release faster without making delivery fragile.",
    intro: "Our DevOps work combines automation, infrastructure discipline, monitoring, and deployment workflows that help engineering teams ship safely.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1800&q=80",
    proof: ["CI/CD", "Infrastructure as code", "Containers", "Monitoring"],
    problems: [
      "Deployments are manual, slow, and risky.",
      "Development, test, and production environments behave differently.",
      "Teams lack visibility into release health.",
      "Infrastructure changes are hard to review or repeat."
    ],
    subcategories: [
      "CI/CD pipelines",
      "Infrastructure as code",
      "Containerization",
      "Kubernetes",
      "Monitoring and alerting",
      "Release automation",
      "Environment management"
    ],
    process: ["Review release workflow", "Standardize environments", "Automate build and deploy", "Add observability", "Tune delivery cadence"],
    useCases: ["Automated application deployments", "Container migration", "Production monitoring rollout", "Infrastructure provisioning"],
    value: "Fewer deployment surprises, faster release cycles, and engineering teams with a clearer operating model."
  },
  "cloud-solutions": {
    eyebrow: "Cloud solutions",
    title: "Cloud infrastructure built for performance, security, and cost control.",
    intro: "FLYING TECHNOLOGIES CO LTD helps plan, migrate, and manage cloud systems that fit the workload instead of forcing a generic architecture.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=80",
    proof: ["Migration", "Architecture", "Hybrid cloud", "Cost optimization"],
    problems: [
      "Cloud bills grow without clear ownership.",
      "Existing systems need a safe migration path.",
      "Architecture decisions are made without long-term operating plans.",
      "Backup, recovery, and access models are incomplete."
    ],
    subcategories: [
      "Cloud migration",
      "Cloud architecture",
      "Hybrid cloud",
      "Backup and disaster recovery",
      "Cloud cost optimization",
      "Managed cloud operations"
    ],
    process: ["Assess workloads", "Design target architecture", "Plan migration waves", "Harden security", "Optimize cost and performance"],
    useCases: ["Application cloud migration", "Backup and recovery design", "Hybrid infrastructure planning", "Cloud cost review"],
    value: "A cloud environment that is easier to run, easier to protect, and easier to scale as business needs change."
  },
  "cyber-security": {
    eyebrow: "Cyber security",
    title: "Protect business systems, data, users, and operations from modern threats.",
    intro: "We help companies strengthen their security posture through practical assessment, layered protection, access control, and response planning.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1800&q=80",
    proof: ["Risk assessment", "Endpoint security", "Access control", "Incident planning"],
    problems: [
      "Security gaps are unknown until they become incidents.",
      "User access is not consistently governed.",
      "Endpoints and networks lack layered protection.",
      "Teams do not have a clear response plan for security events."
    ],
    subcategories: [
      "Security assessment",
      "Vulnerability management",
      "Endpoint security",
      "Network security",
      "Identity and access management",
      "Incident response planning",
      "Security awareness"
    ],
    process: ["Assess exposure", "Prioritize risks", "Implement controls", "Prepare response plans", "Review and improve"],
    useCases: ["Security posture review", "Endpoint protection rollout", "Access policy cleanup", "Incident response readiness"],
    value: "Reduced exposure, clearer security ownership, and a stronger foundation for compliance and operational resilience."
  },
  "it-consulting": {
    eyebrow: "IT consulting",
    title: "Strategic technology guidance for smarter investments and long-term growth.",
    intro: "We work with leadership teams to turn technology uncertainty into a practical roadmap with priorities, budgets, and delivery paths.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=80",
    proof: ["IT strategy", "Roadmaps", "Audits", "Vendor selection"],
    problems: [
      "Technology spending is reactive and hard to justify.",
      "Teams know systems need improvement but lack a clear sequence.",
      "Vendor choices are difficult to compare.",
      "Business goals and technical execution are not aligned."
    ],
    subcategories: [
      "IT strategy",
      "Digital transformation roadmap",
      "Vendor selection",
      "System audits",
      "Technology budgeting",
      "Process improvement",
      "Architecture advisory"
    ],
    process: ["Clarify business goals", "Audit current state", "Prioritize opportunities", "Build roadmap", "Guide implementation"],
    useCases: ["Digital transformation planning", "Technology investment review", "Vendor evaluation", "System modernization strategy"],
    value: "A decision-ready technology plan that helps leadership invest in the right work at the right time."
  }
};

const root = document.getElementById("app");
const page = root?.dataset.page || "home";
const serviceKey = root?.dataset.service || "";
const inServiceDir = window.location.pathname.includes("/services/");
const base = inServiceDir ? "../" : "";

function serviceHref(item) {
  return `${base}${item.href}`;
}

function homeHref(path = "") {
  return `${base}${path}`;
}

function assetHref(path) {
  return `${base}assets/${path}`;
}

function icon(name, size = 20) {
  return `<i data-lucide="${name}" style="width:${size}px;height:${size}px"></i>`;
}

function renderShell(content) {
  document.body.insertAdjacentHTML("afterbegin", header());
  root.innerHTML = content;
  document.body.insertAdjacentHTML("beforeend", footer());
  wireInteractions();
}

function header() {
  return `
    <header class="site-header">
      <div class="nav-shell">
        <a class="brand" href="${homeHref("index.html")}" aria-label="FLYING TECHNOLOGIES CO LTD home">
          <img class="brand-logo" src="${assetHref("flying-technologies-logo.png")}" alt="FLYING TECHNOLOGIES CO LTD">
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
          <a class="nav-link" href="${homeHref("index.html")}">Home</a>
          <div class="dropdown">
            <button class="dropdown-trigger" type="button">Services ${icon("chevron-down", 16)}</button>
            <div class="dropdown-menu">
              <a href="${homeHref("services.html")}">
                <span class="icon-box">${icon("layout-grid", 17)}</span>
                <span><strong>All Services</strong><small>Explore the complete portfolio</small></span>
              </a>
              ${serviceList.map(item => `
                <a href="${serviceHref(item)}">
                  <span class="icon-box">${icon(item.icon, 17)}</span>
                  <span><strong>${item.title}</strong><small>${item.summary}</small></span>
                </a>
              `).join("")}
            </div>
          </div>
          <a class="nav-link" href="${homeHref("about.html")}">About Us</a>
          <a class="nav-link" href="${homeHref("why-us.html")}">Why Us?</a>
          <a class="nav-link" href="${homeHref("contact.html")}">Contact Us</a>
        </nav>
        <div class="header-actions">
          <a class="button" href="${homeHref("contact.html")}">${icon("calendar-check", 18)} Get Consultation</a>
          <button class="menu-toggle" type="button" aria-label="Open menu">${icon("menu", 22)}</button>
        </div>
      </div>
    </header>
  `;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-col">
          <div class="footer-brand-lockup">
            <img src="${assetHref("flying-technologies-mark.png")}" alt="" aria-hidden="true">
            <div class="footer-brand">${company.name}</div>
          </div>
          <p>Bangkok-based IT solutions partner for analytics, cloud, DevOps, cyber security, managed IT, and strategic consulting.</p>
          <p>Company Registration No: ${company.registration}</p>
        </div>
        <div class="footer-col">
          <h3>Company</h3>
          <a href="${homeHref("index.html")}">Home</a>
          <a href="${homeHref("about.html")}">About Us</a>
          <a href="${homeHref("why-us.html")}">Why Us?</a>
          <a href="${homeHref("contact.html")}">Contact Us</a>
        </div>
        <div class="footer-col">
          <h3>Services</h3>
          ${serviceList.map(item => `<a href="${serviceHref(item)}">${item.title}</a>`).join("")}
        </div>
        <div class="footer-col">
          <h3>Contact</h3>
          <a href="mailto:${company.email}">${company.email}</a>
          <a href="tel:+66811304710">${company.phone}</a>
          <p>${company.address}</p>
        </div>
        <div class="footer-bottom">
          <span>&copy; 2026 ${company.name}. All rights reserved.</span>
          <span>Designed for secure, scalable technology delivery.</span>
        </div>
      </div>
    </footer>
  `;
}

function hero({ eyebrow, title, lead, image, panel = true, short = false, points = [], extraVisual = "" }) {
  return `
    <section class="hero ${short ? "short" : ""}" style="--hero-image:url('${image}')">
      <div class="hero-media"></div>
      <div class="section-inner hero-inner">
        <div class="hero-copy">
          <div class="eyebrow">${eyebrow}</div>
          <h1>${title}</h1>
          <p class="lead">${lead}</p>
          ${points.length ? `<ul class="hero-points">${points.map(item => `<li>${icon("check", 18)}<span>${item}</span></li>`).join("")}</ul>` : ""}
          <div class="hero-actions">
            <a class="button" href="${homeHref("services.html")}">${icon("layers-3", 18)} Explore Services</a>
            <a class="button ghost" href="${homeHref("contact.html")}">${icon("message-square", 18)} Book a Consultation</a>
          </div>
        </div>
        <div class="hero-visual-stack reveal">
          <div class="hero-image-card">
            <img src="${image}" alt="${title}">
            <span class="motion-chip one">${icon("activity", 15)} Live operations</span>
            <span class="motion-chip two">${icon("shield-check", 15)} Secure delivery</span>
          </div>
          ${panel ? operationalPanel() : ""}
          ${extraVisual}
        </div>
      </div>
    </section>
  `;
}

function operationalPanel() {
  return `
    <aside class="hero-panel reveal" aria-label="Operational status">
      <div class="panel-title">
        <strong>Technology operations view</strong>
        <span class="signal" aria-hidden="true"></span>
      </div>
      <div class="status-row"><span>Cloud workload posture</span><strong>OPTIMIZED</strong></div>
      <div class="status-row"><span>Security controls</span><strong>ACTIVE</strong></div>
      <div class="status-row"><span>Pipeline health</span><strong>STABLE</strong></div>
      <div class="status-row"><span>Data visibility</span><strong>REAL TIME</strong></div>
    </aside>
  `;
}

function serviceCards(dark = false) {
  return serviceList.map(item => `
    <a class="card ${dark ? "dark-card" : ""} reveal" href="${serviceHref(item)}">
      <span class="icon-box">${icon(item.icon, 22)}</span>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <div class="service-card-footer" aria-hidden="true">
        <span class="service-chip">Strategy</span>
        <span class="service-chip">Delivery</span>
        <span class="service-chip">Support</span>
      </div>
      <span class="card-link">Learn more ${icon("arrow-right", 17)}</span>
    </a>
  `).join("");
}

function renderHome() {
  renderShell(`
    ${hero({
      eyebrow: "Bangkok IT solutions partner",
      title: "Technology Infrastructure Built for Modern Businesses",
      lead: "FLYING TECHNOLOGIES CO LTD delivers secure, scalable IT solutions across data analytics, cloud, DevOps, cyber security, consulting, and managed technology services.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1800&q=80",
      points: [
        "Technology strategy, implementation, and operations under one accountable partner.",
        "Practical solutions for companies that need reliable systems, better visibility, and stronger security.",
        "Premium B2B delivery across Bangkok, Thailand, and international business environments."
      ]
    })}
    <section class="trust-strip">
      ${["Registered in Thailand", "Cloud & Security Focused", "End-to-End IT Delivery", "Business-First Consulting"].map((text, index) => `
        <div class="trust-item reveal">${icon(["badge-check", "cloud", "network", "briefcase-business"][index], 21)} ${text}</div>
      `).join("")}
    </section>
    <section class="section">
      <div class="section-inner feature-band">
        <div class="feature-panel reveal">
          <div class="eyebrow" style="color:var(--cyan)">What we build</div>
          <h2>From technical uncertainty to a controlled operating model.</h2>
          <p>Many companies know their systems need improvement, but the path is unclear. FLYING TECHNOLOGIES CO LTD helps define the right sequence: stabilize the foundations, modernize the architecture, automate repetitive work, secure the environment, and make business data easier to use.</p>
          <p>That means every recommendation is tied to a practical result: fewer disruptions, clearer reporting, faster delivery, improved security, or lower infrastructure waste.</p>
        </div>
        <div class="capability-map reveal">
          ${[
            ["Assess", "Review infrastructure, applications, data, cloud, security, and support workflows."],
            ["Modernize", "Improve architecture, migrate workloads, automate delivery, and remove outdated bottlenecks."],
            ["Protect", "Strengthen access, endpoint, network, backup, and incident response readiness."],
            ["Optimize", "Measure performance, control cloud spend, improve reporting, and refine operations."]
          ].map(item => `<div class="capability-item"><span class="icon-box">${icon("radar", 19)}</span><div><h3>${item[0]}</h3><p>${item[1]}</p></div></div>`).join("")}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-inner">
        <div class="section-heading reveal">
          <h2>Integrated technology services for the way companies actually operate.</h2>
          <p>Each capability can stand alone, but the strongest outcomes happen when infrastructure, delivery, data, and security are designed together.</p>
        </div>
        <div class="grid three">${serviceCards()}</div>
      </div>
    </section>
    <section class="section dark">
      <div class="section-inner">
        <div class="section-heading reveal">
          <h2>Built for leaders who need technology to be understandable.</h2>
          <p>We keep technical work connected to business decisions, budgets, risk, and operational impact.</p>
        </div>
        <div class="insight-row reveal">
          <div><strong>Clear ownership</strong><p>Each workstream has defined accountability, documentation, and next steps.</p></div>
          <div><strong>Security by design</strong><p>Security is part of architecture and delivery, not a late-stage add-on.</p></div>
          <div><strong>Measurable progress</strong><p>Dashboards, checkpoints, and reviews show whether systems are improving.</p></div>
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner">
        <div class="section-heading reveal">
          <h2>How FLYING TECHNOLOGIES CO LTD works.</h2>
          <p>A simple delivery model that keeps every technical decision connected to business outcomes.</p>
        </div>
        <div class="grid four process">
          ${["Assess the current state", "Architect the target model", "Implement with discipline", "Optimize continuously"].map((title, index) => `
            <div class="card reveal"><h3>${title}</h3><p>${["Review systems, risks, data, support needs, and business priorities.", "Design infrastructure, workflows, security controls, and delivery plans.", "Execute in structured phases with clear ownership and documentation.", "Measure outcomes, tune performance, and keep improving operations."][index]}</p></div>
          `).join("")}
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner">
        <div class="section-heading reveal">
          <h2>A professional partner for the full technology lifecycle.</h2>
          <p>From first assessment to ongoing optimization, FLYING TECHNOLOGIES CO LTD supports both strategic planning and hands-on technical delivery.</p>
        </div>
        <div class="metric-grid reveal">
          <div class="metric"><strong>6</strong><span>Core service areas across modern IT operations</span></div>
          <div class="metric"><strong>4</strong><span>Delivery stages: assess, architect, implement, optimize</span></div>
          <div class="metric"><strong>1</strong><span>Coordinated partner for strategy and execution</span></div>
          <div class="metric"><strong>2026</strong><span>Registered company presence in Thailand</span></div>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-inner split">
        <div class="reveal">
          <div class="eyebrow" style="color:var(--cyan)">Industries served</div>
          <h2>Practical IT support for teams that need clarity, speed, and resilience.</h2>
          <p class="muted">We support organizations where technology must stay dependable: finance, retail, logistics, healthcare, startups, and enterprise operations.</p>
          <div class="industry-list">
            ${["Finance", "Retail", "Logistics", "Healthcare", "Startups", "Enterprise Operations"].map(item => `<span class="pill">${icon("circle-dot", 15)} ${item}</span>`).join("")}
          </div>
        </div>
        <div class="image-frame reveal">
          <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80" alt="Technology network view from orbit">
          <div class="floating-note"><strong>Business-first delivery</strong><br>Practical expertise, scalable implementation, and security-aware technology decisions.</div>
        </div>
      </div>
    </section>
    <section class="cta-section">
      <div class="section-inner">
        <div class="cta-band reveal">
          <div>
            <div class="eyebrow" style="color:var(--cyan)">Start the conversation</div>
            <h2>Tell us about your technology challenge.</h2>
            <p>Start with a focused conversation. We will help identify the right path before recommending tools or platforms.</p>
          </div>
          <div class="cta-actions">
            <a class="button" href="${homeHref("contact.html")}">${icon("send", 18)} Contact FLYING TECHNOLOGIES CO LTD</a>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderServices() {
  renderShell(`
    ${hero({
      eyebrow: "Services",
      title: "IT Solutions Designed Around Business Outcomes",
      lead: "Choose a focused service or combine capabilities into a complete technology roadmap. Every engagement is designed around reliability, security, and measurable value.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=80",
      short: true,
      points: [
        "Start with one service area or combine several into a phased roadmap.",
        "Each engagement includes discovery, implementation thinking, and operational follow-through.",
        "Designed for teams that need practical execution, not generic technology promises."
      ]
    })}
    <section class="section">
      <div class="section-inner">
        <div class="section-heading reveal">
          <h2>Explore the core service portfolio.</h2>
          <p>Each service page includes sub-categories, use cases, delivery flow, and the business problems solved.</p>
        </div>
        <div class="grid three">${serviceCards()}</div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner">
        <div class="section-heading reveal">
          <h2>Integrated delivery reduces hidden technology drag.</h2>
          <p>Fragmented vendors often solve isolated symptoms. FLYING TECHNOLOGIES CO LTD connects strategy, implementation, and operation.</p>
        </div>
        <div class="comparison reveal">
          <div class="comparison-row"><div><strong>Fragmented vendors</strong><p>Separate tools, handoffs, and accountability gaps.</p></div><div><strong>FLYING TECHNOLOGIES CO LTD</strong><p>Unified assessment, architecture, delivery, and optimization.</p></div></div>
          <div class="comparison-row"><div><strong>Reactive support</strong><p>Issues are fixed after they affect users.</p></div><div><strong>Structured operations</strong><p>Monitoring, documentation, and maintenance are planned.</p></div></div>
          <div class="comparison-row"><div><strong>Security added late</strong><p>Controls are patched into systems after launch.</p></div><div><strong>Security-aware delivery</strong><p>Protection is considered throughout the design and build process.</p></div></div>
        </div>
      </div>
    </section>
  `);
}

function renderServiceDetail() {
  const detail = serviceDetails[serviceKey] || serviceDetails["data-analytics"];
  const architecturePanel = `<div class="architecture">${detail.proof.map((item, index) => `<div class="arch-node"><span>${item}</span><small>0${index + 1}</small></div>`).join("")}</div>`;
  renderShell(`
    ${hero({
      eyebrow: detail.eyebrow,
      title: detail.title,
      lead: detail.intro,
      image: detail.image,
      panel: false,
      short: true,
      points: [
        detail.problems[0],
        detail.value,
        "Engagements are planned around discovery, delivery, documentation, and measurable improvement."
      ],
      extraVisual: architecturePanel
    })}
    <section class="section">
      <div class="section-inner grid two">
        <div class="reveal">
          <div class="section-heading" style="margin-bottom:18px"><h2>Business problems solved.</h2></div>
          <ul class="check-list">${detail.problems.map(item => `<li>${icon("check-circle-2", 20)}<span>${item}</span></li>`).join("")}</ul>
        </div>
        <div class="card reveal">
          <span class="icon-box">${icon(serviceList.find(item => item.key === serviceKey)?.icon || "settings", 22)}</span>
          <h3>Service focus</h3>
          <p>${detail.value}</p>
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner">
        <div class="section-heading reveal">
          <h2>Sub-categories covered.</h2>
          <p>Engagements can be narrow and targeted or expanded into a broader roadmap.</p>
        </div>
        <div class="grid three">
          ${detail.subcategories.map(item => `<div class="card reveal"><span class="icon-box">${icon("component", 20)}</span><h3>${item}</h3><p>Planned and delivered with clear ownership, documentation, and measurable outcomes.</p></div>`).join("")}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-inner split">
        <div class="reveal">
          <div class="section-heading" style="display:block;margin-bottom:20px"><h2>Delivery process.</h2><p>Structured phases keep the work understandable for stakeholders and useful for technical teams.</p></div>
          <div class="timeline">
            ${detail.process.map((item, index) => `<div class="timeline-item reveal"><strong>Step ${index + 1}</strong><div><strong>${item}</strong><p>Define the expected result, execute the work, and review progress before moving forward.</p></div></div>`).join("")}
          </div>
        </div>
        <div class="image-frame reveal">
          <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80" alt="Operational dashboard with charts">
          <div class="floating-note"><strong>Use cases</strong><br>${detail.useCases.join(" | ")}</div>
        </div>
      </div>
    </section>
    <section class="cta-section">
      <div class="section-inner">
        <div class="cta-band reveal">
          <div>
            <div class="eyebrow" style="color:var(--cyan)">Focused consultation</div>
            <h2>Discuss this service with FLYING TECHNOLOGIES CO LTD.</h2>
            <p>Share your current challenge and we will help map the practical next step.</p>
          </div>
          <div class="cta-actions">
            <a class="button" href="${homeHref("contact.html")}">${icon("message-circle", 18)} Discuss This Service</a>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderAbout() {
  renderShell(`
    ${hero({
      eyebrow: "About FLYING TECHNOLOGIES CO LTD",
      title: "Built to Help Businesses Move Smarter Through Technology.",
      lead: "FLYING TECHNOLOGIES CO LTD is a Bangkok-based IT solutions company focused on practical, scalable, and secure technology delivery.",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80",
      short: true,
      points: [
        "We help businesses improve the technology foundations that support daily operations.",
        "Our work connects leadership priorities with practical engineering, cloud, data, and security execution.",
        "The company is registered in Thailand and positioned to support modern regional and international teams."
      ]
    })}
    <section class="section">
      <div class="section-inner split">
        <div class="reveal">
          <div class="eyebrow" style="color:var(--cyan)">Company story</div>
          <h2>Technology should make the business clearer, faster, and more resilient.</h2>
          <p>FLYING TECHNOLOGIES CO LTD works with organizations that need dependable IT foundations and practical guidance across analytics, infrastructure, cloud platforms, DevOps, and cyber security.</p>
          <p>Our approach is direct: understand the business, assess the current systems, design a useful roadmap, and execute with discipline.</p>
        </div>
        <div class="image-frame reveal">
          <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80" alt="Modern business district building">
          <div class="floating-note"><strong>Based in Bangkok</strong><br>Serving teams that need reliable technology strategy and implementation.</div>
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner">
        <div class="grid two">
          <div class="card reveal"><span class="icon-box">${icon("target", 22)}</span><h3>Mission</h3><p>Help organizations use technology to improve operations, decision-making, security, and growth.</p></div>
          <div class="card reveal"><span class="icon-box">${icon("telescope", 22)}</span><h3>Vision</h3><p>Become a trusted technology partner for businesses modernizing their digital infrastructure.</p></div>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-inner">
        <div class="section-heading reveal"><h2>Values that guide the work.</h2><p>Strong delivery is built on clarity, not noise.</p></div>
        <div class="grid three">
          ${["Clarity", "Reliability", "Security", "Innovation", "Accountability"].map(item => `<div class="card reveal"><span class="icon-box">${icon("sparkles", 20)}</span><h3>${item}</h3><p>Every engagement should make systems, responsibilities, and next steps easier to understand.</p></div>`).join("")}
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner">
        <div class="section-heading reveal"><h2>Role-based team structure.</h2><p>Use real people and photography here when the final team assets are available.</p></div>
        <div class="grid three">
          ${["Technology Consultants", "Cloud Engineers", "Security Specialists", "Data Analysts", "DevOps Engineers", "Support Specialists"].map(role => `<div class="card team-card reveal"><div class="avatar">${icon("user-round", 24)}</div><h3>${role}</h3><p>Focused on practical discovery, implementation, documentation, and continuous improvement.</p></div>`).join("")}
        </div>
      </div>
    </section>
  `);
}

function renderWhyUs() {
  renderShell(`
    ${hero({
      eyebrow: "Why us",
      title: "Why Businesses Choose FLYING TECHNOLOGIES CO LTD.",
      lead: "We connect strategy, implementation, operations, and security so technology decisions create measurable business value.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=80",
      short: true,
      points: [
        "One partner can assess, design, implement, secure, and optimize the technology environment.",
        "Recommendations are grounded in operational outcomes, budget awareness, and long-term maintainability.",
        "Communication stays clear for both technical teams and business leadership."
      ]
    })}
    <section class="section">
      <div class="section-inner">
        <div class="section-heading reveal">
          <h2>Advantages that matter after the first meeting.</h2>
          <p>Useful technology work is not only about tools. It is about decisions, delivery, and long-term operating quality.</p>
        </div>
        <div class="grid three">
          ${[
            ["End-to-end expertise", "Infrastructure, cloud, security, analytics, DevOps, and consulting in one coordinated model."],
            ["Business-first recommendations", "Recommendations start with operational goals, not vendor preference."],
            ["Scalable delivery", "Solutions can support startups, SMEs, and growing enterprise environments."],
            ["Security-aware execution", "Security considerations are built into planning, delivery, and operations."],
            ["Structured communication", "Clear scopes, checkpoints, ownership, and documentation."],
            ["Practical optimization", "Continuous improvement across cost, performance, visibility, and reliability."]
          ].map(item => `<div class="card reveal"><span class="icon-box">${icon("badge-check", 20)}</span><h3>${item[0]}</h3><p>${item[1]}</p></div>`).join("")}
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner">
        <div class="metric-grid reveal">
          <div class="metric"><strong>99.9%</strong><span>Availability target for critical systems</span></div>
          <div class="metric"><strong>30%</strong><span>Cloud waste reduction opportunity to assess</span></div>
          <div class="metric"><strong>2x</strong><span>Faster release readiness through automation</span></div>
          <div class="metric"><strong>24h</strong><span>Initial response goal for qualified inquiries</span></div>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-inner">
        <div class="section-heading reveal"><h2>Balanced view.</h2><p>Good consulting should make both advantages and required effort visible.</p></div>
        <div class="comparison reveal">
          <div class="comparison-row"><div><strong>Pros</strong><p>Broad capability, single technology partner, scalable solutions, practical consulting, and security-aware delivery.</p></div><div><strong>Considerations</strong><p>Deeper transformation may require discovery workshops, phased implementation, and ongoing collaboration.</p></div></div>
          <div class="comparison-row"><div><strong>Best fit</strong><p>Businesses that want a clear technology roadmap and reliable execution support.</p></div><div><strong>Less ideal</strong><p>Projects where the desired solution is already fixed and no discovery or improvement is allowed.</p></div></div>
        </div>
      </div>
    </section>
    <section class="cta-section">
      <div class="section-inner">
        <div class="cta-band reveal">
          <div>
            <div class="eyebrow" style="color:var(--cyan)">Decision-ready next steps</div>
            <h2>Move from technology uncertainty to a clear next step.</h2>
            <p>Bring the challenge. We will help frame the options and identify the most practical starting point.</p>
          </div>
          <div class="cta-actions">
            <a class="button" href="${homeHref("contact.html")}">${icon("calendar-check", 18)} Get Consultation</a>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderContact() {
  renderShell(`
    ${hero({
      eyebrow: "Contact us",
      title: "Let's Discuss Your Technology Goals.",
      lead: "Share the context around your project, support need, or technology challenge. Our team will review your request and get back to you shortly.",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1800&q=80",
      panel: false,
      short: true,
      points: [
        "Use the form for project details, service interest, budget range, and preferred contact method.",
        "You can also contact us directly by email or phone for urgent inquiries.",
        "After submission, the page confirms your inquiry immediately."
      ]
    })}
    <section class="section soft">
      <div class="section-inner contact-layout">
        <form class="form-panel reveal" id="contactForm">
          <div class="form-grid">
            <div class="field"><label for="name">Full name</label><input id="name" name="name" autocomplete="name" required></div>
            <div class="field"><label for="company">Company name</label><input id="company" name="company" autocomplete="organization" required></div>
            <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required></div>
            <div class="field"><label for="phone">Phone</label><input id="phone" name="phone" type="tel" autocomplete="tel" required></div>
            <div class="field"><label for="interest">Service interest</label><select id="interest" name="interest" required><option value="">Select a service</option>${serviceList.map(item => `<option>${item.title}</option>`).join("")}<option>General Inquiry</option></select></div>
            <div class="field"><label for="budget">Project budget range</label><select id="budget" name="budget" required><option value="">Select a range</option><option>Under USD 5,000</option><option>USD 5,000 - 15,000</option><option>USD 15,000 - 50,000</option><option>USD 50,000+</option><option>Not sure yet</option></select></div>
            <div class="field"><label for="method">Preferred contact method</label><select id="method" name="method" required><option>Email</option><option>Phone</option><option>WhatsApp</option></select></div>
            <div class="field full"><label for="message">Message</label><textarea id="message" name="message" required placeholder="Tell us what you want to improve, secure, build, migrate, or support."></textarea></div>
          </div>
          <div class="hero-actions"><button class="button" type="submit">${icon("send", 18)} Submit Inquiry</button></div>
          <div class="success-message" id="successMessage">Thank you for contacting us. Our team will get back to you shortly.</div>
        </form>
        <aside class="contact-panel reveal">
          <h2>Direct contact</h2>
          <p>Use the form for project context, or reach out directly through the channels below.</p>
          <div class="contact-detail">${icon("mail", 22)}<div><strong>Email</strong><br><a href="mailto:${company.email}">${company.email}</a></div></div>
          <div class="contact-detail">${icon("phone", 22)}<div><strong>Phone</strong><br><a href="tel:+66811304710">${company.phone}</a></div></div>
          <div class="contact-detail">${icon("map-pin", 22)}<div><strong>Address</strong><br>${company.address}</div></div>
          <div class="contact-detail">${icon("file-badge", 22)}<div><strong>Registration</strong><br>${company.registration}</div></div>
        </aside>
      </div>
    </section>
  `);
}

function wireInteractions() {
  const toggle = document.querySelector(".menu-toggle");
  toggle?.addEventListener("click", () => document.body.classList.toggle("nav-open"));

  document.querySelectorAll(".nav-link, .dropdown-menu a").forEach(link => {
    link.addEventListener("click", () => document.body.classList.remove("nav-open"));
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    document.getElementById("successMessage")?.classList.add("visible");
    form.reset();
  });

  window.lucide?.createIcons();
}

if (page === "home") renderHome();
if (page === "services") renderServices();
if (page === "service-detail") renderServiceDetail();
if (page === "about") renderAbout();
if (page === "why-us") renderWhyUs();
if (page === "contact") renderContact();
