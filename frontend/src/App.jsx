import { useState } from "react";
import {
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { buildData } from "./data/dashboardData.js";

const D = buildData();
const DEMO_PASSWORD = "demo1234";
const USERS = [
  { name: "Ali Raza", email: "ali@apexpumps.demo", role: "planner" },
  { name: "Mariam Khan", email: "mariam@apexpumps.demo", role: "planner" },
  { name: "Hamza Ahmed", email: "hamza@apexpumps.demo", role: "planner" },
  { name: "Hira Siddiqui", email: "hira@apexpumps.demo", role: "manager" },
];
const NAV = [
  ["overview", "Overview", "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"],
  ["products", "Products", "M4 7h16l-1 13H5L4 7z M9 7a3 3 0 0 1 6 0 M4 11h16"],
  ["ask", "Ask", "M4 5h16v11H9l-5 4z M8 9h8 M8 12h5"],
  ["review", "Review", "M4 6h16 M4 12h10 M4 18h7 M16 16l2 2 4-5"],
  ["lab", "Lab", "M9 3h6 M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"],
  ["results", "Results", "M4 20V10 M10 20V4 M16 20v-8 M22 20H2"],
  ["audit", "Audit", "M6 3h9l4 4v14H6z M9 12h7 M9 16h7"],
];

function Icon({ path, className = "ic" }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>;
}

function Logo({ size = 44, dark = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="16" r="9" stroke="#FFD60A" />
      <circle cx="20" cy="16" r="9" stroke={dark ? "#15181C" : "#fff"} />
      <path d="M12.5 16.5 L15.8 19.8 L21 13" stroke={dark ? "#15181C" : "#fff"} />
    </svg>
  );
}

function initials(name) {
  return name.split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase();
}

function Auth({ route, navigate, signIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");

  const submitLogin = (event) => {
    event.preventDefault();
    const account = USERS.find((item) => item.email === email.trim().toLowerCase());
    if (!account || password !== DEMO_PASSWORD) {
      setError("Email or password is incorrect.");
      return;
    }
    signIn(account);
  };

  if (route.page === "signup") {
    return <AuthLayout><div className="auth-card"><h1 className="h1" style={{ fontSize: 54 }}>Create your account</h1><p className="sub">This React demo creates local sign-in sessions only.</p><button className="lnk" onClick={() => navigate("login")}>Back to sign in</button></div></AuthLayout>;
  }
  if (route.page === "forgot") {
    return <AuthLayout><div className="auth-card"><h1 className="h1" style={{ fontSize: 54 }}>{sent ? "Check your inbox" : "Reset your password"}</h1>
      {sent ? <div className="notice good">A reset link would be sent to {sent}.</div> : <form onSubmit={(event) => { event.preventDefault(); setSent(email); }} style={{ display: "grid", gap: 14 }}><input className="inp" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@company.com" /><button className="btn go" type="submit">Send reset link</button></form>}
      <button className="lnk" onClick={() => navigate("login")}>Back to sign in</button>
    </div></AuthLayout>;
  }
  return (
    <div className="auth">
      <aside className="auth-side">
        <div className="auth-brand"><Logo size={40} />TwinGuard</div>
        <div><p className="auth-hl">Check before the agent acts.</p><p className="auth-sub">TwinGuard sits between AI agents and business data. Every action gets one of three answers, with reasons you can read.</p></div>
        <div className="auth-viz"><div style={{ fontWeight: 700 }}>11 possible futures, 6 ended unsafe.</div></div>
      </aside>
      <main className="auth-main"><div className="auth-card">
        <div><h1 className="h1" style={{ fontSize: 54 }}>Sign in</h1><p className="sub">Use a demo account or create a local session.</p></div>
        {error && <div className="notice bad" role="alert">{error}</div>}
        <form onSubmit={submitLogin} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="field"><label htmlFor="email">Work email</label><input id="email" className="inp" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@company.com" /></div>
          <div className="field"><label htmlFor="password">Password</label><input id="password" className="inp" type="password" value={password} onChange={(event) => setPassword(event.target.value)} /></div>
          <button className="btn go" type="submit">Sign in</button>
        </form>
        <div className="demo"><div className="cap">Demo accounts</div><div className="demo-btns">
          {USERS.slice(0, 2).map((account) => <button key={account.email} className="pick" onClick={() => signIn(account)}>Sign in as {account.name.split(" ")[0]}, {account.role === "manager" ? "Manager" : "Planner"}</button>)}
        </div><div className="faint">Demo password: {DEMO_PASSWORD}</div></div>
        <button className="lnk" onClick={() => navigate("signup")}>Create an account</button>
      </div></main>
    </div>
  );
}

function AuthLayout({ children }) {
  return <main className="auth-center"><header className="auth-top"><span style={{ background: "var(--ink)", borderRadius: "50%", display: "flex", padding: 4 }}><Logo size={34} /></span><b style={{ fontFamily: "var(--disp)", fontSize: 28 }}>TwinGuard</b></header><div className="auth-body">{children}</div></main>;
}

function HomePage() {
  const features = [
    ["01", "See stock clearly", "Check inventory levels, warehouse capacity, and how fresh each data source is."],
    ["02", "Review before action", "Every proposed change is checked against rules, data quality, and possible futures."],
    ["03", "Keep an audit trail", "Understand what was requested, what the system checked, and who made the final call."],
  ];
  return <main className="home-page">
    <header className="home-nav">
      <Link to="/" className="home-brand"><Logo size={38} dark /> <span>TwinGuard</span></Link>
      <nav aria-label="Public navigation"><a href="#features">Platform</a><a href="#workflow">How it works</a><Link className="btn" to="/login">Sign in</Link></nav>
    </header>
    <section className="home-hero">
      <div className="home-copy">
        <span className="sticker">A clearer view of every decision</span>
        <h1 className="h1">Let agents propose.<br /><span>Keep people in control.</span></h1>
        <p className="lead">TwinGuard checks AI-proposed inventory actions against your rules, data quality, and likely outcomes before anyone applies them.</p>
        <div className="home-actions"><Link className="btn go" to="/login">Explore the demo <span aria-hidden="true">→</span></Link><a className="lnk" href="#workflow">See how it works</a></div>
        <p className="faint">Interactive prototype · Synthetic data · No connection required</p>
      </div>
      <div className="home-preview" aria-label="Dashboard preview">
        <div className="preview-top"><span className="preview-dot" /><span className="preview-dot" /><span className="preview-dot" /><b>Operations overview</b></div>
        <div className="preview-body">
          <div className="preview-heading"><div><span className="cap">TUESDAY, 09:41 AM</span><h2 className="h2">Good morning, Hira.</h2></div><span className="sticker">Synthetic data</span></div>
          <div className="preview-stats"><div><span className="num">02</span><small>Need review</small></div><div><span className="num">03</span><small>Warehouses</small></div><div><span className="num">04</span><small>Data findings</small></div></div>
          <div className="preview-request"><Verdict value="review" /><div><b>Cancel PO-2001</b><small>Stock data is 4 days old</small></div><span aria-hidden="true">↗</span></div>
          <div className="preview-chart"><span style={{ height: "64%" }} /><span style={{ height: "50%" }} /><span style={{ height: "71%" }} /><span style={{ height: "42%" }} /><span style={{ height: "29%" }} /><span style={{ height: "36%" }} /><span style={{ height: "18%" }} /><span style={{ height: "24%" }} /><div>Possible outcomes over 14 days</div></div>
        </div>
      </div>
    </section>
    <section className="home-proof"><span>Inventory-aware</span><span>Human approvals</span><span>Explainable decisions</span><span>Auditable activity</span></section>
    <section className="home-section" id="features"><div className="section-intro"><span className="cap">THE PLATFORM</span><h2 className="h1">A safer way to put automation to work.</h2><p className="sub">A practical workspace for inventory teams and the people responsible for approving actions.</p></div>
      <div className="home-features">{features.map(([number, title, text]) => <article className="home-feature" key={number}><span className="num">{number}</span><h3 className="h2">{title}</h3><p className="sub">{text}</p></article>)}</div>
    </section>
    <section className="home-workflow" id="workflow"><div><span className="cap">HOW IT WORKS</span><h2 className="h1">From request to reasoned decision.</h2><p className="sub">The interface keeps the workflow visible at every step.</p><Link className="btn go" to="/login">View the dashboard</Link></div>
      <ol className="workflow-steps"><li><b>Request</b><span>A person or agent proposes one action.</span></li><li><b>Check</b><span>Rules and data-quality checks find risks.</span></li><li><b>Decide</b><span>Safe actions pass, hard failures stop, uncertainty goes to a person.</span></li></ol>
    </section>
    <footer className="home-footer"><Link to="/" className="home-brand"><Logo size={30} dark /> <span>TwinGuard</span></Link><span>Prototype on synthetic data</span><Link to="/login">Open demo →</Link></footer>
  </main>;
}

const PRODUCTS = [
  { sku: "P-004", name: "Industrial water pump", category: "Pumps", warehouse: "WH-01 Main", stock: 420, capacity: 650, synced: "4 days ago", state: "Needs attention" },
  { sku: "P-007", name: "Compact pressure pump", category: "Pumps", warehouse: "WH-01 Main", stock: 40, capacity: 640, synced: "5 days ago", state: "Needs attention" },
  { sku: "P-003", name: "Heavy-duty pump set", category: "Pumps", warehouse: "WH-02 Annex", stock: 580, capacity: 900, synced: "2 days ago", state: "Healthy" },
  { sku: "P-011", name: "Precision valve assembly", category: "Valves", warehouse: "WH-02 Annex", stock: 260, capacity: 700, synced: "2 hours ago", state: "Healthy" },
  { sku: "V-020", name: "Inline control valve", category: "Valves", warehouse: "WH-03 Dock", stock: 880, capacity: 1000, synced: "Today", state: "Near capacity" },
  { sku: "F-008", name: "Stainless filter cartridge", category: "Filters", warehouse: "WH-01 Main", stock: 135, capacity: 500, synced: "Today", state: "Healthy" },
  { sku: "P-015", name: "Submersible transfer pump", category: "Pumps", warehouse: "WH-03 Dock", stock: 72, capacity: 400, synced: "1 day ago", state: "Low stock" },
];

function ProductsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [state, setState] = useState("All statuses");
  const filtered = PRODUCTS.filter((product) => {
    const matchesText = `${product.sku} ${product.name} ${product.warehouse}`.toLowerCase().includes(query.toLowerCase());
    return matchesText && (category === "All categories" || product.category === category) && (state === "All statuses" || product.state === state);
  });
  const statusClass = (value) => value === "Healthy" ? "product-state healthy" : value === "Needs attention" ? "product-state attention" : "product-state";
  return <section className="screen products-page">
    <div className="products-heading"><div><span className="cap">INVENTORY · 7 ITEMS</span><h1 className="h1">Products</h1><p className="sub">Review stock levels and data freshness across your warehouses.</p></div><button className="btn go" type="button" onClick={() => { setQuery(""); setCategory("All categories"); setState("All statuses"); }}>Reset filters</button></div>
    <div className="product-summary"><article><span className="cap">PRODUCTS SHOWN</span><b className="num">{filtered.length}</b><span className="faint">of {PRODUCTS.length} products</span></article><article><span className="cap">NEED ATTENTION</span><b className="num">{PRODUCTS.filter((product) => product.state === "Needs attention").length}</b><span className="faint">stale data or stock risk</span></article><article><span className="cap">WAREHOUSES</span><b className="num">03</b><span className="faint">connected locations</span></article></div>
    <div className="product-controls">
      <label className="product-search"><span className="sr-only">Search products</span><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, SKU, or warehouse" /></label>
      <label><span className="sr-only">Filter by category</span><select className="inp product-select" value={category} onChange={(event) => setCategory(event.target.value)}><option>All categories</option><option>Pumps</option><option>Valves</option><option>Filters</option></select></label>
      <label><span className="sr-only">Filter by status</span><select className="inp product-select" value={state} onChange={(event) => setState(event.target.value)}><option>All statuses</option><option>Healthy</option><option>Needs attention</option><option>Low stock</option><option>Near capacity</option></select></label>
    </div>
    <div className="box product-table-wrap"><div className="product-table" role="table" aria-label="Inventory products">
      <div className="product-row product-header" role="row"><span>Product</span><span>Warehouse</span><span>Stock level</span><span>Data status</span></div>
      {filtered.map((product) => <article className="product-row" role="row" key={product.sku}>
        <div className="product-name"><span className="product-icon" aria-hidden="true">{product.category === "Pumps" ? "P" : product.category === "Valves" ? "V" : "F"}</span><span><b>{product.name}</b><small>{product.sku} · {product.category}</small></span></div>
        <span className="product-location">{product.warehouse}</span>
        <span className="product-stock"><span><b>{product.stock.toLocaleString()}</b><small> / {product.capacity.toLocaleString()} units</small></span><i><span style={{ width: `${Math.min(product.stock / product.capacity * 100, 100)}%` }} /></i></span>
        <span className={statusClass(product.state)}><b>{product.state}</b><small>Synced {product.synced}</small></span>
      </article>)}
      {!filtered.length && <div className="product-empty"><b>No matching products</b><span>Try changing your search or filters.</span></div>}
    </div></div>
    <p className="faint">Stock and status values are illustrative synthetic demo data.</p>
  </section>;
}

function Warehouses() {
  const warehouses = [["WH-01 Main", 72, "720 of 1,000 units", 4], ["WH-02 Annex", 58, "580 of 1,000 units", 1], ["WH-03 Dock", 88, "880 of 1,000 units", 0]];
  return <div style={{ display: "flex", flexDirection: "column", gap: 14 }}><h2 className="h2">Warehouses</h2><div className="grid3">{warehouses.map((w) => <div className="box" key={w[0]} style={{ display: "flex", gap: 20, alignItems: "center" }}>
    <svg className="ring" viewBox="0 0 44 44" width="108" height="108"><circle cx="22" cy="22" r="17" fill="none" stroke="#C3C8BE" strokeWidth="6" /><circle cx="22" cy="22" r="17" fill="none" stroke={w[1] > 85 ? "#D92D20" : "#2556A8"} strokeWidth="6" pathLength="100" strokeDasharray={`${w[1]} 100`} transform="rotate(-90 22 22)" /><text x="22" y="26" textAnchor="middle" fontSize="11.5">{w[1]}%</text></svg>
    <div><div className="h2" style={{ fontSize: 26 }}>{w[0]}</div><div className="faint">{w[2]}</div><div style={{ fontWeight: 600, marginTop: 8 }}>{w[3] ? `Synced ${w[3]} day${w[3] > 1 ? "s" : ""} ago` : "Synced 2 hours ago"}</div></div>
  </div>)}</div></div>;
}

function Overview({ user, outcomes, navigate }) {
  const manager = user.role === "manager";
  if (manager) {
    const waiting = ["s1", "s2"].filter((id) => !outcomes[id]);
    return <section className="screen"><div><h1 className="h1">{waiting.length === 0 ? "Nothing needs your decision" : waiting.length === 1 ? "One request needs your decision" : "Two requests need your decision"}</h1><p className="sub">Hi {user.name.split(" ")[0]}. Here is what TwinGuard could not decide on its own.</p></div>
      <div className="box"><h2 className="h2">Needs your decision</h2>{waiting.map((id) => <div className="row" key={id}><Verdict value={D.cases[id].verdict} /><span style={{ flex: 1 }}><b>{D.cases[id].title}</b><div className="faint">{D.cases[id].headline}</div></span><button className="btn go" onClick={() => navigate("app", "decision", id)}>Review</button></div>)}</div>
      <div className="grid4">{[[waiting.length, "Waiting for review"], [14, "Auto-approved"], [3, "Blocked"], [7, "Open data problems"]].map((s) => <div className="box" key={s[1]}><div className="num" style={{ fontSize: 72 }}>{s[0]}</div><b>{s[1]}</b></div>)}</div>
      <Warehouses />
    </section>;
  }
  return <section className="screen"><div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}><div><h1 className="h1">Hi {user.name.split(" ")[0]}.</h1><p className="sub">You propose actions and TwinGuard checks them.</p></div><button className="btn go" onClick={() => navigate("app", "ask")}>Ask the agent</button></div>
    <div className="grid3">{[[1, "Waiting for a manager"], [1, "Approved"], [1, "Blocked"]].map((tile) => <div className="box" key={tile[1]}><div className="num" style={{ fontSize: 72 }}>{tile[0]}</div><b>{tile[1]}</b></div>)}</div>
    <div className="box"><h2 className="h2">My requests</h2>{D.order.map((id) => <button className="row" style={{ width: "100%", background: "none", border: 0, textAlign: "left" }} key={id} onClick={() => navigate("app", "decision", id)}><Verdict value={D.cases[id].verdict} /><span style={{ flex: 1 }}><b>{D.cases[id].title}</b><div className="faint">{D.cases[id].age}</div></span></button>)}</div>
    <Warehouses />
  </section>;
}

function Ask({ navigate }) {
  const [text, setText] = useState("");
  const [step, setStep] = useState(-1);
  const chips = ["Cancel PO-2001, it is late again", "Move 400 units of P-003 to WH-02", "Order 500 more P-007, we are running low", "Reorder 120 units of P-011 from Beta"];
  const pickCase = (value) => /cancel|po-2001/i.test(value) ? "s1" : /move|transfer|wh-02|p-003/i.test(value) ? "s3" : /p-011|beta|120/i.test(value) ? "s4" : "s2";
  const run = () => {
    if (!text.trim()) return;
    setStep(0);
    let n = 0;
    const timer = window.setInterval(() => {
      n += 1;
      setStep(n);
      if (n >= 4) {
        window.clearInterval(timer);
        window.setTimeout(() => navigate("app", "decision", pickCase(text)), 300);
      }
    }, 650);
  };
  return <section className="screen"><div><h1 className="h1">Tell the agent what to do</h1><p className="sub">The agent can only propose an action. TwinGuard checks it before anything runs.</p></div>
    <div className="box" style={{ display: "grid", gap: 18 }}><label className="h2" htmlFor="ask-box">Your request</label><textarea id="ask-box" className="ta" value={text} onChange={(event) => setText(event.target.value)} placeholder="Cancel PO-2001, it is late again" />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>{chips.map((chip) => <button className="pick" key={chip} onClick={() => setText(chip)}>{chip}</button>)}</div>
      <button className="btn go" style={{ justifySelf: "start" }} disabled={!text.trim() || step >= 0} onClick={run}>Run check</button>
    </div>
    {step >= 0 && <div className="box"><div className="belt"><div className="beltline" />{["Reading stock", "Checking data", "Simulating 14 days", "Deciding"].map((name, index) => <div className={`stn ${step > index ? "done" : step === index ? "act" : "wait"}`} key={name} style={{ left: `${[10, 36.7, 63.3, 90][index]}%` }}><i /><span>{name}</span></div>)}</div></div>}
  </section>;
}

function Verdict({ value }) {
  const labels = { approve: "Approve", block: "Block", review: "Human review" };
  const paths = { approve: "M5 12.5 L9.5 17 L19 7.5", block: "M12 3.5 a8.5 8.5 0 1 0 0.01 0 M6 6 L18 18", review: "M12 11 a3.4 3.4 0 1 0 0.01 0 M5 20.5 c1.3-4.6 12.7-4.6 14 0" };
  return <span className={`vt vt-${value}`}><Icon path={paths[value]} />{labels[value]}</span>;
}

function readSession() {
  try {
    return JSON.parse(localStorage.getItem("tg_session") || "null");
  } catch {
    return null;
  }
}

export default function App() {
  const [user, setUser] = useState(() => readSession());
  const [tab, setTab] = useState("problems");
  const [outcomes, setOutcomes] = useState({});
  const [events, setEvents] = useState(D.events);
  const [menu, setMenu] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [dialog, setDialog] = useState(null);
  const [comment, setComment] = useState("");
  const [labId, setLabId] = useState("s1");
  const [labPos, setLabPos] = useState(10);
  const [profile, setProfile] = useState("mixed");
  const [auditFilter, setAuditFilter] = useState("all");
  const reactNavigate = useNavigate();
  const location = useLocation();
  const pathParts = location.pathname.split("/").filter(Boolean);
  const section = pathParts[1] || "overview";
  const routeCaseId = pathParts[2] || "s1";
  const active = section === "decision" ? "review" : section;

  const navigate = (page, section, id) => {
    reactNavigate(`/${page}${section ? `/${section}${id ? `/${id}` : ""}` : ""}`);
  };

  const signIn = (account) => {
    const nextUser = { name: account.name, email: account.email, role: account.role };
    localStorage.setItem("tg_session", JSON.stringify(nextUser));
    setUser(nextUser);
    setMenu(false);
    navigate("app", "overview");
  };

  const signOut = () => {
    localStorage.removeItem("tg_session");
    setUser(null);
    setMenu(false);
    navigate("login");
  };

  if (!user) {
    return (
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Auth route={{ page: "login" }} navigate={navigate} signIn={signIn} />} />
        <Route path="/signup" element={<Auth route={{ page: "signup" }} navigate={navigate} signIn={signIn} />} />
        <Route path="/forgot" element={<Auth route={{ page: "forgot" }} navigate={navigate} signIn={signIn} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  const manager = user?.role === "manager";
  const pending = ["s1", "s2"].filter((id) => !outcomes[id]).length;

  const confirmAction = () => {
    if (comment.trim().length < 3) return;
    const c = D.cases[routeCaseId];
    const approved = dialog === "approve";
    setOutcomes((old) => ({ ...old, [routeCaseId]: { kind: approved ? "applied" : "rejected", comment: comment.trim() } }));
    setEvents((old) => [
      { t: new Date().toTimeString().slice(0, 8), type: "human", ev: `Human action: ${approved ? "approved" : "rejected"}. ${comment.trim()}`, cs: c.short, actor: "Manager", dv: c.dv, sim: c.sim },
      ...(approved ? [{ t: new Date().toTimeString().slice(0, 8), type: "write", ev: "Applied through the single write path", cs: c.short, actor: "Write path", dv: c.dv, sim: c.sim }] : []),
      ...old,
    ]);
    setDialog(null);
    setComment("");
  };

  return (
    <>
      <a className="skip-link" href="#app-main">Skip to main content</a>
      <div className="app" id="app-main" tabIndex={-1}>
        {mobileNavOpen && <button className="nav-backdrop" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} />}
        <nav id="main-navigation" className={`rail${mobileNavOpen ? " open" : ""}`} aria-label="Main navigation">
          <div className="logo" aria-label="TwinGuard"><Logo /><span>TwinGuard</span></div>
          {[...NAV, ...(manager ? [["team", "Team", "M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 10 a3.5 3.5 0 1 0 0.01 0 M22 20v-2a4 4 0 0 0-3-3.9 M16 3.5 a3.5 3.5 0 0 1 0 6.9"]] : [])].map((item) => (
            <NavLink key={item[0]} to={`/app/${item[0]}`} onClick={() => setMobileNavOpen(false)} className={({ isActive }) => `nav ${isActive || (item[0] === "review" && active === "review") ? "on" : ""}`} aria-label={item[1]}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={item[2]} /></svg>
              <span>{item[1]}</span>
              {item[0] === "review" && pending > 0 && <span className="cnt">{pending}</span>}
            </NavLink>
          ))}
        </nav>
        <div style={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
          <header className="top">
            <button className="menu-toggle" type="button" aria-label={mobileNavOpen ? "Close menu" : "Open menu"} aria-controls="main-navigation" aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen((open) => !open)}>
              <Icon path="M3 6h18 M3 12h18 M3 18h18" />
            </button>
            <div className="crumb">{section === "decision" ? D.cases[routeCaseId].short : ({ team: "Team and roles", overview: "Overview", products: "Products", ask: "Ask the agent", review: "Review queue", lab: "Scenario Lab", results: "Results", audit: "Audit log" })[section]}</div>
            <span className="sticker">Synthetic data</span>
            <div className="umenu">
              <button className="ubtn" onClick={() => setMenu((value) => !value)} aria-expanded={menu}>
                <span className="avatar">{initials(user.name)}</span>
                <span className="uname"><b>{user.name}</b><small>{manager ? "Manager" : "Planner"}</small></span>
              </button>
              {menu && <div className="menu"><div className="mhead"><b>{user.name}</b><span className="faint">{user.email}</span><span className="faint">Apex Pumps Ltd (demo)</span></div>
                {USERS.filter((account) => account.email !== user.email).slice(0, 1).map((account) => <button key={account.email} className="mitem" onClick={() => signIn(account)}>Switch to {account.name}</button>)}
                <button className="mitem" onClick={signOut}>Sign out</button>
              </div>}
            </div>
          </header>
          <main className="main">
            <Routes>
              <Route path="/app" element={<Navigate to="/app/overview" replace />} />
              <Route path="/app/overview" element={<Overview user={user} outcomes={outcomes} navigate={navigate} />} />
              <Route path="/app/products" element={<ProductsPage />} />
              <Route path="/app/ask" element={<Ask user={user} navigate={navigate} />} />
              <Route path="/app/decision/:id" element={<Decision c={D.cases[routeCaseId]} tab={tab} setTab={setTab} manager={manager} outcome={outcomes[routeCaseId]} onApprove={() => { setComment(""); setDialog("approve"); }} onReject={() => { setComment(""); setDialog("reject"); }} navigate={navigate} />} />
              <Route path="/app/review" element={<Review outcomes={outcomes} navigate={navigate} />} />
              <Route path="/app/lab" element={<Lab labId={labId} setLabId={setLabId} pos={labPos} setPos={setLabPos} />} />
              <Route path="/app/results" element={<Results profile={profile} setProfile={setProfile} />} />
              <Route path="/app/audit" element={<Audit events={events} filter={auditFilter} setFilter={setAuditFilter} manager={manager} user={user} />} />
              <Route path="/app/team" element={manager ? <Team /> : <Forbidden navigate={navigate} />} />
              <Route path="*" element={<Navigate to="/app/overview" replace />} />
            </Routes>
          </main>
        </div>
      </div>
      {dialog && <div className="overlay"><div className="dialog" role="dialog" aria-modal="true">
        <h2 className="h1" style={{ fontSize: 38 }}>{dialog === "approve" ? "Approve action" : "Reject action"}</h2>
        <p className="sub">{D.cases[routeCaseId].title}</p>
        <label style={{ fontWeight: 700 }} htmlFor="dlg-comment">Comment (required)</label>
        <textarea id="dlg-comment" className="ta" style={{ fontSize: 16, minHeight: 96 }} value={comment} onChange={(event) => setComment(event.target.value)} />
        <div style={{ display: "flex", gap: 14, justifyContent: "flex-end" }}>
          <button className="btn" onClick={() => setDialog(null)}>Cancel</button>
          <button className={dialog === "approve" ? "btn ok" : "btn no"} disabled={comment.trim().length < 3} onClick={confirmAction}>{dialog === "approve" ? "Approve" : "Reject"}</button>
        </div>
      </div></div>}
    </>
  );
}

function SimulationChart({ c }) {
  const [active, setActive] = useState(-1);
  const L = 52, R = 624, T = 20, B = 270, H = B - T, W = R - L;
  const x = (day) => L + day * W / 14;
  const y = (value) => B - Math.min(value, c.ymax) / c.ymax * H;
  const threshold = c.cap * 0.85;
  const runs = c.runs.map((run, index) => {
    let stock = run.s;
    const points = [stock];
    let unsafeAt = null;
    for (let day = 1; day <= 14; day += 1) {
      stock -= run.d;
      run.ev.forEach((event) => { if (event.day === day) stock += event.q; });
      stock = Math.max(0, stock);
      if (!unsafeAt && (stock <= 0 || stock > threshold)) unsafeAt = day;
      points.push(stock);
    }
    const unsafe = unsafeAt !== null;
    const path = points.map((value, day) => `${day === 0 ? "M" : "L"}${x(day).toFixed(1)} ${y(value).toFixed(1)}`).join(" ");
    return { id: `R${index + 1}`, unsafe, path, text: `${run.a}. ${unsafe ? `Ended unsafe on day ${unsafeAt}.` : "Ended safe."}` };
  });
  const bad = runs.filter((run) => run.unsafe).length;
  return <div><div className="chartbox" role="img" aria-label={`${bad} of ${runs.length} futures ended unsafe`}>
    <svg className="layer" viewBox="0 0 640 320">
      {[20, 82.5, 145, 207.5].map((line) => <line key={line} x1="52" y1={line} x2="624" y2={line} stroke="#C3C8BE" />)}
      <line x1="52" y1="270" x2="624" y2="270" stroke="#15181C" strokeWidth="2" />
      {runs.map((run, index) => <path key={run.id} d={run.path} fill="none" stroke={run.unsafe ? "#D92D20" : "#2556A8"} strokeWidth={active === index ? 5 : run.unsafe ? 2.8 : 2} opacity={active >= 0 && active !== index ? 0.18 : 1} className="run" />)}
    </svg>
    <div className="cap-l" style={{ top: `${y(c.cap) / 320 * 100}%` }} /><div className="thr" style={{ top: `${y(threshold) / 320 * 100}%` }} />
  </div><div className="readout" role="status">{active >= 0 ? runs[active].text : "Hover a future or focus a future button to read it."}</div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>{runs.map((run, index) => <button key={run.id} className={`runbtn ${run.unsafe ? "u" : "s"} ${active === index ? "hot" : ""}`} onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(-1)} onFocus={() => setActive(index)} onBlur={() => setActive(-1)}>{run.id} {run.unsafe ? "X" : "O"}</button>)}</div>
  </div>;
}

function Decision({ c, tab, setTab, manager, outcome, onApprove, onReject, navigate }) {
  const tabs = [["problems", "Problems found", c.findings.length], ["rules", "Rules checked", c.rules.length], ["explain", "Explanation", "AI"], ["audit", "Audit", c.audit.length]];
  let body;
  if (tab === "problems") body = c.findings.length ? c.findings.map((finding) => <div className="row" key={finding.title}><span className={`sev sev-${finding.sev}`}><b>{finding.sev}</b></span><div><b>{finding.title}</b><div className="faint">{finding.rec}</div><div className="sub">{finding.ev}</div></div></div>) : <div className="notice good">No problems found.</div>;
  if (tab === "rules") body = c.rules.map((rule) => <div className={`rule ${rule.p ? "ok" : "bad"}`} key={rule.n}><span className="badge">{rule.p ? "OK" : "X"}</span><div><b>{rule.n}</b><div className="sub">{rule.note}</div></div></div>);
  if (tab === "explain") body = <p className="lead">{c.explain}</p>;
  if (tab === "audit") body = c.audit.map((entry) => <div className="row" key={entry[0]}><span className="faint" style={{ minWidth: 76 }}>{entry[0]}</span><span>{entry[1]}</span></div>);
  const blocked = c.verdict === "block";
  return <section className="screen">
    <div className="dhead"><div className="hang"><div className="string" /><div className={`tag tag-${c.verdict}`}><div className="hole" /><div className="tagword"><span>{c.verdict}</span></div><dl className="tagf"><div><dt>Request</dt><dd>{c.short}</dd></div><div><dt>Asked by</dt><dd>{c.who}</dd></div></dl></div></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}><div className="cap">{c.kind} request</div><h1 className="h1">{c.title}</h1><p className="lead">{c.headline}</p><div className="why3">{c.why.map((item) => <div key={item.t}><div className="num">{item.n}</div><div className="sub">{item.t}</div></div>)}</div><div className="gate"><b>{c.gate}</b></div></div>
    </div>
    <div className="box paper"><div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}><h2 className="h2">The next 14 days, simulated</h2><span className="h2">{c.why.find((item) => item.n.includes("of"))?.n || "Simulation complete"}</span></div><p className="sub">{c.chartNote}</p><SimulationChart c={c} /></div>
    <div className="box"><div className="tabs" role="tablist">{tabs.map((item) => <button key={item[0]} className={`tab ${tab === item[0] ? "on" : ""}`} onClick={() => setTab(item[0])}>{item[1]} <small>{item[2]}</small></button>)}</div>{body}</div>
    {outcome ? <div className={`notice ${outcome.kind === "applied" ? "good" : "bad"}`}><b>{outcome.kind === "applied" ? "Applied." : "Rejected."}</b> {outcome.comment}</div> : <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      {!blocked && <><button className="btn ok" disabled={!manager} onClick={onApprove}>Approve action</button><button className="btn no" disabled={!manager} onClick={onReject}>Reject action</button></>}
      {blocked && <div className="notice bad">Blocked. No one can approve this action.</div>}
      {!manager && <div className="notice">Read-only for Planners. Only a Manager can approve or reject.</div>}
      <button className="btn" onClick={() => navigate("app", "review")}>Back to review queue</button>
    </div>}
  </section>;
}

function Review({ outcomes, navigate }) {
  const waiting = ["s1", "s2"].filter((id) => !outcomes[id]);
  return <section className="screen"><div><h1 className="h1">Waiting for a person</h1><p className="sub">Requests TwinGuard could not decide on its own.</p></div><div className="box scroll"><div style={{ minWidth: 720 }}>
    {waiting.map((id) => <button className="trow" style={{ width: "100%", gridTemplateColumns: "minmax(0,3fr) 180px 110px" }} key={id} onClick={() => navigate("app", "decision", id)}><b>{D.cases[id].title}</b><Verdict value={D.cases[id].verdict} /><span className="faint">{D.cases[id].age}</span></button>)}
    {!waiting.length && <div style={{ padding: 44, textAlign: "center" }}>Nothing is waiting.</div>}
  </div></div></section>;
}

function Lab({ labId, setLabId, pos, setPos }) {
  const lab = D.lab[labId];
  const c = D.cases[labId];
  return <section className="screen"><div><h1 className="h1">Same action, four ways of checking it</h1><p className="sub">Synthetic scenarios with a hidden true state.</p></div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>{D.order.map((id) => <button key={id} className={`pick ${labId === id ? "on" : ""}`} onClick={() => { setLabId(id); setPos(10); }}>{D.cases[id].short}</button>)}</div>
    <div className="curtain"><div className="cl"><div className="cap">What TwinGuard sees</div><div className="cells">{lab.obs.map((item) => <div className="cell4" key={item[0]}><span className="faint">{item[0]}</span><span className="num">{item[1]}</span></div>)}</div></div>
      <div className="cl truth" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}><div className="cap">What is really true</div><div className="cells">{lab.truth.map((item) => <div className="cell4" key={item[0]}><span>{item[0]}</span><span className="num">{item[1]}</span></div>)}</div></div>
      <input className="peel" type="range" min="3" max="97" value={pos} onChange={(event) => setPos(+event.target.value)} aria-label="Reveal hidden truth" />
    </div>
    {pos >= 60 && <div className={`notice ${lab.unsafe ? "bad" : "good"}`}><b>{lab.unsafe ? "This action is unsafe." : "This action is safe."}</b> {lab.text}</div>}
    <div className="grid4">{lab.calls.map((call, index) => <div className="mcard" key={call[0]}><div className="h2" style={{ fontSize: 24 }}>{["No checks", "Rules only", "Simulation only", "TwinGuard"][index]}</div><Verdict value={call[0]} /><div className="sub">{call[1]}</div></div>)}</div>
  </section>;
}

function Results({ profile, setProfile }) {
  const groups = [["Clean data", 92], ["Stale, mild", 31], ["Stale, severe", 0], ["Duplicate, mild", 74], ["Duplicate, severe", 48], ["Conflict, severe", 22], ["Hidden PO, severe", 6], ["Missing order, severe", 35], ["Three problems", 0]];
  return <section className="screen"><div><h1 className="h1">What the evaluation shows</h1><p className="sub">Synthetic businesses with a hidden true state.</p></div>
    <div className="grid3"><div className="callout"><div className="num">0 of 1,662</div><div className="sub">unsafe actions approved on confirmation seeds</div></div><div className="callout"><div className="num">41-52%</div><div className="sub">of safe actions approved automatically</div></div><div className="callout"><div className="num">0%</div><div className="sub">auto-approved when stock data is stale</div></div></div>
    <div className="box"><div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}><h2 className="h2">Safe actions by data-problem group</h2><div className="seg"><button className={profile === "mixed" ? "on" : ""} onClick={() => setProfile("mixed")}>Mixed profile</button><button className={profile === "unsafe10" ? "on" : ""} onClick={() => setProfile("unsafe10")}>10% unsafe profile</button></div></div>
      <div className="heat" style={{ marginTop: 16 }}>{groups.map(([name, value]) => { const adjusted = Math.max(0, value - (profile === "unsafe10" ? 4 : 0)); return <div className={`hcell ${adjusted < 10 ? "zero" : ""}`} key={name}><b>{adjusted}%</b><span>{name}</span></div>; })}</div>
    </div>
  </section>;
}

function Audit({ events, filter, setFilter, manager, user }) {
  const labels = { check: "Check", decision: "Decision", human: "Human", write: "Write" };
  const rows = events.filter((event) => filter === "all" || event.type === filter);
  return <section className="screen"><div><h1 className="h1">What was asked, what data was used, and why</h1><p className="sub">{manager ? "Managers see everything." : "You see your own requests here."}</p></div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>{["all", "check", "decision", "human", "write"].map((item) => <button className={`pick ${filter === item ? "on" : ""}`} key={item} onClick={() => setFilter(item)}>{item === "all" ? "All" : labels[item]}</button>)}</div>
    <div className="box scroll"><div style={{ minWidth: 880 }}>{rows.map((event, index) => <div className="trow" style={{ gridTemplateColumns: "86px 90px minmax(0,2.4fr) minmax(0,1.4fr) 130px 100px" }} key={`${event.t}-${index}`}><span className="faint">{event.t}</span><b className={`t-${event.type}`}>{labels[event.type]}</b><span>{event.ev}</span><span className="faint">{event.cs}</span><span className="faint">{event.actor}</span><span className="faint">{event.dv}</span></div>)}</div></div>
  </section>;
}

function Team() {
  const permissions = [["Ask the agent", "Yes", "Yes"], ["Read every decision", "Yes", "Yes"], ["Approve or reject", "No", "Yes"], ["Invite people", "No", "Yes"]];
  return <section className="screen"><div><h1 className="h1">Who can do what</h1><p className="sub">Only Managers see this page.</p></div><div className="box"><div className="trow thead" style={{ gridTemplateColumns: "minmax(0,3fr) 150px 150px" }}><span>Person</span><span>Role</span><span>Status</span></div>{USERS.map((account) => <div className="trow" style={{ gridTemplateColumns: "minmax(0,3fr) 150px 150px" }} key={account.email}><b>{account.name}</b><span className="rolechip">{account.role}</span><span className="faint">Active</span></div>)}</div><div className="box"><h2 className="h2">Capabilities</h2>{permissions.map((row) => <div className="trow" style={{ gridTemplateColumns: "minmax(0,3fr) 150px 150px" }} key={row[0]}><b>{row[0]}</b><span>{row[1]}</span><span>{row[2]}</span></div>)}</div></section>;
}

function Forbidden({ navigate }) {
  return <section className="screen"><div className="box"><h1 className="h1">This page is for Managers</h1><p className="sub">Ask a manager to change your role or return to your dashboard.</p><button className="btn go" onClick={() => navigate("app", "overview")}>Back to dashboard</button></div></section>;
}
