import { useState, useEffect } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const C = {
  bg:        "#FAFAFA",
  bgMid:     "#FFFFFF",
  bgCard:    "#FFFFFF",
  navy:      "#222222",
  blue:      "#003366", // Academic Navy
  blueDark:  "#002244",
  blueDeep:  "#E6EEF4",
  sky:       "#0055A4",
  skyMid:    "#3377C0",
  skyPale:   "rgba(0, 85, 164, 0.08)",
  white:     "#111111",
  dim:       "#555555",
  dimLight:  "#333333",
  border:    "#CCCCCC",
  borderSub: "#EAEAEA",
  green:     "#2E7D32",
  yellow:    "#B8860B", // Dark Goldenrod
  red:       "#C62828",
  purple:    "#4527A0",
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const mockOpportunities = [
  { id:1, title:"Neural Correlates of Decision Making", professor:"Dr. Sarah Chen", lab:"Cognitive Neuroscience Lab", school:"MIT", field:"Neuroscience", location:"In-Person", deadline:"Fall 2026", spots:2, description:"Investigate how the prefrontal cortex encodes value-based decisions using fMRI and EEG. Students assist in data collection, preprocessing, and analysis pipelines.", skills:["Python","MATLAB","Statistics"], remote:false },
  { id:2, title:"Large Language Model Alignment", professor:"Dr. James Park", lab:"AI Safety Research Group", school:"Stanford", field:"Artificial Intelligence", location:"Remote", deadline:"Applications reviewed on a rolling basis", spots:3, description:"Research on alignment techniques for frontier language models. Work involves red-teaming, RLHF pipelines, and interpretability analysis.", skills:["Python","PyTorch","ML"], remote:true },
  { id:3, title:"CRISPR Gene Editing in Cancer Cells", professor:"Dr. Maria Rodriguez", lab:"Biomedical Genomics Lab", school:"Johns Hopkins", field:"Cancer Biology", location:"In-Person", deadline:"Spring 2027", spots:1, description:"Apply CRISPR-Cas9 to identify tumor suppressor genes in glioblastoma cell lines. Training provided for all wet-lab techniques.", skills:["Biology","Lab Techniques","Data Analysis"], remote:false },
  { id:4, title:"Climate Economics & Carbon Pricing", professor:"Dr. Alex Thompson", lab:"Environmental Policy Lab", school:"Yale", field:"Economics", location:"Remote", deadline:"Fall 2026", spots:4, description:"Model the economic impacts of carbon pricing mechanisms across sectors. Uses econometric models and policy simulation frameworks.", skills:["R","Stata","Economics"], remote:true },
  { id:5, title:"Mental Health in College Students", professor:"Dr. Priya Sharma", lab:"Clinical Psychology Lab", school:"UCLA", field:"Psychology", location:"Hybrid", deadline:"Applications reviewed on a rolling basis", spots:2, description:"Longitudinal study on anxiety and depression prevalence among undergraduates. IRB-approved survey research with statistical analysis.", skills:["SPSS","Survey Design","Statistics"], remote:false },
  { id:6, title:"mRNA Vaccine Delivery Systems", professor:"Dr. Robert Kim", lab:"Drug Delivery Lab", school:"Harvard", field:"Biomedical Engineering", location:"In-Person", deadline:"Spring 2027", spots:2, description:"Design and test lipid nanoparticle formulations for improved mRNA delivery efficiency. Hands-on lab experience with cell culture systems.", skills:["Chemistry","Biology","Lab Work"], remote:false },
  { id:7, title:"Urban Air Quality Monitoring", professor:"Dr. Lisa Wang", lab:"Environmental Health Lab", school:"Columbia", field:"Public Health", location:"Hybrid", deadline:"Fall 2026", spots:3, description:"Deploy IoT sensor networks across NYC to track PM2.5 and NO2 concentrations. Covers data pipeline development and spatial analysis.", skills:["Python","GIS","Data Science"], remote:false },
  { id:8, title:"Quantum Computing Algorithms", professor:"Dr. Michael Foster", lab:"Quantum Information Lab", school:"Caltech", field:"Computer Science", location:"Remote", deadline:"Applications reviewed on a rolling basis", spots:2, description:"Develop and benchmark quantum algorithms for optimization problems using Qiskit and PennyLane. Background in linear algebra required.", skills:["Python","Qiskit","Linear Algebra"], remote:true },
];

const mockApplicants = [
  { id:1, name:"Emma Johnson",   school:"MIT",      year:"Junior",   field:"Neuroscience",  gpa:"3.92", status:"New",      applied:"May 28", email:"ejohnson@mit.edu",
    whyInterested: "I've been fascinated by how the prefrontal cortex encodes decisions since my sophomore neuropsych course. Your lab's fMRI pipeline is exactly the environment I need to test my hypotheses about value-based choices under uncertainty.",
    experience: "Two semesters as an RA in MIT's Kanwisher Lab running EEG preprocessing pipelines in MATLAB. Also completed an independent study project analyzing resting-state connectivity in anxiety patients.",
    goals: "I plan to pursue a PhD in Cognitive Neuroscience and ultimately run my own lab studying the neural basis of social decision-making." },
  { id:2, name:"Liam Chen",      school:"Stanford", year:"Sophomore",field:"AI",            gpa:"3.85", status:"Interview",applied:"May 26", email:"lchen@stanford.edu",
    whyInterested: "AI alignment is the most critical open problem in computer science today. Your red-teaming research directly addresses the gap between capability and safety, which I find compelling.",
    experience: "Built a fine-tuned LLaMA 2 model for code generation as a personal project, achieving a 12% improvement on HumanEval. Contributed two PRs to the EleutherAI open-source repository.",
    goals: "I want to work at a frontier AI lab on safety infrastructure after graduating, and this research position would give me the academic foundation I need." },
  { id:3, name:"Ava Patel",      school:"Harvard",  year:"Senior",   field:"Biomedical",    gpa:"3.97", status:"Accepted", applied:"May 22", email:"apatel@harvard.edu",
    whyInterested: "Glioblastoma has one of the lowest five-year survival rates of any cancer. The opportunity to apply CRISPR-Cas9 techniques to identify tumor suppressors in this context feels genuinely important work.",
    experience: "Three years in the Harvard Lander Lab performing cell culture, transfection, and Western blot assays. Co-authored a paper currently under review at Nature Cancer on BRCA1 knockouts.",
    goals: "I am applying to MD-PhD programs this fall and intend to specialize in neuro-oncology, bridging bench research and clinical care." },
  { id:4, name:"Noah Williams",  school:"Yale",     year:"Junior",   field:"Economics",     gpa:"3.78", status:"Reviewed", applied:"May 20", email:"nwilliams@yale.edu",
    whyInterested: "Carbon pricing is one of the few policy levers with bipartisan economic support. I want to understand how to model its second-order sector effects more accurately than current CGE models allow.",
    experience: "Interned at the Yale Economic Growth Center last summer, building Stata models analyzing carbon tax pass-through rates in EU member states. Comfortable with R, Stata, and Python.",
    goals: "I plan to pursue a Master's in Public Policy at the Harvard Kennedy School and work in climate policy research within the federal government." },
  { id:5, name:"Sophia Martinez",school:"Columbia", year:"Senior",   field:"Psychology",    gpa:"3.88", status:"Rejected", applied:"May 18", email:"smartinez@columbia.edu",
    whyInterested: "Having experienced anxiety myself in my first year, I feel deeply connected to research that can reduce stigma and improve access to mental health resources for college students.",
    experience: "Volunteered as a peer counselor at Columbia's health center for two years and completed a senior thesis analyzing PHQ-9 score trends across demographic groups using SPSS.",
    goals: "I plan to become a licensed clinical psychologist with a focus on college-age populations and evidence-based interventions for anxiety disorders." },
  { id:6, name:"Ethan Brown",    school:"Caltech",  year:"Junior",   field:"CS",            gpa:"3.95", status:"New",      applied:"May 30", email:"ebrown@caltech.edu",
    whyInterested: "Quantum algorithms for combinatorial optimization could unlock solutions currently intractable for classical computers. Your benchmarking approach using Qiskit and PennyLane is exactly the hands-on exposure I've been seeking.",
    experience: "Completed Caltech's CS 219 Quantum Computation course with an A+. Implemented Grover's search algorithm from scratch and benchmarked it against classical search on random 3-SAT instances.",
    goals: "I intend to pursue a PhD in quantum information science and work on error correction for near-term quantum hardware." },
  { id:7, name:"Isabella Garcia",school:"UCLA",     year:"Sophomore",field:"Public Health", gpa:"3.81", status:"Interview",applied:"May 25", email:"igarcia@ucla.edu",
    whyInterested: "Growing up in East LA, I witnessed firsthand how air quality disparities affect low-income communities. Your IoT sensor network gives communities like mine real data to advocate for change.",
    experience: "Built an air quality dashboard for my high school science fair using a Raspberry Pi and SDS011 sensor. Currently taking GIS and spatial analysis at UCLA and proficient in Python's geopandas library.",
    goals: "I want to work at the intersection of environmental justice and public policy, eventually directing a community health organization in under-resourced urban areas." },
];

const initialStudentApplications = [
  { id: 101, applicantId: 1, title: "Neural Correlates of Decision Making", professor: "Dr. Sarah Chen", applied: "Jun 10, 2026", status: "New" },
  { id: 102, applicantId: 3, title: "CRISPR Gene Editing in Cancer Cells", professor: "Dr. Maria Rodriguez", applied: "Jun 08, 2026", status: "Accepted" },
  { id: 103, applicantId: 5, title: "Mental Health in College Students", professor: "Dr. Priya Sharma", applied: "Jun 02, 2026", status: "New" },
  { id: 104, applicantId: 7, title: "Urban Air Quality Monitoring", professor: "Dr. Lisa Wang", applied: "Jun 05, 2026", status: "Interview" }
];


const FIELDS  = ["All Fields","Neuroscience","Artificial Intelligence","Biomedical Engineering","Psychology","Computer Science","Public Health","Cancer Biology","Economics","Environmental Science"];
const SCHOOLS = ["All Schools","MIT","Stanford","Johns Hopkins","Yale","UCLA","Harvard","Columbia","Caltech"];

const STATUS_COLORS = {
  New:      { bg:"rgba(56,189,248,0.15)", text:C.sky,    border:"rgba(56,189,248,0.3)" },
  Reviewed: { bg:"rgba(245,158,11,0.15)", text:C.yellow, border:"rgba(245,158,11,0.3)" },
  Interview:{ bg:"rgba(129,140,248,0.15)",text:C.purple, border:"rgba(129,140,248,0.3)" },
  Accepted: { bg:"rgba(16,185,129,0.15)", text:C.green,  border:"rgba(16,185,129,0.3)" },
  Rejected: { bg:"rgba(239,68,68,0.15)",  text:C.red,    border:"rgba(239,68,68,0.3)" },
};


const STATUS_OPTIONS = ["New", "Reviewed", "Interview", "Accepted", "Rejected"];
const APPLICANTS_STORAGE_KEY = "recon_professor_applicants";
const NOTIFICATIONS_STORAGE_KEY = "recon_status_notifications";
const STUDENT_APPLICATIONS_STORAGE_KEY = "recon_student_applications";
const CONTACT_CONTEXT_STORAGE_KEY = "recon_contact_context";

const applicantOpportunityMap = {
  1: { studentApplicationId: 101, title: "Neural Correlates of Decision Making", professor: "Dr. Sarah Chen" },
  3: { studentApplicationId: 102, title: "CRISPR Gene Editing in Cancer Cells", professor: "Dr. Maria Rodriguez" },
  5: { studentApplicationId: 103, title: "Mental Health in College Students", professor: "Dr. Priya Sharma" },
  7: { studentApplicationId: 104, title: "Urban Air Quality Monitoring", professor: "Dr. Lisa Wang" },
};

function readStoredJSON(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStoredJSON(key, value) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function currentDateLabel() {
  return new Date().toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function readStudentApplications() {
  return readStoredJSON(STUDENT_APPLICATIONS_STORAGE_KEY, initialStudentApplications);
}

function writeStudentApplications(applications) {
  writeStoredJSON(STUDENT_APPLICATIONS_STORAGE_KEY, applications);
}

function addStudentApplication(opp, form) {
  if (!opp) return;
  const existing = readStudentApplications();
  const alreadyApplied = existing.some(app => app.title === opp.title);
  if (alreadyApplied) return;
  writeStudentApplications([
    {
      id: Date.now(),
      applicantId: null,
      title: opp.title,
      professor: opp.professor,
      applied: currentDateLabel(),
      status: "New",
      school: form.school,
      major: form.major,
    },
    ...existing,
  ]);
}

function updateStudentApplicationStatus(applicantId, newStatus) {
  const mapped = applicantOpportunityMap[applicantId];
  if (!mapped) return;
  const existing = readStudentApplications();
  const next = existing.map(app => (
    app.applicantId === applicantId || app.id === mapped.studentApplicationId || app.title === mapped.title
      ? { ...app, status: newStatus, lastUpdated: formatNotificationTime() }
      : app
  ));
  writeStudentApplications(next);
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function formatNotificationTime(date = new Date()) {
  return date.toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function buildStatusNotification({ applicant, status, professor = "Dr. Sarah Chen", lab = "Cognitive Neuroscience Lab" }) {
  const firstName = applicant.name.split(" ")[0];
  const copy = {
    New: {
      subject: "Your RECON application was received",
      headline: "Application received",
      message: `Your application for ${professor}'s ${lab} has been received and is now in the professor's review queue.`,
      nextStep: "No action is needed right now. You will receive another update once your application moves forward.",
    },
    Reviewed: {
      subject: "Your RECON application has been reviewed",
      headline: "Application reviewed",
      message: `Your application for ${professor}'s ${lab} has been reviewed by the professor team.`,
      nextStep: "Please continue checking your RECON dashboard for the next status update.",
    },
    Interview: {
      subject: "Interview request for your RECON application",
      headline: "Interview requested",
      message: `Your application for ${professor}'s ${lab} has moved to the interview stage.`,
      nextStep: "Please check your RECON dashboard and email for scheduling instructions from the research team.",
    },
    Accepted: {
      subject: "Congratulations, your RECON application was accepted",
      headline: "Application accepted",
      message: `Congratulations! Your application for ${professor}'s ${lab} has been accepted.`,
      nextStep: "Please check your RECON dashboard for onboarding details and next steps from the lab.",
    },
    Rejected: {
      subject: "Update on your RECON research application",
      headline: "Application update",
      message: `Thank you for applying to ${professor}'s ${lab}. At this time, your application was not selected for this opportunity.`,
      nextStep: "We encourage you to keep exploring other open research opportunities on RECON.",
    },
  };

  const selectedCopy = copy[status] || copy.Reviewed;
  const body = `Hi ${firstName},

${selectedCopy.message}

${selectedCopy.nextStep}

Best,
RECON Team`;

  return {
    subject: selectedCopy.subject,
    headline: selectedCopy.headline,
    body,
  };
}

function createNotificationRecord({ applicant, oldStatus, newStatus }) {
  const emailDraft = buildStatusNotification({ applicant, status: newStatus });
  return {
    id: `${Date.now()}-${applicant.id}`,
    applicantId: applicant.id,
    applicantName: applicant.name,
    email: applicant.email,
    oldStatus,
    newStatus,
    sentAt: formatNotificationTime(),
    channel: "Email Draft",
    deliveryState: "Prepared",
    ...emailDraft,
  };
}

function simulateEmailDelivery(record) {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve({ ok: true, providerId: `draft-${record.id}` }), 550);
  });
}

function buildMailtoLink(record) {
  const subject = encodeURIComponent(record.subject || "RECON application update");
  const body = encodeURIComponent(record.body || "");
  return `mailto:${record.email}?subject=${subject}&body=${body}`;
}

function buildGmailComposeLink(record) {
  const to = encodeURIComponent(record.email || "");
  const subject = encodeURIComponent(record.subject || "RECON application update");
  const body = encodeURIComponent(record.body || "");
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
}

// ─── GLOBAL STYLES (injected once) ────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,400&family=Public+Sans:wght@400;500;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: ${C.bg}; color: ${C.white}; font-family: 'Public Sans', Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: ${C.bg}; }
  ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 0px; }
  input, select, textarea, button { font-family: 'Public Sans', Helvetica, Arial, sans-serif; transition: all 0.1s ease; }
  option { background: ${C.bgMid}; color: ${C.white}; }

  .opp-card { 
      transition: all 0.1s ease; 
      box-shadow: 0 1px 3px rgba(0,0,0,0.05); 
  }
  .opp-card:hover { 
      transform: translateY(-1px); 
      box-shadow: 0 4px 6px rgba(0,0,0,0.08); 
      border-color: ${C.border} !important; 
  }
  
  .nav-link { transition: color .1s ease; }
  .nav-link:hover { color: ${C.blue} !important; }
  
  .btn-primary { 
      transition: all 0.1s ease; 
      box-shadow: none;
      border: 1px solid ${C.blueDark} !important;
  }
  .btn-primary:hover { 
      background: ${C.blueDark} !important;
  }
  
  .btn-ghost { transition: all 0.1s ease !important; border-radius: 0 !important; }
  .btn-ghost:hover { 
      background: rgba(0,0,0,0.05) !important; 
  }
  
  .tab-btn { transition: all 0.1s ease; }
  .tab-btn:hover { background: rgba(0,0,0,0.03); }
  
  .field-chip { 
      transition: all 0.1s ease; 
      border-radius: 4px !important;
  }
  .field-chip:hover { 
      background: ${C.bgMid} !important; 
      border-color: ${C.border} !important; 
  }
  
  .action-row { transition: background 0.1s ease !important; }
  .action-row:hover { 
      background: rgba(0,0,0,0.02) !important; 
  }
  
  input:focus, select:focus, textarea:focus {
      box-shadow: none !important;
      border-color: ${C.blue} !important;
      outline: 1px solid ${C.blue} !important;
  }

  button:focus-visible, a:focus-visible {
      outline: 2px solid ${C.sky};
      outline-offset: 2px;
  }

  @media (max-width: 900px) {
    .mobile-menu-btn { display: flex !important; }
    .nav-inner { position: relative; height: 62px !important; padding: 0 18px !important; }
    .nav-links {
      display: none !important;
      position: absolute;
      top: 62px;
      left: 14px;
      right: 14px;
      background: rgba(255,255,255,.98);
      border: 1px solid ${C.borderSub};
      border-radius: 8px;
      box-shadow: 0 18px 40px rgba(0,0,0,.12);
      padding: 10px;
      flex-direction: column;
      align-items: stretch !important;
      gap: 4px !important;
    }
    .nav-links.is-open { display: flex !important; }
    .nav-links .nav-link, .nav-links .btn-primary { width: 100%; text-align: left; margin-left: 0 !important; justify-content: flex-start; }
    .hero-grid, .university-value-grid, .detail-grid { grid-template-columns: 1fr !important; gap: 34px !important; }
    .benefits-grid, .how-grid, .footer-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
    .value-metrics { flex-direction: column !important; gap: 16px !important; }
    .form-grid { grid-template-columns: 1fr !important; gap: 14px !important; }
    .stats-grid, .student-stats { grid-template-columns: 1fr !important; }
    .student-header, .dashboard-header { align-items: flex-start !important; flex-direction: column !important; }
    .student-table-wrap, .applicant-table-wrap { overflow-x: auto !important; -webkit-overflow-scrolling: touch; }
    .student-table-wrap table { min-width: 760px; }
    .applicant-table { min-width: 980px; }
  }

  @media (max-width: 560px) {
    section, .page-pad { padding-left: 20px !important; padding-right: 20px !important; }
    .hero-grid { padding-left: 22px !important; padding-right: 22px !important; }
    .hero-grid h1 { font-size: 2.35rem !important; letter-spacing: -0.8px !important; }
    .opp-card { padding: 20px !important; }
    .contact-card, .apply-card { padding: 24px !important; }
    .modal-actions { flex-direction: column !important; }
    .modal-actions button { width: 100%; }
  }
`;

// ─── SHARED PRIMITIVES ─────────────────────────────────────────────────────────
function Badge({ status }) {
  const s = STATUS_COLORS[status] || { bg:"rgba(0,0,0,.05)", text:C.dim, border:"rgba(0,0,0,.1)" };
  return (
    <span style={{ background:s.bg, color:s.text, border:`1px solid ${s.border}`, borderRadius: 4, padding:"2px 11px", fontSize:11, fontWeight:700, whiteSpace:"nowrap", letterSpacing:".3px" }}>
      {status}
    </span>
  );
}

function Logo({ onClick }) {
  return (
    <button onClick={onClick} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:10 }}>
      <div style={{ width:34, height:34, background:C.blue, borderRadius: 4, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 16px rgba(37,99,235,.45)" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="2.5" fill="white"/>
          <circle cx="4"  cy="5"  r="1.8" fill="white" opacity=".75"/>
          <circle cx="20" cy="5"  r="1.8" fill="white" opacity=".75"/>
          <circle cx="4"  cy="19" r="1.8" fill="white" opacity=".75"/>
          <circle cx="20" cy="19" r="1.8" fill="white" opacity=".75"/>
          <line x1="12" y1="9.5" x2="4"  y2="6.8"  stroke="white" strokeWidth="1.4" opacity=".5"/>
          <line x1="12" y1="9.5" x2="20" y2="6.8"  stroke="white" strokeWidth="1.4" opacity=".5"/>
          <line x1="12" y1="14.5" x2="4"  y2="17.2" stroke="white" strokeWidth="1.4" opacity=".5"/>
          <line x1="12" y1="14.5" x2="20" y2="17.2" stroke="white" strokeWidth="1.4" opacity=".5"/>
        </svg>
      </div>
      <span style={{ fontFamily: "Helvetica, Arial, sans-serif", fontWeight:800, fontSize:19, letterSpacing:"-0.5px", color:C.white }}>RECON</span>
    </button>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
function Nav({ page, setPage, user, setShowAuthModal, handleLogout }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = [
    { label:"Home", id:"home" },
    { label:"Opportunities", id:"opportunities" },
    { label:"About", id:"about" },
    { label:"FAQ", id:"faq" },
    { label:"Contact", id:"contact" },
  ];
  if (user) {
    links.push({ label: "Dashboard", id: user.role === "professor" ? "dashboard" : "student" });
  }

  const handleNav = (id) => {
    setPage(id);
    setMobileOpen(false);
  };

  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:200,
      background: scrolled ? "rgba(255,255,255,.96)" : "rgba(255,255,255,.7)",
      borderBottom:`1px solid ${scrolled ? "rgba(56,189,248,.1)" : "transparent"}`,
      transition:"background .3s, border-color .3s",
    }}>
      <div className="nav-inner" style={{ maxWidth:1280, margin:"0 auto", padding:"0 28px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64 }}>
        <Logo onClick={() => handleNav("home")} />
        <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Open navigation menu"
          style={{ display:"none", background:"rgba(0,51,102,.08)", border:`1px solid ${C.borderSub}`, color:C.blue, borderRadius:6, width:42, height:38, cursor:"pointer", alignItems:"center", justifyContent:"center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
        <div className={`nav-links ${mobileOpen ? "is-open" : ""}`} style={{ display:"flex", gap:2, alignItems:"center" }}>
          {links.map(l => (
            <button key={l.id} className="nav-link" onClick={() => handleNav(l.id)}
              style={{ background:"none", border:"none", color: page===l.id ? C.sky : C.dim, fontWeight:500, fontSize:14, padding:"6px 14px", borderRadius: 4, cursor:"pointer", fontFamily: "Helvetica, Arial, sans-serif" }}>
              {l.label}
            </button>
          ))}
          {user ? (
            <div style={{ position:"relative", marginLeft:10 }}>
              <button onClick={() => setMenuOpen(!menuOpen)} style={{ display:"flex", alignItems:"center", gap:8, background:"none", border:"none", cursor:"pointer" }}>
                <div style={{ width:32, height:32, borderRadius:"50%", background:C.blue, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:14 }}>
                  {user.name.charAt(0)}
                </div>
              </button>
              {menuOpen && (
                <div style={{ position:"absolute", right:0, top:42, background:"#fff", border:`1px solid ${C.border}`, borderRadius:4, padding:"8px", boxShadow:"0 4px 12px rgba(0,0,0,0.1)", width:160, display:"flex", flexDirection:"column", gap:4 }}>
                  <div style={{ padding:"4px 8px", fontSize:12, color:C.dim, borderBottom:`1px solid ${C.borderSub}`, marginBottom:4 }}>{user.email}</div>
                  <button onClick={() => { handleLogout(); setMenuOpen(false); }} style={{ textAlign:"left", padding:"8px", background:"none", border:"none", cursor:"pointer", fontSize:13, fontWeight:600, color:C.red, borderRadius:4 }} className="tab-btn">Sign Out</button>
                </div>
              )}
            </div>
          ) : (
            <button className="btn-primary" onClick={() => setShowAuthModal(true)}
              style={{ background:C.blue, border:"none", color:"#fff", borderRadius: 4, padding:"7px 18px", fontSize:13, fontWeight:700, cursor:"pointer", marginLeft:10, boxShadow:"0 4px 14px rgba(37,99,235,.4)" }}>
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function DashMockup() {
  return (
    <div style={{ background:"rgba(255,255,255,.95)", border:"1px solid rgba(56,189,248,.15)", borderRadius: 4, padding:22, boxShadow:"0 20px 50px rgba(0,0,0,.06), 0 0 0 1px rgba(37,99,235,.15)", transition:"all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)",  }}>
      <div style={{ display:"flex", gap:6, marginBottom:18 }}>
        {["#ef4444","#f59e0b","#10b981"].map(c => <div key={c} style={{ width:9, height:9, borderRadius:"50%", background:c }} />)}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
        {[["24","Total Apps",C.blue],["8","New Today",C.sky],["3","Interviews",C.purple],["2","Accepted",C.green]].map(([n,l,c]) => (
          <div key={l} style={{ background:`${c}18`, border:`1px solid ${c}33`, borderRadius: 4, padding:"13px 14px" }}>
            <div style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:22, fontWeight:800, color:c }}>{n}</div>
            <div style={{ color:C.dim, fontSize:11, marginTop:2 }}>{l}</div>
          </div>
        ))}
      </div>
      {mockApplicants.slice(0,4).map(a => (
        <div key={a.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 11px", borderRadius: 4, marginBottom:6, background:"rgba(0,0,0,.03)", border:"1px solid rgba(0,0,0,.05)" }}>
          <div style={{ width:28, height:28, borderRadius:"50%", background:C.blue, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, flexShrink:0, color:"#fff" }}>
            {a.name.charAt(0)}
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ color:C.white, fontSize:12, fontWeight:600, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{a.name}</div>
            <div style={{ color:C.dim, fontSize:10 }}>{a.school} · {a.year}</div>
          </div>
          <Badge status={a.status} />
        </div>
      ))}
    </div>
  );
}

function Hero({ setPage, onPartner }) {
  return (
    <section style={{ minHeight:"100vh", position:"relative", overflow:"hidden", display:"flex", alignItems:"center", paddingTop:80 }}>
      
      {/* Radial highlight */}
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-55%)", width:900, height:600, background:"radial-gradient(ellipse 70% 60% at 50% 40%, rgba(37,99,235,.22) 0%, transparent 70%)", pointerEvents:"none", zIndex:0 }} />
      {/* Animated rings */}
      {[280,420,560,700].map((s,i) => (
        <div key={s} style={{ position:"absolute", top:"50%", left:"28%", width:s, height:s, borderRadius:"50%", border:"1px solid rgba(56,189,248,.07)", transform:"translate(-50%,-50%)", display:"none", animation:`pulse ${5+i*1.5}s ease-in-out infinite`,  pointerEvents:"none", zIndex:0 }} />
      ))}

      <div className="hero-grid" style={{ maxWidth:1280, margin:"0 auto", padding:"0 28px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center", width:"100%", position:"relative", zIndex:1 }}>
        <div style={{  }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(37,99,235,.12)", border:"1px solid rgba(56,189,248,.25)", borderRadius: 4, padding:"6px 16px", marginBottom:28 }}>
            <div style={{ width:6, height:6, borderRadius:"50%", background:C.green, boxShadow:`0 0 8px ${C.green}` }} />
            <span style={{ color:C.sky, fontSize:12, fontWeight:700, letterSpacing:".6px" }}>UNIVERSITY RESEARCH PORTAL</span>
          </div>

          <h1 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(2.1rem,4.2vw,3.6rem)", fontWeight:800, lineHeight:1.1, letterSpacing:"-1.5px", color:C.white, marginBottom:22 }}>
            Connecting Students<br />to Research,{" "}
            <span style={{ background:C.blue, backgroundSize:"200%", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", animation:"shimmer 4s linear infinite" }}>
              Efficiently.
            </span>
          </h1>

          <p style={{ color:C.dimLight, fontSize:17, lineHeight:1.75, marginBottom:36, maxWidth:480 }}>
            RECON helps students discover research opportunities and helps faculty manage structured applications in one place.
          </p>

          <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            <button className="btn-primary" onClick={() => setPage("opportunities")}
              style={{ background:C.blue, color:"#fff", border:"none", borderRadius: 4, padding:"14px 28px", fontSize:15, fontWeight:700, cursor:"pointer", boxShadow:"0 6px 28px rgba(37,99,235,.5)" }}>
              Explore Opportunities →
            </button>
            <button className="btn-ghost" onClick={onPartner}
              style={{ background:"rgba(0,0,0,.05)", color:C.dimLight, border:`1px solid ${C.borderSub}`, borderRadius: 4, padding:"14px 28px", fontSize:15, fontWeight:600, cursor:"pointer" }}>
              Partner With RECON
            </button>
          </div>

        </div>

        <div style={{ animation:"floatY 7s ease-in-out infinite", animationDelay:".5s" }}>
          <DashMockup />
        </div>
      </div>
    </section>
  );
}

// ─── PROBLEM ──────────────────────────────────────────────────────────────────
function ProblemSection() {
  const problems = [
    { icon:<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>, title:"Faculty Communication", desc:"Standardizes the submission of student research applications, replacing unstructured email inquiries with a unified dashboard." },
    { icon:<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>, title:"Scattered Research Listings", desc:"Aggregates disparate research positions from multiple department and faculty pages into a centralized directory." },
    { icon:<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>, title:"Inconsistent Application Requirements", desc:"Establishes a uniform application protocol ensuring all required academic prerequisites and documents are provided upfront." },
  ];
  return (
    <section style={{ padding:"110px 28px", background:C.bgMid, position:"relative" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:64 }}>
          <span style={{ color:C.sky, fontSize:12, fontWeight:700, letterSpacing:"1.8px", textTransform:"uppercase" }}>The Problem</span>
          <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(1.9rem,3vw,2.7rem)", fontWeight:800, color:C.white, marginTop:12, letterSpacing:"-0.5px" }}>Modernizing academic research placement.</h2>
          <p style={{ color:C.dim, fontSize:16, marginTop:14, maxWidth:540, margin:"14px auto 0" }}>The current system wastes everyone's time and creates inequitable access to one of academia's most valuable opportunities.</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))", gap:24 }}>
          {problems.map(p => (
            <div key={p.title} style={{ background:"rgba(37,99,235,.05)", border:`1px solid rgba(37,99,235,.15)`, borderRadius: 4, padding:30 }}>
              <div style={{ fontSize:38, marginBottom:18 }}>{p.icon}</div>
              <h3 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:18, fontWeight:700, color:C.white, marginBottom:10 }}>{p.title}</h3>
              <p style={{ color:C.dim, fontSize:14, lineHeight:1.75 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UniversityValueSection() {
  const values = [
    { title:"Centralized Access", desc:"Bring research openings into one searchable experience so students can find opportunities across departments without relying on scattered pages or informal networks." },
    { title:"Structured Review", desc:"Give faculty cleaner applications with consistent academic context, written responses, and status tracking instead of fragmented email threads." },
    { title:"Program Visibility", desc:"Help departments understand research engagement patterns, applicant interest, and where students need clearer pathways into labs." },
  ];
  return (
    <section style={{ padding:"90px 28px", background:C.bg }}>
      <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"0.9fr 1.1fr", gap:46, alignItems:"center" }} className="university-value-grid">
        <div>
          <span style={{ color:C.sky, fontSize:12, fontWeight:700, letterSpacing:"1.8px", textTransform:"uppercase" }}>For Universities</span>
          <h2 style={{ fontFamily:"Helvetica, Arial, sans-serif", fontSize:"clamp(1.9rem,3vw,2.6rem)", fontWeight:800, color:C.white, marginTop:12, marginBottom:16, letterSpacing:"-0.5px" }}>A clearer research pathway across campus.</h2>
          <p style={{ color:C.dimLight, fontSize:16, lineHeight:1.8 }}>RECON gives universities a cleaner way to organize research access, reduce faculty inbox burden, and make student engagement easier to see across programs.</p>
        </div>
        <div style={{ display:"grid", gap:14 }}>
          {values.map((v, i) => (
            <div key={v.title} className="value-card" style={{ background:C.bgCard, border:`1px solid ${C.borderSub}`, borderRadius:8, padding:"22px 24px", boxShadow:"0 10px 28px rgba(0,0,0,0.04)" }}>
              <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                <div style={{ width:34, height:34, borderRadius:8, background:"rgba(0,51,102,.08)", color:C.blue, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, flexShrink:0 }}>{i + 1}</div>
                <div>
                  <h3 style={{ fontFamily:"Helvetica, Arial, sans-serif", fontSize:17, color:C.white, marginBottom:6 }}>{v.title}</h3>
                  <p style={{ color:C.dim, fontSize:14, lineHeight:1.7 }}>{v.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── HOW IT WORKS ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { step:"01", who:"Professors",  action:"List Opportunities",          desc:"Professors create approved research listings with requirements, deadlines, and project descriptions.",       icon:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> },
    { step:"02", who:"Students",    action:"Browse & Apply",              desc:"Students explore opportunities filtered by field, school, or availability and submit structured applications.", icon:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
    { step:"03", who:"Professors",  action:"Review in One Dashboard",     desc:"All applicants appear in a clean dashboard with profiles, resumes, and status tracking — fully organized.",   icon:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg> },
  ];
  return (
    <section style={{ padding:"110px 28px", background:C.bg, position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:800, height:400, background:"radial-gradient(ellipse, rgba(37,99,235,.08) 0%, transparent 70%)", pointerEvents:"none" }} />
      <div style={{ maxWidth:1100, margin:"0 auto", position:"relative" }}>
        <div style={{ textAlign:"center", marginBottom:72 }}>
          <span style={{ color:C.sky, fontSize:12, fontWeight:700, letterSpacing:"1.8px", textTransform:"uppercase" }}>How It Works</span>
          <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(1.9rem,3vw,2.7rem)", fontWeight:800, color:C.white, marginTop:12 }}>Simple. Structured. Streamlined.</h2>
        </div>
        <div className="how-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:40 }}>
          {steps.map((s, i) => (
            <div key={s.step} style={{ position:"relative", textAlign:"center" }}>
              {i < 2 && <div style={{ position:"absolute", top:40, left:"calc(50% + 52px)", right:"calc(-50% + 52px)", height:1, background:C.blue }} />}
              <div style={{ width:84, height:84, borderRadius: 4, background:C.blue, color:"#fff", border:"1px solid rgba(37,99,235,.35)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:34, margin:"0 auto 22px", boxShadow:"0 8px 32px rgba(37,99,235,.15)" }}>
                {s.icon}
              </div>
              <div style={{ color:C.sky, fontSize:11, fontWeight:700, letterSpacing:"1.2px", marginBottom:7 }}>STEP {s.step} · {s.who.toUpperCase()}</div>
              <h3 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:20, fontWeight:700, color:C.white, marginBottom:12 }}>{s.action}</h3>
              <p style={{ color:C.dim, fontSize:14, lineHeight:1.75 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── BENEFITS ─────────────────────────────────────────────────────────────────
function Benefits() {
  const check = (color) => (
    <div style={{ width:20, height:20, borderRadius:"50%", background:`${color}18`, border:`1px solid ${color}44`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2 }}>
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </div>
  );
  return (
    <section style={{ padding:"110px 28px", background:C.bgMid }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div className="benefits-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64 }}>
          <div>
            <span style={{ color:C.sky, fontSize:12, fontWeight:700, letterSpacing:"1.8px", textTransform:"uppercase" }}>For Students</span>
            <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(1.5rem,2.5vw,2.1rem)", fontWeight:800, color:C.white, marginTop:12, marginBottom:28, letterSpacing:"-0.4px" }}>Everything you need to land your first research role.</h2>
            {["Browse research opportunities across major fields","Apply with a structured form — no cold emailing","Track application updates in one dashboard","Share a consistent profile with faculty reviewers","Filter by field, location, deadline, and more"].map(b => (
              <div key={b} style={{ display:"flex", gap:12, alignItems:"flex-start", marginBottom:16 }}>
                {check(C.green)}
                <span style={{ color:C.dimLight, fontSize:15, lineHeight:1.55 }}>{b}</span>
              </div>
            ))}
          </div>
          <div>
            <span style={{ color:C.blue, fontSize:12, fontWeight:700, letterSpacing:"1.8px", textTransform:"uppercase" }}>For Professors</span>
            <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(1.5rem,2.5vw,2.1rem)", fontWeight:800, color:C.white, marginTop:12, marginBottom:28, letterSpacing:"-0.4px" }}>Find motivated students without the inbox chaos.</h2>
            {["Create clear research listings for students","Receive structured applications — not random emails","Review all applicants in one organized dashboard","Filter by GPA, skills, year, and research interests","Move candidates through a simple review pipeline"].map(b => (
              <div key={b} style={{ display:"flex", gap:12, alignItems:"flex-start", marginBottom:16 }}>
                {check(C.sky)}
                <span style={{ color:C.dimLight, fontSize:15, lineHeight:1.55 }}>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FEATURED FIELDS ──────────────────────────────────────────────────────────
function FeaturedFields() {
  const fields = [
    { name:"Neuroscience", icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/></svg> }, { name:"Artificial Intelligence", icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg> },
    { name:"Biomedical Engineering", icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> }, { name:"Psychology", icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> },
    { name:"Computer Science", icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg> }, { name:"Public Health", icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg> },
    { name:"Cancer Biology", icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><line x1="5.52" y1="16" x2="18.48" y2="16"/></svg> }, { name:"Economics", icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg> },
    { name:"Environmental Science", icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg> },
  ];
  return (
    <section style={{ padding:"80px 28px", background:C.bg }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:26, fontWeight:800, color:C.white, textAlign:"center", marginBottom:40, letterSpacing:"-0.4px" }}>Explore by Research Field</h2>
        <div style={{ display:"flex", flexWrap:"wrap", gap:12, justifyContent:"center" }}>
          {fields.map(f => (
            <div key={f.name} className="field-chip" style={{ display:"flex", alignItems:"center", gap:8, background:"rgba(0,0,0,.04)", border:`1px solid ${C.borderSub}`, borderRadius:40, padding:"10px 20px", cursor:"pointer", color:C.dimLight, fontSize:14, fontWeight:500, transition:"all .2s" }}>
              <span>{f.icon}</span>{f.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── OPPORTUNITY CARD ─────────────────────────────────────────────────────────
const FIELD_COLORS = {
  "Neuroscience":C.purple, "Artificial Intelligence":C.sky, "Cancer Biology":C.red,
  "Economics":"#f59e0b", "Psychology":C.green, "Computer Science":C.blue,
  "Public Health":C.green, "Biomedical Engineering":C.sky, "Environmental Science":C.green,
};

function OpportunityCard({ opp, onClick }) {
  const fc = FIELD_COLORS[opp.field] || C.sky;
  return (
    <div className="opp-card" onClick={onClick}
      style={{ background:C.bgCard, border:`1px solid ${C.border}`, borderRadius: 4, padding:24, cursor:"pointer", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:C.border }} />
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
        <span style={{ background:`${fc}18`, color:fc, border:`1px solid ${fc}30`, borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:700 }}>{opp.field}</span>
        <span style={{ fontSize:11, fontWeight:600, color: opp.remote ? C.green : C.sky }}>{opp.location}</span>
      </div>
      <h3 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:16, fontWeight:700, color:C.white, marginBottom:6, lineHeight:1.35 }}>{opp.title}</h3>
      <div style={{ color:C.sky, fontSize:13, fontWeight:600, marginBottom:4 }}>{opp.professor}</div>
      <div style={{ color:C.dim, fontSize:12, marginBottom:14 }}>{opp.lab} · {opp.school}</div>
      <p style={{ color:C.dim, fontSize:13, lineHeight:1.65, marginBottom:16, display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>{opp.description}</p>
      <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:16 }}>
        {opp.skills.map(s => <span key={s} style={{ background:"rgba(0,0,0,.05)", color:C.dim, borderRadius:5, padding:"2px 8px", fontSize:11 }}>{s}</span>)}
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ color:C.dim, fontSize:12 }}> {opp.deadline}</span>
        <span style={{ color:C.dim, fontSize:12 }}> {opp.spots} spot{opp.spots!==1?"s":""}</span>
      </div>
    </div>
  );
}

// ─── OPPORTUNITIES PAGE ───────────────────────────────────────────────────────
function OpportunitiesPage({ setPage, setSelectedOpp }) {
  const [search, setSearch] = useState("");
  const [field,  setField]  = useState("All Fields");
  const [school, setSchool] = useState("All Schools");
  const [loc,    setLoc]    = useState("All");

  const filtered = mockOpportunities.filter(o =>
    (field  === "All Fields"  || o.field  === field) &&
    (school === "All Schools" || o.school === school) &&
    (loc    === "All"         || o.location === loc || (loc==="Remote" && o.remote)) &&
    (search === "" || [o.title,o.professor,o.field].some(x => x.toLowerCase().includes(search.toLowerCase())))
  );

  const inputSty = { background:"rgba(0,0,0,.04)", border:`1px solid ${C.border}`, borderRadius: 4, padding:"11px 16px", color:C.white, fontSize:14, outline:"none" };

  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingTop:80 }}>
      <div style={{ background:C.bgMid, padding:"60px 28px 40px", borderBottom:`1px solid ${C.borderSub}` }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <span style={{ color:C.sky, fontSize:12, fontWeight:700, letterSpacing:"1.8px", textTransform:"uppercase" }}>Research Opportunities</span>
          <h1 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(2rem,3vw,2.9rem)", fontWeight:800, color:C.white, marginTop:8, marginBottom:32, letterSpacing:"-0.5px" }}>Find Your Research Match</h1>
          <div style={{ display:"flex", flexWrap:"wrap", gap:12 }}>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by title, professor, or field…" style={{ ...inputSty, flex:"1 1 260px" }} />
            {[
              [FIELDS,  field,  setField],
              [SCHOOLS, school, setSchool],
              [["All","In-Person","Remote","Hybrid"], loc, setLoc],
            ].map(([opts,val,set], i) => (
              <select key={i} value={val} onChange={e=>set(e.target.value)} style={{ ...inputSty, cursor:"pointer" }}>
                {opts.map(o => <option key={o}>{o}</option>)}
              </select>
            ))}
          </div>
        </div>
      </div>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"40px 28px" }}>
        <div style={{ color:C.dim, fontSize:14, marginBottom:22 }}>{filtered.length} opportunit{filtered.length!==1?"ies":"y"} found</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(330px, 1fr))", gap:20 }}>
          {filtered.map(opp => (
            <OpportunityCard key={opp.id} opp={opp} onClick={() => { setSelectedOpp(opp); setPage("opportunity"); }} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign:"center", padding:"80px 0", color:C.dim }}>
            <div style={{ fontSize:52, marginBottom:18 }}></div>
            <div style={{ fontSize:20, fontWeight:700, color:C.white, fontFamily: "Helvetica, Arial, sans-serif" }}>No opportunities found</div>
            <div style={{ fontSize:14, marginTop:10 }}>Try adjusting your filters</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── OPPORTUNITY DETAIL ────────────────────────────────────────────────────────
function Section({ title, children }) {
  return (
    <div style={{ marginBottom:36 }}>
      <h3 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:17, fontWeight:700, color:C.white, marginBottom:16, paddingBottom:12, borderBottom:`1px solid ${C.borderSub}` }}>{title}</h3>
      {children}
    </div>
  );
}

function OpportunityDetailPage({ opp, setPage }) {
  const [saved, setSaved] = useState(false);
  if (!opp) return null;
  const fc = FIELD_COLORS[opp.field] || C.sky;
  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingTop:80 }}>
      <div style={{ background:C.bgMid, borderBottom:`1px solid ${C.borderSub}`, padding:"48px 28px" }}>
        <div style={{ maxWidth:960, margin:"0 auto" }}>
          <button onClick={() => setPage("opportunities")} style={{ background:"none", border:"none", color:C.sky, cursor:"pointer", fontSize:14, marginBottom:22, display:"flex", alignItems:"center", gap:6, fontFamily: "Helvetica, Arial, sans-serif" }}>
            ← Back to Opportunities
          </button>
          <div style={{ display:"flex", gap:10, marginBottom:16, flexWrap:"wrap" }}>
            <span style={{ background:`${fc}18`, color:fc, border:`1px solid ${fc}30`, borderRadius:6, padding:"4px 12px", fontSize:12, fontWeight:700 }}>{opp.field}</span>
            <span style={{ color: opp.remote ? C.green : C.sky, fontSize:12, fontWeight:600 }}> {opp.location}</span>
          </div>
          <h1 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(1.8rem,3vw,2.6rem)", fontWeight:800, color:C.white, marginBottom:12, letterSpacing:"-0.5px" }}>{opp.title}</h1>
          <div style={{ color:C.sky, fontWeight:600, fontSize:16, marginBottom:4 }}>{opp.professor}</div>
          <div style={{ color:C.dim, fontSize:14 }}>{opp.lab} · {opp.school}</div>
        </div>
      </div>

      <div className="detail-grid" style={{ maxWidth:960, margin:"0 auto", padding:"40px 28px", display:"grid", gridTemplateColumns:"1fr 320px", gap:32 }}>
        <div>
          <Section title="About This Research">
            <p style={{ color:C.dimLight, lineHeight:1.8 }}>{opp.description}</p>
          </Section>
          <Section title="Required Skills">
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {opp.skills.map(s => <span key={s} style={{ background:"rgba(37,99,235,.12)", border:"1px solid rgba(37,99,235,.3)", color:C.sky, borderRadius:7, padding:"6px 14px", fontSize:13, fontWeight:600 }}>{s}</span>)}
            </div>
          </Section>
          <Section title="What You'll Do">
            <ul style={{ color:C.dimLight, lineHeight:2.1, paddingLeft:20 }}>
              {["Assist in designing and running experiments","Analyze and interpret research data","Attend weekly lab meetings and present findings","Collaborate with graduate students and postdocs","Contribute to research publications and reports"].map(t=><li key={t}>{t}</li>)}
            </ul>
          </Section>
        </div>

        <div>
          <div style={{ background:C.bgCard, border:`1px solid ${C.border}`, borderRadius: 4, padding:24, position:"sticky", top:90 }}>
            <div style={{ borderBottom:`1px solid ${C.borderSub}`, paddingBottom:20, marginBottom:20 }}>
              {[[<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,"Deadline",opp.deadline],[<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,"Open Spots",`${opp.spots} available`],[<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,"Location",opp.location],[<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>,"University",opp.school]].map(([icon,label,val])=>(
                <div key={label} style={{ display:"flex", gap:12, marginBottom:14 }}>
                  <span style={{ fontSize:18 }}>{icon}</span>
                  <div>
                    <div style={{ color:C.dim, fontSize:11 }}>{label}</div>
                    <div style={{ color:C.white, fontSize:14, fontWeight:500 }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn-primary" onClick={() => setPage("apply")}
              style={{ width:"100%", background:C.blue, color:"#fff", border:"none", borderRadius: 4, padding:"14px", fontSize:15, fontWeight:700, cursor:"pointer", marginBottom:10, boxShadow:"0 4px 20px rgba(37,99,235,.4)" }}>
              Apply Now →
            </button>
            <button onClick={() => setSaved(!saved)} style={{ width:"100%", background:saved ? "rgba(46,125,50,.08)" : "rgba(0,0,0,.04)", color:saved ? C.green : C.dim, border:`1px solid ${saved ? "rgba(46,125,50,.25)" : C.borderSub}`, borderRadius: 4, padding:"12px", fontSize:14, cursor:"pointer", fontWeight:700 }}>
              {saved ? "Saved to Dashboard" : "Save Opportunity"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── APPLICATION FORM ─────────────────────────────────────────────────────────
function ApplicationForm({ setPage, opp }) {
  const [form, setForm] = useState({ name:"", email:"", school:"", year:"", major:"", gpa:"", interests:"", experience:"", skills:"", why:"", contribute:"" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const update = (k,v) => {
    setForm(f=>({...f,[k]:v}));
    setErrors(e => ({ ...e, [k]: "" }));
  };
  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your full name.";
    if (!form.email.trim()) next.email = "Enter your university email.";
    else if (!validateEmail(form.email)) next.email = "Enter a valid email address.";
    if (!form.school.trim()) next.school = "Enter your university or college.";
    if (!form.year) next.year = "Select your year.";
    if (!form.major.trim()) next.major = "Enter your major or program.";
    if (!form.why.trim()) next.why = "Share why this opportunity interests you.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const submit = () => {
    if (!validate()) return;
    addStudentApplication(opp, form);
    setSubmitted(true);
  };
  const inp = { width:"100%", background:"rgba(0,0,0,.04)", border:`1px solid ${C.border}`, borderRadius: 4, padding:"12px 14px", color:C.white, fontSize:14, outline:"none" };
  const lbl = { color:C.dim, fontSize:13, fontWeight:500, display:"block", marginBottom:6 };
  const err = (key) => errors[key] ? <div style={{ color:C.red, fontSize:12, marginTop:6, fontWeight:600 }}>{errors[key]}</div> : null;

  if (submitted) return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingTop:80, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ textAlign:"center", padding:40, animation:"fadeUp .6s ease both" }}>
        <div style={{ width:68, height:68, borderRadius:"50%", margin:"0 auto 22px", background:"rgba(46,125,50,.12)", color:C.green, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:30, fontWeight:800, color:C.white, marginBottom:14 }}>Application submitted</h2>
        <p style={{ color:C.dim, marginBottom:30 }}>You can track this opportunity from your dashboard.</p>
        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
          <button className="btn-primary" onClick={() => setPage("student")}
            style={{ background:C.blue, color:"#fff", border:"none", borderRadius: 4, padding:"13px 24px", fontSize:15, fontWeight:700, cursor:"pointer", boxShadow:"0 4px 20px rgba(37,99,235,.4)" }}>
            Go to Dashboard →
          </button>
          <button onClick={() => setPage("opportunities")}
            style={{ background:"#fff", color:C.dimLight, border:`1px solid ${C.border}`, borderRadius:4, padding:"13px 22px", fontSize:15, fontWeight:700, cursor:"pointer" }}>
            Browse More Opportunities
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingTop:80 }}>
      <div style={{ maxWidth:740, margin:"0 auto", padding:"60px 28px" }}>
        <span style={{ color:C.sky, fontSize:12, fontWeight:700, letterSpacing:"1.8px", textTransform:"uppercase" }}>Apply</span>
        <h1 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(1.8rem,3vw,2.6rem)", fontWeight:800, color:C.white, marginTop:8, marginBottom:8, letterSpacing:"-0.5px" }}>Research Application</h1>
        <p style={{ color:C.dim, fontSize:15, marginBottom:40 }}>Complete all fields. Applications are reviewed in the order received.</p>

        <div className="apply-card" style={{ background:C.bgCard, border:`1px solid ${C.border}`, borderRadius: 4, padding:38 }}>
          <div className="form-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
            {[["Full Name","name","text","Emma Johnson"],["Email Address","email","email","you@university.edu"]].map(([label,key,type,ph])=>(
              <div key={key}><label style={lbl}>{label}</label><input type={type} placeholder={ph} value={form[key]} onChange={e=>update(key,e.target.value)} style={{ ...inp, borderColor: errors[key] ? C.red : C.border }}/>{err(key)}</div>
            ))}
          </div>
          <div className="form-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
            <div><label style={lbl}>University / College</label><input placeholder="MIT" value={form.school} onChange={e=>update("school",e.target.value)} style={{ ...inp, borderColor: errors.school ? C.red : C.border }}/>{err("school")}</div>
            <div>
              <label style={lbl}>Year / Grade</label>
              <select value={form.year} onChange={e=>update("year",e.target.value)} style={{ ...inp, cursor:"pointer", borderColor: errors.year ? C.red : C.border }}>
                <option value="">Select year</option>
                {["Freshman","Sophomore","Junior","Senior","Graduate"].map(y=><option key={y}>{y}</option>)}
              </select>
              {err("year")}
            </div>
          </div>
          <div className="form-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
            <div><label style={lbl}>Major / Program</label><input placeholder="e.g. Computer Science" value={form.major} onChange={e=>update("major",e.target.value)} style={{ ...inp, borderColor: errors.major ? C.red : C.border }}/>{err("major")}</div>
            <div><label style={lbl}>GPA</label><input type="number" step="0.01" placeholder="e.g. 3.85" value={form.gpa} onChange={e=>update("gpa",e.target.value)} style={inp}/></div>
          </div>
          {[["Research Interests","interests","Neuroscience, data analysis, cognitive science…"],["Prior Research Experience","experience","Describe any previous lab work, projects, or coursework…"],["Technical Skills","skills","Python, MATLAB, R, statistics, wet lab techniques…"]].map(([label,key,ph])=>(
            <div key={key} style={{ marginBottom:20 }}><label style={lbl}>{label}</label><textarea placeholder={ph} value={form[key]} onChange={e=>update(key,e.target.value)} rows={3} style={{ ...inp, resize:"vertical" }}/></div>
          ))}
          <div style={{ marginBottom:20 }}>
            <label style={lbl}>Why are you interested in this lab? <span style={{ color:C.sky }}>(Required)</span></label>
            <textarea placeholder="Explain your motivation and what draws you to this specific research project…" value={form.why} onChange={e=>update("why",e.target.value)} rows={4} style={{ ...inp, resize:"vertical", borderColor: errors.why ? C.red : C.border }}/>
            {err("why")}
          </div>
          <div style={{ marginBottom:28 }}>
            <label style={lbl}>What can you contribute to this lab?</label>
            <textarea placeholder="Describe specific skills, perspectives, or efforts you'd bring…" value={form.contribute} onChange={e=>update("contribute",e.target.value)} rows={4} style={{ ...inp, resize:"vertical" }}/>
          </div>
          <div style={{ marginBottom:28, padding:22, border:"2px dashed rgba(56,189,248,.2)", borderRadius: 4, textAlign:"center", cursor:"pointer" }}>
            <div style={{ fontSize:30, marginBottom:8 }}></div>
            <div style={{ color:C.white, fontWeight:600, fontSize:14 }}>Upload Resume (PDF)</div>
            <div style={{ color:C.dim, fontSize:12, marginTop:4 }}>Drag and drop or click to browse</div>
          </div>
          <button className="btn-primary" onClick={submit}
            style={{ width:"100%", background:C.blue, color:"#fff", border:"none", borderRadius: 4, padding:"15px", fontSize:16, fontWeight:700, cursor:"pointer", boxShadow:"0 4px 20px rgba(37,99,235,.4)", fontFamily: "Helvetica, Arial, sans-serif" }}>
            Submit Application →
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── PROFESSOR DASHBOARD ──────────────────────────────────────────────────────
function StatusNotificationModal({ pendingNotification, onCancel, onConfirm, isSending }) {
  if (!pendingNotification) return null;

  const { applicant, oldStatus, newStatus } = pendingNotification;
  const preview = buildStatusNotification({ applicant, status: newStatus });
  const newColor = STATUS_COLORS[newStatus] || STATUS_COLORS.New;

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.46)", zIndex:1400, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ width:"min(720px, 100%)", background:C.bgCard, border:`1px solid ${C.border}`, borderRadius:8, boxShadow:"0 24px 70px rgba(0,0,0,0.22)", overflow:"hidden" }}>
        <div style={{ padding:"24px 28px", borderBottom:`1px solid ${C.borderSub}`, display:"flex", justifyContent:"space-between", gap:18, alignItems:"flex-start" }}>
          <div>
            <div style={{ color:C.sky, fontSize:11, fontWeight:800, letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:8 }}>Status Notification</div>
            <h2 style={{ fontFamily:"Helvetica, Arial, sans-serif", fontSize:24, lineHeight:1.2, color:C.white, marginBottom:8 }}>Update application status and prepare notification?</h2>
            <p style={{ color:C.dim, fontSize:14, lineHeight:1.6 }}>RECON will update the dashboard status and prepare a student-facing email draft.</p>
          </div>
          <button onClick={onCancel} disabled={isSending} style={{ background:"none", border:"none", fontSize:22, color:C.dim, cursor:isSending ? "not-allowed" : "pointer" }}>✕</button>
        </div>

        <div style={{ padding:"24px 28px", display:"grid", gridTemplateColumns:"1fr 1.35fr", gap:22 }}>
          <div>
            <div style={{ border:`1px solid ${C.borderSub}`, background:"rgba(0,0,0,0.02)", borderRadius:6, padding:18, marginBottom:16 }}>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                <div style={{ width:42, height:42, borderRadius:"50%", background:C.blue, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800 }}>{applicant.name.charAt(0)}</div>
                <div>
                  <div style={{ fontWeight:800, color:C.white }}>{applicant.name}</div>
                  <div style={{ color:C.dim, fontSize:12 }}>{applicant.email}</div>
                </div>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:12, borderTop:`1px solid ${C.borderSub}` }}>
                <div>
                  <div style={{ color:C.dim, fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"1px", marginBottom:6 }}>Current</div>
                  <Badge status={oldStatus} />
                </div>
                <div style={{ color:C.dim, fontSize:20 }}>→</div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ color:C.dim, fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"1px", marginBottom:6 }}>New</div>
                  <Badge status={newStatus} />
                </div>
              </div>
            </div>

            <div style={{ background:`${newColor.bg}`, border:`1px solid ${newColor.border}`, borderRadius:6, padding:14 }}>
              <div style={{ color:newColor.text, fontSize:12, fontWeight:800, marginBottom:6 }}>{preview.headline}</div>
              <div style={{ color:C.dimLight, fontSize:12, lineHeight:1.55 }}>This notification will be saved in the professor log and reflected in the student dashboard.</div>
            </div>
          </div>

          <div style={{ border:`1px solid ${C.border}`, borderRadius:6, background:"#fff", overflow:"hidden" }}>
            <div style={{ padding:"12px 16px", background:"rgba(0,51,102,0.06)", borderBottom:`1px solid ${C.borderSub}` }}>
              <div style={{ fontSize:11, color:C.dim, fontWeight:700, textTransform:"uppercase", letterSpacing:"1px", marginBottom:5 }}>Email Preview</div>
              <div style={{ color:C.white, fontWeight:800, fontSize:14 }}>{preview.subject}</div>
            </div>
            <div style={{ padding:16 }}>
              <div style={{ color:C.dim, fontSize:12, marginBottom:12 }}>To: <b>{applicant.email}</b></div>
              <pre style={{ whiteSpace:"pre-wrap", wordBreak:"break-word", color:C.dimLight, fontSize:13, lineHeight:1.65, fontFamily:"Public Sans, Helvetica, Arial, sans-serif", background:"rgba(0,0,0,0.025)", border:`1px solid ${C.borderSub}`, borderRadius:4, padding:14 }}>{preview.body}</pre>
            </div>
          </div>
        </div>

        <div style={{ padding:"18px 28px", borderTop:`1px solid ${C.borderSub}`, display:"flex", justifyContent:"space-between", alignItems:"center", gap:12, background:"rgba(0,0,0,0.015)" }}>
          <div style={{ color:C.dim, fontSize:12, lineHeight:1.45 }}>The status update is saved immediately. Use the generated draft to contact the student through your preferred email workflow.</div>
          <div className="modal-actions" style={{ display:"flex", gap:10, flexShrink:0 }}>
            <button onClick={onCancel} disabled={isSending} style={{ background:"#fff", border:`1px solid ${C.border}`, color:C.dimLight, borderRadius:4, padding:"10px 14px", cursor:isSending ? "not-allowed" : "pointer", fontWeight:700 }}>Cancel</button>
            <button onClick={onConfirm} disabled={isSending} className="btn-primary" style={{ background:C.blue, color:"#fff", border:"none", borderRadius:4, padding:"10px 16px", cursor:isSending ? "not-allowed" : "pointer", fontWeight:800, minWidth:230 }}>
              {isSending ? "Preparing draft..." : "Update Status & Generate Email Draft"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PostOpportunityModal({ onClose }) {
  const [form, setForm] = useState({ title:"", field:"Neuroscience", modality:"In-Person", deadline:"Fall 2026", description:"" });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  const inp = { width:"100%", background:"rgba(0,0,0,.04)", border:`1px solid ${C.border}`, borderRadius:4, padding:"11px 12px", color:C.white, fontSize:13, outline:"none" };
  const update = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    setErrors(prev => ({ ...prev, [key]: "" }));
  };
  const save = () => {
    const next = {};
    if (!form.title.trim()) next.title = "Add a listing title.";
    if (!form.description.trim()) next.description = "Add a short project description.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaved(true);
  };
  const err = (key) => errors[key] ? <div style={{ color:C.red, fontSize:12, marginTop:6, fontWeight:600 }}>{errors[key]}</div> : null;

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.46)", zIndex:1400, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ width:"min(640px, 100%)", background:C.bgCard, border:`1px solid ${C.border}`, borderRadius:8, boxShadow:"0 24px 70px rgba(0,0,0,0.22)", overflow:"hidden" }}>
        <div style={{ padding:"22px 26px", borderBottom:`1px solid ${C.borderSub}`, display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:18 }}>
          <div>
            <div style={{ color:C.sky, fontSize:11, fontWeight:800, letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:8 }}>New Opportunity</div>
            <h2 style={{ fontFamily:"Helvetica, Arial, sans-serif", fontSize:24, color:C.white, marginBottom:6 }}>Create a research listing</h2>
            <p style={{ color:C.dim, fontSize:14, lineHeight:1.55 }}>Draft a clear student-facing opportunity with requirements, modality, and review timing.</p>
          </div>
          <button onClick={onClose} style={{ background:"none", border:"none", fontSize:22, color:C.dim, cursor:"pointer" }}>x</button>
        </div>
        {saved ? (
          <div style={{ padding:32, textAlign:"center" }}>
            <div style={{ width:58, height:58, borderRadius:"50%", background:"rgba(46,125,50,.12)", color:C.green, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h3 style={{ color:C.white, fontFamily:"Helvetica, Arial, sans-serif", fontSize:22, marginBottom:8 }}>Listing draft saved</h3>
            <p style={{ color:C.dim, fontSize:14, lineHeight:1.7, maxWidth:430, margin:"0 auto 22px" }}>Your opportunity is ready for review and can be published when your department workflow is complete.</p>
            <button className="btn-primary" onClick={onClose} style={{ background:C.blue, color:"#fff", border:"none", borderRadius:4, padding:"11px 18px", fontWeight:800, cursor:"pointer" }}>Done</button>
          </div>
        ) : (
          <div style={{ padding:"24px 26px" }}>
            <div style={{ marginBottom:16 }}>
              <label style={{ color:C.dim, fontSize:13, display:"block", marginBottom:6 }}>Opportunity Title</label>
              <input value={form.title} onChange={e=>update("title", e.target.value)} placeholder="e.g. Computational Neuroscience Research Assistant" style={{ ...inp, borderColor: errors.title ? C.red : C.border }} />
              {err("title")}
            </div>
            <div className="form-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:16 }}>
              <div>
                <label style={{ color:C.dim, fontSize:13, display:"block", marginBottom:6 }}>Field</label>
                <select value={form.field} onChange={e=>update("field", e.target.value)} style={{ ...inp, cursor:"pointer" }}>{FIELDS.filter(f=>f!=="All Fields").map(f=><option key={f}>{f}</option>)}</select>
              </div>
              <div>
                <label style={{ color:C.dim, fontSize:13, display:"block", marginBottom:6 }}>Modality</label>
                <select value={form.modality} onChange={e=>update("modality", e.target.value)} style={{ ...inp, cursor:"pointer" }}>{["In-Person","Hybrid","Remote"].map(m=><option key={m}>{m}</option>)}</select>
              </div>
            </div>
            <div style={{ marginBottom:16 }}>
              <label style={{ color:C.dim, fontSize:13, display:"block", marginBottom:6 }}>Review Timing</label>
              <input value={form.deadline} onChange={e=>update("deadline", e.target.value)} placeholder="Fall 2026 or rolling review" style={inp} />
            </div>
            <div style={{ marginBottom:22 }}>
              <label style={{ color:C.dim, fontSize:13, display:"block", marginBottom:6 }}>Project Description</label>
              <textarea value={form.description} onChange={e=>update("description", e.target.value)} rows={4} placeholder="Describe the research question, student role, and expected skills." style={{ ...inp, resize:"vertical", borderColor: errors.description ? C.red : C.border }} />
              {err("description")}
            </div>
            <div className="modal-actions" style={{ display:"flex", justifyContent:"flex-end", gap:10 }}>
              <button onClick={onClose} style={{ background:"#fff", border:`1px solid ${C.border}`, color:C.dimLight, borderRadius:4, padding:"10px 14px", cursor:"pointer", fontWeight:700 }}>Cancel</button>
              <button className="btn-primary" onClick={save} style={{ background:C.blue, color:"#fff", border:"none", borderRadius:4, padding:"10px 16px", cursor:"pointer", fontWeight:800 }}>Save Listing Draft</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ResumePreviewModal({ applicant, onClose }) {
  if (!applicant) return null;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.46)", zIndex:1400, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ width:"min(560px, 100%)", background:C.bgCard, border:`1px solid ${C.border}`, borderRadius:8, boxShadow:"0 24px 70px rgba(0,0,0,0.22)", overflow:"hidden" }}>
        <div style={{ padding:"22px 26px", borderBottom:`1px solid ${C.borderSub}`, display:"flex", justifyContent:"space-between", gap:18 }}>
          <div>
            <div style={{ color:C.sky, fontSize:11, fontWeight:800, letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:8 }}>Resume Preview</div>
            <h2 style={{ fontFamily:"Helvetica, Arial, sans-serif", fontSize:23, color:C.white }}>{applicant.name}</h2>
            <p style={{ color:C.dim, fontSize:13, marginTop:4 }}>{applicant.school} · {applicant.year} · {applicant.email}</p>
          </div>
          <button onClick={onClose} style={{ background:"none", border:"none", fontSize:22, color:C.dim, cursor:"pointer" }}>x</button>
        </div>
        <div style={{ padding:26 }}>
          <div style={{ border:`1px solid ${C.borderSub}`, background:"rgba(0,0,0,.025)", borderRadius:8, padding:20, marginBottom:18 }}>
            <h3 style={{ color:C.white, fontFamily:"Helvetica, Arial, sans-serif", fontSize:16, marginBottom:10 }}>Academic Snapshot</h3>
            <p style={{ color:C.dimLight, lineHeight:1.7, fontSize:14 }}>GPA {applicant.gpa}. Research interest in {applicant.field}. Recent experience and written responses are available in the applicant profile panel.</p>
          </div>
          <div style={{ color:C.dim, fontSize:13, lineHeight:1.7 }}>A full PDF viewer can be connected when institution document storage is available. This preview keeps the review workflow moving from the applicant dashboard.</div>
        </div>
        <div style={{ padding:"16px 26px", borderTop:`1px solid ${C.borderSub}`, display:"flex", justifyContent:"flex-end" }}>
          <button className="btn-primary" onClick={onClose} style={{ background:C.blue, color:"#fff", border:"none", borderRadius:4, padding:"10px 16px", cursor:"pointer", fontWeight:800 }}>Close Preview</button>
        </div>
      </div>
    </div>
  );
}

function ProfessorDashboard() {
  const [applicants, setApplicants] = useState(() => readStoredJSON(APPLICANTS_STORAGE_KEY, mockApplicants));
  const [notificationLog, setNotificationLog] = useState(() => readStoredJSON(NOTIFICATIONS_STORAGE_KEY, []));
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [pendingNotification, setPendingNotification] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState(null);
  const [showPostModal, setShowPostModal] = useState(false);
  const [resumePreview, setResumePreview] = useState(null);

  useEffect(() => {
    writeStoredJSON(APPLICANTS_STORAGE_KEY, applicants);
  }, [applicants]);

  useEffect(() => {
    writeStoredJSON(NOTIFICATIONS_STORAGE_KEY, notificationLog);
  }, [notificationLog]);

  const filtered = applicants.filter(a =>
    (statusFilter === "All" || a.status === statusFilter) &&
    (search === "" || [a.name, a.school, a.email, a.field].some(x => x.toLowerCase().includes(search.toLowerCase())))
  );

  const requestStatusChange = (applicant, newStatus) => {
    if (!applicant || applicant.status === newStatus) return;
    setPendingNotification({ applicant, oldStatus: applicant.status, newStatus });
  };

  const confirmStatusChange = async () => {
    if (!pendingNotification) return;

    const record = createNotificationRecord({
      applicant: pendingNotification.applicant,
      oldStatus: pendingNotification.oldStatus,
      newStatus: pendingNotification.newStatus,
    });

    setIsSending(true);
    try {
      await simulateEmailDelivery(record);
      setApplicants(prev => prev.map(a => (
        a.id === pendingNotification.applicant.id
          ? { ...a, status: pendingNotification.newStatus, lastNotifiedAt: record.sentAt }
          : a
      )));
      updateStudentApplicationStatus(pendingNotification.applicant.id, pendingNotification.newStatus);
      setSelected(prev => (
        prev?.id === pendingNotification.applicant.id
          ? { ...prev, status: pendingNotification.newStatus, lastNotifiedAt: record.sentAt }
          : prev
      ));
      setNotificationLog(prev => [record, ...prev].slice(0, 12));
      setToast({
        email: record.email,
        message: `${record.newStatus} notification prepared`,
        record,
      });
      window.setTimeout(() => setToast(null), 5500);
      setPendingNotification(null);
    } finally {
      setIsSending(false);
    }
  };

  const resendNotification = (applicant) => {
    const record = createNotificationRecord({
      applicant,
      oldStatus: applicant.status,
      newStatus: applicant.status,
    });
    setNotificationLog(prev => [record, ...prev].slice(0, 12));
    setToast({ email: record.email, message: `${record.newStatus} notification prepared`, record });
    window.setTimeout(() => setToast(null), 5500);
  };

  const resetDemoData = () => {
    setApplicants(mockApplicants);
    setNotificationLog([]);
    setSelected(null);
    setPendingNotification(null);
    window.localStorage.removeItem(APPLICANTS_STORAGE_KEY);
    window.localStorage.removeItem(NOTIFICATIONS_STORAGE_KEY);
    writeStudentApplications(initialStudentApplications);
    setToast({ email: "workspace", message: "Applicant statuses and notification log restored" });
    window.setTimeout(() => setToast(null), 3500);
  };

  const exportApplicantsCSV = () => {
    const headers = ["Name", "Email", "School", "Year", "Field", "GPA", "Applied", "Status", "Last Notified"];
    const rows = applicants.map(a => [
      a.name,
      a.email,
      a.school,
      a.year,
      a.field,
      a.gpa,
      a.applied,
      a.status,
      a.lastNotifiedAt || "",
    ]);
    const csv = [headers, ...rows]
      .map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "recon-applicants.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const stats = [
    { label:"Total Applicants", value:applicants.length, color:C.blue },
    { label:"New Applications", value:applicants.filter(a => a.status === "New").length, color:C.sky },
    { label:"Interviews", value:applicants.filter(a => a.status === "Interview").length, color:C.purple },
    { label:"Accepted", value:applicants.filter(a => a.status === "Accepted").length, color:C.green },
  ];

  const inp = { background:"rgba(0,0,0,.04)", border:`1px solid ${C.border}`, borderRadius:4, padding:"10px 14px", color:C.white, fontSize:14, outline:"none" };

  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingTop:80 }}>
      <div style={{ background:C.bgMid, borderBottom:`1px solid ${C.borderSub}`, padding:"34px 28px" }}>
        <div style={{ maxWidth:1350, margin:"0 auto" }}>
          <div className="dashboard-header" style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
            <div>
              <span style={{ color:C.sky, fontSize:11, fontWeight:700, letterSpacing:"1.8px", textTransform:"uppercase" }}>Professor Portal</span>
              <h1 style={{ fontFamily:"Helvetica, Arial, sans-serif", fontSize:26, fontWeight:800, color:C.white, marginTop:4 }}>Dr. Sarah Chen — Applicant Dashboard</h1>
              <div style={{ color:C.dim, fontSize:14, marginTop:2 }}>Cognitive Neuroscience Lab · MIT</div>
            </div>
            <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
              <button onClick={resetDemoData} style={{ ...inp, cursor:"pointer", color:C.dimLight }}>Reset View</button>
              <button onClick={exportApplicantsCSV} style={{ ...inp, cursor:"pointer", color:C.sky }}>Export CSV</button>
              <button onClick={() => setShowPostModal(true)} className="btn-primary" style={{ background:C.blue, color:"#fff", border:"none", borderRadius:4, padding:"10px 20px", fontWeight:700, cursor:"pointer", boxShadow:"0 4px 14px rgba(37,99,235,.4)" }}>
                + Post Opportunity
              </button>
            </div>
          </div>
          <div className="stats-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginTop:28 }}>
            {stats.map(s => (
              <div key={s.label} style={{ background:`${s.color}10`, border:`1px solid ${s.color}25`, borderRadius:4, padding:"18px 22px" }}>
                <div style={{ fontFamily:"Helvetica, Arial, sans-serif", fontSize:34, fontWeight:800, color:s.color }}>{s.value}</div>
                <div style={{ color:C.dim, fontSize:13, marginTop:4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:1350, margin:"0 auto", padding:"32px 28px", display:"grid", gridTemplateColumns:selected ? "1fr 370px" : "1fr", gap:24 }}>
        <div>
          <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap" }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search applicants by name, email, school, or field..." style={{ ...inp, flex:"1 1 260px" }} />
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ ...inp, cursor:"pointer" }}>
              {["All", ...STATUS_OPTIONS].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div className="applicant-table-wrap" style={{ background:C.bgCard, border:`1px solid ${C.border}`, borderRadius:4, overflow:"hidden" }}>
            <div className="applicant-table" style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr 1.25fr", padding:"12px 20px", borderBottom:`1px solid ${C.borderSub}` }}>
              {["Applicant", "School", "Year", "Applied", "Status", "Actions"].map(h => (
                <div key={h} style={{ color:C.dim, fontSize:11, fontWeight:700, letterSpacing:"1px", textTransform:"uppercase" }}>{h}</div>
              ))}
            </div>
            {filtered.length === 0 && (
              <div style={{ padding:"30px 20px", color:C.dim, textAlign:"center", fontSize:14 }}>No applicants match your current search or status filter.</div>
            )}
            {filtered.map(a => (
              <div key={a.id} className="action-row applicant-table" onClick={() => setSelected(a.id === selected?.id ? null : a)}
                style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr 1.25fr", padding:"16px 20px", borderBottom:`1px solid ${C.borderSub}`, cursor:"pointer", background:selected?.id === a.id ? "rgba(37,99,235,.08)" : "transparent", alignItems:"center", transition:"background .18s" }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:34, height:34, borderRadius:"50%", background:C.blue, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:13, flexShrink:0, color:"#fff" }}>{a.name.charAt(0)}</div>
                  <div>
                    <div style={{ color:C.white, fontWeight:600, fontSize:14 }}>{a.name}</div>
                    <div style={{ color:C.dim, fontSize:11 }}>{a.email}</div>
                  </div>
                </div>
                <div style={{ color:C.dim, fontSize:13 }}>{a.school}</div>
                <div style={{ color:C.dim, fontSize:13 }}>{a.year}</div>
                <div style={{ color:C.dim, fontSize:13 }}>{a.applied}</div>
                <div>
                  <Badge status={a.status} />
                  {a.lastNotifiedAt && <div style={{ color:C.dim, fontSize:10, marginTop:5 }}>Notified {a.lastNotifiedAt}</div>}
                </div>
                <div onClick={e => e.stopPropagation()} style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
                  <select value={a.status} onChange={e => requestStatusChange(a, e.target.value)}
                    style={{ background:"rgba(0,0,0,.04)", border:`1px solid ${C.border}`, borderRadius:4, padding:"5px 8px", color:C.dimLight, fontSize:12, cursor:"pointer", outline:"none" }}>
                    {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
                  </select>
                  <button onClick={() => resendNotification(a)} style={{ background:"rgba(0,51,102,.06)", border:`1px solid ${C.borderSub}`, color:C.sky, borderRadius:4, padding:"6px 8px", fontSize:11, fontWeight:700, cursor:"pointer" }}>Draft</button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop:22, background:C.bgCard, border:`1px solid ${C.border}`, borderRadius:4, overflow:"hidden" }}>
            <div style={{ padding:"16px 20px", borderBottom:`1px solid ${C.borderSub}`, display:"flex", justifyContent:"space-between", alignItems:"center", gap:12 }}>
              <div>
                <h3 style={{ fontFamily:"Helvetica, Arial, sans-serif", color:C.white, fontSize:16, fontWeight:800 }}>Notification History</h3>
                <p style={{ color:C.dim, fontSize:12, marginTop:4 }}>Audit trail of status updates and prepared email drafts from this dashboard.</p>
              </div>
              {notificationLog.length > 0 && (
                <button onClick={() => setNotificationLog([])} style={{ background:"#fff", border:`1px solid ${C.borderSub}`, color:C.dim, borderRadius:4, padding:"8px 10px", fontSize:12, cursor:"pointer" }}>Clear Log</button>
              )}
            </div>
            {notificationLog.length === 0 ? (
              <div style={{ padding:"24px 20px", color:C.dim, fontSize:13 }}>No notifications prepared yet. Change an applicant's status to create the first student update.</div>
            ) : (
              notificationLog.map(record => (
                <div key={record.id} style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr 1.1fr auto", gap:14, alignItems:"center", padding:"14px 20px", borderBottom:`1px solid ${C.borderSub}` }}>
                  <div>
                    <div style={{ color:C.white, fontWeight:700, fontSize:13 }}>{record.applicantName}</div>
                    <div style={{ color:C.dim, fontSize:11 }}>{record.email}</div>
                  </div>
                  <div style={{ display:"flex", gap:8, alignItems:"center", color:C.dim, fontSize:12 }}>
                    <Badge status={record.oldStatus} /> <span>→</span> <Badge status={record.newStatus} />
                  </div>
                  <div style={{ color:C.dim, fontSize:12 }}>{record.sentAt} · {record.deliveryState}</div>
                  <div style={{ display:"flex", gap:8, justifyContent:"flex-end", flexWrap:"wrap" }}>
                    <a href={buildGmailComposeLink(record)} target="_blank" rel="noreferrer" style={{ color:C.sky, fontSize:12, fontWeight:700, textDecoration:"none", border:`1px solid ${C.borderSub}`, padding:"7px 9px", borderRadius:4 }}>Open Gmail Draft</a>
                    <a href={buildMailtoLink(record)} style={{ color:C.dim, fontSize:12, fontWeight:700, textDecoration:"none", border:`1px solid ${C.borderSub}`, padding:"7px 9px", borderRadius:4 }}>Mail App</a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {selected && (
          <div style={{ background:C.bgCard, border:`1px solid ${C.border}`, borderRadius:4, padding:26, height:"fit-content", animation:"fadeUp .3s ease both" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
              <h3 style={{ fontFamily:"Helvetica, Arial, sans-serif", fontSize:16, fontWeight:700, color:C.white }}>Applicant Profile</h3>
              <button onClick={() => setSelected(null)} style={{ background:"none", border:"none", color:C.dim, cursor:"pointer", fontSize:18 }}>✕</button>
            </div>
            <div style={{ textAlign:"center", marginBottom:22 }}>
              <div style={{ width:66, height:66, borderRadius:"50%", background:C.blue, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:26, margin:"0 auto 12px", color:"#fff" }}>{selected.name.charAt(0)}</div>
              <div style={{ fontFamily:"Helvetica, Arial, sans-serif", fontWeight:700, color:C.white, fontSize:18 }}>{selected.name}</div>
              <div style={{ color:C.dim, fontSize:13 }}>{selected.email}</div>
              <div style={{ marginTop:10 }}><Badge status={selected.status} /></div>
            </div>
            {[[<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5M2 12l10 5 10-5"/></svg> University</>, selected.school], [<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg> Year</>, selected.year], [<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> Research Interest</>, selected.field], [<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> GPA</>, selected.gpa], [<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> Applied</>, selected.applied]].map(([l, v], i) => (
              <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:`1px solid ${C.borderSub}` }}>
                <span style={{ color:C.dim, fontSize:13 }}>{l}</span>
                <span style={{ color:C.white, fontSize:13, fontWeight:600 }}>{v}</span>
              </div>
            ))}

            <div style={{ margin:"18px 0 0" }}>
              <div style={{ color:C.dim, fontSize:11, fontWeight:700, letterSpacing:"1.4px", textTransform:"uppercase", marginBottom:10, paddingTop:14, borderTop:`1px solid ${C.borderSub}` }}>Written Responses</div>
              {[
                { q:"Why are you interested in this position?", a:selected.whyInterested },
                { q:"Describe your relevant experience.", a:selected.experience },
                { q:"What are your research goals?", a:selected.goals },
              ].map(({ q, a }) => (
                <div key={q} style={{ marginBottom:14, background:"rgba(0,0,0,.03)", border:`1px solid ${C.borderSub}`, borderRadius:4, padding:"12px 14px" }}>
                  <div style={{ fontSize:11, fontWeight:700, color:C.sky, marginBottom:6 }}>{q}</div>
                  <div style={{ fontSize:12, color:C.dimLight, lineHeight:1.6 }}>{a}</div>
                </div>
              ))}
            </div>

            <div style={{ margin:"20px 0" }}>
              <div style={{ color:C.dim, fontSize:13, marginBottom:8 }}>Update Status</div>
              <select value={selected.status} onChange={e => requestStatusChange(selected, e.target.value)}
                style={{ width:"100%", background:"rgba(0,0,0,.04)", border:`1px solid ${C.border}`, borderRadius:4, padding:"10px", color:C.white, fontSize:14, cursor:"pointer", outline:"none" }}>
                {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
              </select>
              <div style={{ color:C.dim, fontSize:11, marginTop:8 }}>Changing this status opens an email preview before the student is notified.</div>
            </div>

            <div style={{ marginBottom:22 }}>
              <div style={{ color:C.dim, fontSize:13, marginBottom:8 }}>Notes</div>
              <textarea placeholder="Add internal notes about this applicant..." rows={3} style={{ width:"100%", background:"rgba(0,0,0,.04)", border:`1px solid ${C.border}`, borderRadius:4, padding:"10px", color:C.white, fontSize:13, resize:"vertical", outline:"none" }} />
            </div>
            <button onClick={() => setResumePreview(selected)} style={{ width:"100%", background:"rgba(37,99,235,.15)", border:"1px solid rgba(37,99,235,.35)", color:C.sky, borderRadius:4, padding:"12px", fontWeight:600, cursor:"pointer", marginBottom:8, fontSize:14 }}>View Resume Preview</button>
            <button onClick={() => resendNotification(selected)} style={{ width:"100%", background:"rgba(0,0,0,.04)", border:`1px solid ${C.borderSub}`, color:C.dimLight, borderRadius:4, padding:"10px", cursor:"pointer", fontSize:14 }}>Prepare Current Status Draft</button>
          </div>
        )}
      </div>

      <StatusNotificationModal pendingNotification={pendingNotification} onCancel={() => setPendingNotification(null)} onConfirm={confirmStatusChange} isSending={isSending} />

      {toast && (
        <div style={{ position:"fixed", bottom:30, right:30, background:"#fff", border:`1px solid ${C.border}`, borderRadius:8, padding:"16px 20px", boxShadow:"0 10px 30px rgba(0,0,0,0.12)", display:"flex", alignItems:"center", gap:14, zIndex:1300, animation:"slideInRight 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards", maxWidth:460 }}>
          <div style={{ width:36, height:36, borderRadius:"50%", background:"rgba(16,185,129,0.15)", display:"flex", alignItems:"center", justifyContent:"center", color:C.green, flexShrink:0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </div>
          <div style={{ minWidth:0 }}>
            <div style={{ fontWeight:700, fontSize:14, color:C.navy, marginBottom:2 }}>Notification Prepared</div>
            <div style={{ fontSize:12, color:C.dim }}>Prepared for <b>{toast.email}</b> ({toast.message})</div>
            {toast.record && <a href={buildMailtoLink(toast.record)} style={{ display:"inline-block", marginTop:6, color:C.sky, fontSize:12, fontWeight:700, textDecoration:"none" }}>Open generated email draft →</a>}
          </div>
          <button onClick={() => setToast(null)} style={{ background:"none", border:"none", cursor:"pointer", color:C.dim, marginLeft:8, fontSize:18 }}>✕</button>
        </div>
      )}
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
      {showPostModal && <PostOpportunityModal onClose={() => setShowPostModal(false)} />}
      <ResumePreviewModal applicant={resumePreview} onClose={() => setResumePreview(null)} />
    </div>
  );
}

// ─── STUDENT DASHBOARD ────────────────────────────────────────────────────────
function StudentDashboard({ setPage }) {
  const [hoveredRow, setHoveredRow] = useState(null);
  const [notificationLog, setNotificationLog] = useState(() => readStoredJSON(NOTIFICATIONS_STORAGE_KEY, []));
  const [applications, setApplications] = useState(() => readStudentApplications());

  const refreshNotifications = () => {
    setNotificationLog(readStoredJSON(NOTIFICATIONS_STORAGE_KEY, []));
    setApplications(readStudentApplications());
  };

  const latestNotifications = notificationLog.slice(0, 4);

  return (
    <div style={{ padding: "110px 28px", maxWidth: 1100, margin: "0 auto", minHeight: "80vh" }}>
      <div className="student-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 36, gap: 18 }}>
        <div>
          <span style={{ color: C.sky, fontSize: 12, fontWeight: 700, letterSpacing: "1.8px", textTransform: "uppercase" }}>Student Portal</span>
          <h1 style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: 32, color: C.white, marginTop: 8, marginBottom: 4 }}>My Applications</h1>
          <p style={{ color: C.dim, fontSize: 15 }}>Track your research opportunities, upcoming interviews, offers, and status notifications.</p>
        </div>
        <button onClick={() => setPage("opportunities")} className="btn-primary" style={{ background: C.blue, color: "#fff", border: "none", padding: "12px 24px", borderRadius: 4, fontWeight: 600, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          Browse Roles
        </button>
      </div>

      <div className="student-stats" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 28 }}>
        {[
          { label: "Active Applications", count: applications.length, icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> },
          { label: "Interviews Scheduled", count: applications.filter(app => app.status === "Interview").length, icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> },
          { label: "New Updates", count: latestNotifications.length, icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16v16H4z"></path><path d="M22 6l-10 7L2 6"></path></svg> }
        ].map((stat, i) => (
          <div key={i} style={{ background: C.bgMid, border: `1px solid ${C.border}`, borderTop: `3px solid ${C.blue}`, borderRadius: 4, padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ color: C.dim, fontSize: 13, fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase" }}>{stat.label}</div>
              <div style={{ color: C.blue, opacity: 0.8 }}>{stat.icon}</div>
            </div>
            <div style={{ color: C.white, fontSize: 36, fontFamily: "'Public Sans', sans-serif", fontWeight: 700 }}>{stat.count}</div>
          </div>
        ))}
      </div>

      <div style={{ background: C.bgMid, border: `1px solid ${C.border}`, borderRadius: 4, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.03)", marginBottom: 28 }}>
        <div style={{ padding: "18px 24px", borderBottom: `1px solid ${C.borderSub}`, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div>
            <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif", color: C.white, fontSize: 18, fontWeight: 800 }}>Recent Status Notifications</h2>
            <p style={{ color: C.dim, fontSize: 13, marginTop: 4 }}>Student-facing updates generated when professors change an application status.</p>
          </div>
          <button onClick={refreshNotifications} style={{ background: "#fff", border: `1px solid ${C.border}`, color: C.sky, borderRadius: 4, padding: "9px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Refresh Updates</button>
        </div>
        {latestNotifications.length === 0 ? (
          <div style={{ padding: "22px 24px", color: C.dim, fontSize: 13, lineHeight: 1.6 }}>
            No status notifications yet. When a faculty reviewer updates an application, the latest status will appear here.
          </div>
        ) : (
          latestNotifications.map(record => (
            <div key={record.id} style={{ padding: "16px 24px", borderBottom: `1px solid ${C.borderSub}`, display: "grid", gridTemplateColumns: "1.3fr 1fr auto", gap: 16, alignItems: "center" }}>
              <div>
                <div style={{ color: C.white, fontWeight: 800, fontSize: 14 }}>{record.headline}</div>
                <div style={{ color: C.dim, fontSize: 12, marginTop: 4 }}>{record.applicantName} · {record.email}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Badge status={record.newStatus} />
                <span style={{ color: C.dim, fontSize: 12 }}>{record.sentAt}</span>
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", flexWrap: "wrap" }}>
                  <a href={buildGmailComposeLink(record)} target="_blank" rel="noreferrer" style={{ color: C.sky, fontSize: 12, fontWeight: 700, textDecoration: "none", border: `1px solid ${C.borderSub}`, padding: "7px 9px", borderRadius: 4 }}>Open Gmail Draft</a>
                  <a href={buildMailtoLink(record)} style={{ color: C.dim, fontSize: 12, fontWeight: 700, textDecoration: "none", border: `1px solid ${C.borderSub}`, padding: "7px 9px", borderRadius: 4 }}>Mail App</a>
                </div>
            </div>
          ))
        )}
      </div>

      <div className="student-table-wrap" style={{ background: C.bgMid, border: `1px solid ${C.border}`, borderRadius: 4, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.03)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${C.border}`, background: C.bg, textAlign: "left" }}>
              <th style={{ padding: "18px 24px", color: C.dim, fontWeight: 600, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.5px" }}>Opportunity</th>
              <th style={{ padding: "18px 24px", color: C.dim, fontWeight: 600, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.5px" }}>Professor</th>
              <th style={{ padding: "18px 24px", color: C.dim, fontWeight: 600, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.5px" }}>Applied</th>
              <th style={{ padding: "18px 24px", color: C.dim, fontWeight: 600, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.5px" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app, i) => {
              const sc = STATUS_COLORS[app.status] || STATUS_COLORS.New;
              return (
                <tr
                  key={app.id}
                  onMouseEnter={() => setHoveredRow(i)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{
                    borderBottom: i === applications.length - 1 ? "none" : `1px solid ${C.border}`,
                    background: hoveredRow === i ? "rgba(0,51,102,0.02)" : "transparent",
                    transition: "background 0.15s ease",
                    cursor: "pointer"
                  }}
                >
                  <td style={{ padding: "20px 24px" }}>
                    <div style={{ color: C.white, fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{app.title}</div>
                    <div style={{ color: C.sky, fontSize: 12, fontWeight: 600 }}>ID: #{app.id}</div>
                  </td>
                  <td style={{ padding: "20px 24px", color: C.dimLight, fontSize: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 24, height: 24, borderRadius: "50%", background: C.bg, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: C.dim }}>
                        {app.professor.split(" ")[1][0]}
                      </div>
                      {app.professor}
                    </div>
                  </td>
                  <td style={{ padding: "20px 24px", color: C.dim, fontSize: 14 }}>{app.applied}</td>
                  <td style={{ padding: "20px 24px" }}>
                    <span style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}`, padding: "6px 12px", borderRadius: 4, fontSize: 12, fontWeight: 600, display: "inline-block" }}>
                      {app.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}


// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
function AboutPage() {
  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingTop:80 }}>
      <div style={{ position:"relative", overflow:"hidden", background:`radial-gradient(ellipse 60% 40% at 50% 0%, rgba(37,99,235,.14) 0%, transparent 70%), ${C.bgMid}`, padding:"80px 28px 60px", borderBottom:`1px solid ${C.borderSub}` }}>
        <div style={{ maxWidth:820, margin:"0 auto", textAlign:"center" }}>
          <span style={{ color:C.sky, fontSize:12, fontWeight:700, letterSpacing:"1.8px", textTransform:"uppercase" }}>About RECON</span>
          <h1 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(2rem,3.5vw,3.1rem)", fontWeight:800, color:C.white, marginTop:12, marginBottom:20, letterSpacing:"-0.5px" }}>Research and Connection</h1>
          <p style={{ color:C.dimLight, fontSize:17, lineHeight:1.85, maxWidth:660, margin:"0 auto" }}>RECON was founded by students who experienced firsthand how fragmented the research application process can be. We built the platform we wished existed — one that makes research access clearer, more organized, and easier to manage.</p>
        </div>
      </div>
      <div style={{ maxWidth:1240, margin:"0 auto", padding:"64px 28px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:44, margin:"0 auto 60px", maxWidth:920 }}>
          {[["Our Mission","To democratize access to undergraduate research by creating a transparent, organized, and equitable platform where the best student-professor matches happen based on merit — not who you know or how bold your cold email is."],["Our Vision","A future where every motivated student, regardless of background or connections, has equal access to the research opportunities that will shape their academic career and scientific contributions."]].map(([t,d])=>(
            <div key={t}>
              <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:22, fontWeight:800, color:C.white, marginBottom:16 }}>{t}</h2>
              <p style={{ color:C.dimLight, lineHeight:1.85 }}>{d}</p>
            </div>
          ))}
        </div>
        <div style={{ background:"rgba(37,99,235,.08)", border:"1px solid rgba(37,99,235,.2)", borderRadius: 4, padding:40, textAlign:"center", margin:"0 auto 60px", maxWidth:920 }}>
          <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:22, fontWeight:800, color:C.white, marginBottom:12 }}>Built by Students, For Students</h2>
          <p style={{ color:C.dim, maxWidth:580, margin:"0 auto", lineHeight:1.8 }}>RECON is a student-led initiative built around a shared belief that the research pipeline deserves clearer infrastructure for students, faculty, and departments.</p>
        </div>

        <div style={{ textAlign:"center" }}>
          <h2 style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize:26, color:C.white, marginBottom:32 }}>Meet the Team</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))", gap: 28, alignItems:"stretch" }}>
            <div style={{ background:C.bgMid, border:`1px solid ${C.border}`, borderRadius: 4, padding: "24px 28px", textAlign:"center" }}>
              <div style={{ width: 140, height: 140, borderRadius: "50%", overflow:"hidden", margin: "0 auto 20px", border: `3px solid ${C.borderSub}` }}>
                <img src="/Benjamin.JPEG" alt="Benjamin Hu" style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.45)", transformOrigin: "42% 25%" }} />
              </div>
              <h3 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:20, fontWeight:700, color:C.white, marginBottom:6 }}>Benjamin Hu</h3>
              <div style={{ color:C.sky, fontSize:13, fontWeight:600, letterSpacing:"0.5px", textTransform:"uppercase", marginBottom:12 }}>Co-founder</div>
              <p style={{ color:C.dimLight, fontSize:14, lineHeight:1.6 }}>Attending Yale University studying Biomedical Engineering (BME).</p>
            </div>

            <div style={{ background:C.bgMid, border:`1px solid ${C.border}`, borderRadius: 4, padding: "24px 28px", textAlign:"center" }}>
              <div style={{ width: 140, height: 140, borderRadius: "50%", overflow:"hidden", margin: "0 auto 20px", border: `3px solid ${C.borderSub}`, background: C.border }}>
                <img src="/Srithan.PNG" alt="Srithan Pothuri" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <h3 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:20, fontWeight:700, color:C.white, marginBottom:6 }}>Srithan Pothuri</h3>
              <div style={{ color:C.sky, fontSize:13, fontWeight:600, letterSpacing:"0.5px", textTransform:"uppercase", marginBottom:12 }}>Co-founder</div>
              <p style={{ color:C.dimLight, fontSize:14, lineHeight:1.6 }}>Attending Rice University studying Biomedical Engineering (BME).</p>
            </div>

            <div style={{ background:C.bgMid, border:`1px solid ${C.border}`, borderRadius: 4, padding: "24px 28px", textAlign:"center" }}>
              <div style={{ width: 140, height: 140, borderRadius: "50%", overflow:"hidden", margin: "0 auto 20px", border: `3px solid ${C.borderSub}`, background: C.border }}>
                <img src="/TT.PNG" alt="Tarun Achar" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 38%" }} />
              </div>
              <h3 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:20, fontWeight:700, color:C.white, marginBottom:6 }}>Tarun Achar</h3>
              <div style={{ color:C.sky, fontSize:13, fontWeight:600, letterSpacing:"0.5px", textTransform:"uppercase", marginBottom:12 }}>Co-founder</div>
              <p style={{ color:C.dimLight, fontSize:14, lineHeight:1.6 }}>Attending Texas Academy of Math and Science (TAMS).</p>
            </div>

            <div style={{ background:C.bgMid, border:`1px solid ${C.border}`, borderRadius: 4, padding: "24px 28px", textAlign:"center" }}>
              <div style={{ width: 140, height: 140, borderRadius: "50%", overflow:"hidden", margin: "0 auto 20px", border: `3px solid ${C.borderSub}`, background: C.border }}>
                <img src="/KrishTadigotla.png" alt="Krish Tadigotla" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%" }} />
              </div>
              <h3 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:20, fontWeight:700, color:C.white, marginBottom:6 }}>Krish Tadigotla</h3>
              <div style={{ color:C.sky, fontSize:13, fontWeight:600, letterSpacing:"0.5px", textTransform:"uppercase", marginBottom:12 }}>Co-founder & Lead Developer</div>
              <p style={{ color:C.dimLight, fontSize:14, lineHeight:1.6 }}>Attending Texas Academy of Math and Science (TAMS).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── FAQ PAGE ─────────────────────────────────────────────────────────────────
function FAQPage() {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q:"Is RECON free for students?", a:"Yes. RECON is completely free for students. You can browse opportunities, apply, and track your applications at no cost." },
    { q:"How do professors get approved to post on RECON?", a:"RECON is designed around an approval workflow where institutional email, department affiliation, and listing details can be reviewed before opportunities are published." },
    { q:"Can I apply to multiple opportunities?", a:"Absolutely. You can apply to as many opportunities as you're genuinely interested in. We encourage quality applications over quantity." },
    { q:"What happens after I apply?", a:"Your application appears in the faculty review dashboard, and status updates are reflected in your student dashboard as the review process moves forward." },
    { q:"How is RECON different from emailing professors directly?", a:"RECON standardizes the process so faculty receive complete, consistent applications and students can track application updates in one place." },
    { q:"Can universities adapt RECON across departments?", a:"Yes. RECON is designed as a flexible platform for organizing research listings, applications, and review workflows across different academic departments." },
    { q:"Can graduate students use RECON?", a:"RECON is primarily designed for undergraduate students, but some opportunities are open to graduate students. Each listing specifies eligibility." },
    { q:"How do I list a research opportunity as a professor?", a:"Click 'Partner With RECON' or go to the Professor Dashboard. After verification, you can post opportunities through a simple listing form." },
  ];
  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingTop:80 }}>
      <div style={{ background:C.bgMid, padding:"70px 28px 50px", borderBottom:`1px solid ${C.borderSub}`, textAlign:"center" }}>
        <h1 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(2rem,3vw,2.9rem)", fontWeight:800, color:C.white, letterSpacing:"-0.5px" }}>Frequently Asked Questions</h1>
        <p style={{ color:C.dim, fontSize:16, marginTop:12 }}>Everything you need to know about RECON.</p>
      </div>
      <div style={{ maxWidth:780, margin:"0 auto", padding:"60px 28px" }}>
        {faqs.map((f,i) => (
          <div key={i} style={{ borderBottom:`1px solid ${C.borderSub}`, overflow:"hidden" }}>
            <button onClick={()=>setOpen(open===i?null:i)}
              style={{ width:"100%", background:"none", border:"none", textAlign:"left", padding:"22px 0", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center", gap:16 }}>
              <span style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:16, fontWeight:700, color:C.white }}>{f.q}</span>
              <span style={{ color:C.sky, fontSize:22, transform: open===i?"rotate(45deg)":"none", transition:"transform .22s", flexShrink:0 }}>+</span>
            </button>
            {open===i && <div style={{ color:C.dimLight, fontSize:15, lineHeight:1.85, paddingBottom:22 }}>{f.a}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage({ contactContext }) {
  const initialRole = contactContext === "partner" ? "University Administrator" : "Student";
  const [form, setForm] = useState({ name:"", email:"", role:initialRole, subject: contactContext === "partner" ? "Partnership inquiry" : "", message:"" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const inp = { width:"100%", background:"rgba(0,0,0,.04)", border:`1px solid ${C.border}`, borderRadius: 4, padding:"12px 14px", color:C.white, fontSize:14, outline:"none" };
  const lbl = { color:C.dim, fontSize:13, display:"block", marginBottom:6 };
  const update = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    setErrors(prev => ({ ...prev, [key]: "" }));
  };
  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!form.email.trim()) next.email = "Enter your email.";
    else if (!validateEmail(form.email)) next.email = "Enter a valid email address.";
    if (!form.subject.trim()) next.subject = "Add a subject.";
    if (!form.message.trim()) next.message = "Add a short message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const err = (key) => errors[key] ? <div style={{ color:C.red, fontSize:12, marginTop:6, fontWeight:600 }}>{errors[key]}</div> : null;
  const submit = () => {
    if (!validate()) return;
    setSent(true);
  };
  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingTop:80 }}>
      <div style={{ background:C.bgMid, padding:"70px 28px 50px", borderBottom:`1px solid ${C.borderSub}`, textAlign:"center" }}>
        <h1 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(2rem,3vw,2.9rem)", fontWeight:800, color:C.white }}>Get in Touch</h1>
        <p style={{ color:C.dim, fontSize:16, marginTop:12 }}>Whether you're a student, professor, or university administrator, RECON helps start a more organized research application workflow.</p>
      </div>
      <div style={{ maxWidth:660, margin:"60px auto", padding:"0 28px" }}>
        {sent ? (
          <div style={{ textAlign:"center", padding:40, animation:"fadeUp .6s ease both" }}>
            <div style={{ fontSize:56, marginBottom:16 }}></div>
            <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:26, color:C.white }}>Message submitted</h2>
            <p style={{ color:C.dim, marginTop:10 }}>Thank you for sharing your inquiry with RECON.</p>
          </div>
        ) : (
          <div className="contact-card" style={{ background:C.bgCard, border:`1px solid ${C.border}`, borderRadius: 4, padding:38 }}>
            {contactContext === "partner" && (
              <div style={{ background:"rgba(0,51,102,.06)", border:`1px solid rgba(0,51,102,.14)`, borderRadius:8, padding:"14px 16px", color:C.dimLight, fontSize:13, lineHeight:1.6, marginBottom:18 }}>
                Share a few details about your department, research program, or campus pilot goals. The RECON team will follow up with next steps.
              </div>
            )}
            <div className="form-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
              <div><label style={lbl}>Name</label><input placeholder="Your name" value={form.name} onChange={e=>update("name", e.target.value)} style={{ ...inp, borderColor: errors.name ? C.red : C.border }}/>{err("name")}</div>
              <div><label style={lbl}>Email</label><input placeholder="you@email.com" value={form.email} onChange={e=>update("email", e.target.value)} style={{ ...inp, borderColor: errors.email ? C.red : C.border }}/>{err("email")}</div>
            </div>
            <div style={{ marginBottom:16 }}>
              <label style={lbl}>Role</label>
              <select value={form.role} onChange={e=>update("role", e.target.value)} style={{ ...inp, cursor:"pointer" }}>
                {["Student","Professor / Researcher","University Administrator","Other"].map(r=><option key={r}>{r}</option>)}
              </select>
            </div>
            <div style={{ marginBottom:16 }}>
              <label style={lbl}>Subject</label>
              <input placeholder="What's this about?" value={form.subject} onChange={e=>update("subject", e.target.value)} style={{ ...inp, borderColor: errors.subject ? C.red : C.border }}/>
              {err("subject")}
            </div>
            <div style={{ marginBottom:28 }}>
              <label style={lbl}>Message</label>
              <textarea rows={5} placeholder="Tell us how we can help…" value={form.message} onChange={e=>update("message", e.target.value)} style={{ ...inp, resize:"vertical", borderColor: errors.message ? C.red : C.border }}/>
              {err("message")}
            </div>
            <button className="btn-primary" onClick={submit}
              style={{ width:"100%", background:C.blue, color:"#fff", border:"none", borderRadius: 4, padding:"14px", fontSize:15, fontWeight:700, cursor:"pointer", boxShadow:"0 4px 20px rgba(37,99,235,.4)" }}>
              Send Message →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── CTA + FOOTER ─────────────────────────────────────────────────────────────
function CTA({ setPage, onPartner }) {
  return (
    <section style={{ padding:"110px 28px", background:`linear-gradient(135deg,rgba(37,99,235,.14) 0%,transparent 50%,rgba(56,189,248,.07) 100%), ${C.bgMid}`, textAlign:"center", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:600, height:400, background:"radial-gradient(ellipse, rgba(37,99,235,.12) 0%, transparent 70%)", pointerEvents:"none" }}/>
      <div style={{ maxWidth:660, margin:"0 auto", position:"relative" }}>
        <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(2rem,3vw,2.9rem)", fontWeight:800, color:C.white, letterSpacing:"-0.5px", marginBottom:18 }}>Ready to find your research home?</h2>
        <p style={{ color:C.dimLight, fontSize:16, lineHeight:1.75, marginBottom:36 }}>Explore a cleaner way for students and faculty to connect around research opportunities. No cold emails required.</p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button className="btn-primary" onClick={()=>setPage("opportunities")}
            style={{ background:C.blue, color:"#fff", border:"none", borderRadius: 4, padding:"14px 32px", fontSize:15, fontWeight:700, cursor:"pointer", boxShadow:"0 6px 28px rgba(37,99,235,.5)" }}>
            Browse Opportunities →
          </button>
          <button className="btn-ghost" onClick={onPartner}
            style={{ background:"rgba(0,0,0,.06)", color:C.dimLight, border:`1px solid ${C.borderSub}`, borderRadius: 4, padding:"14px 32px", fontSize:15, fontWeight:600, cursor:"pointer" }}>
            Partner With RECON
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer({ setPage }) {
  return (
    <footer style={{ background:C.bg, borderTop:`1px solid ${C.borderSub}`, padding:"52px 28px 36px" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div className="footer-grid" style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:44, marginBottom:44 }}>
          <div>
            <Logo onClick={() => setPage("home")} />
            <p style={{ color:C.dim, fontSize:13, lineHeight:1.75, maxWidth:260, marginTop:16 }}>Research and Connection — making undergraduate research accessible for everyone.</p>
          </div>
          {[
            { title:"Platform",  items:[["Opportunities","opportunities"],["Dashboard","student"],["About","about"]] },
            { title:"Support",   items:[["FAQ","faq"],["Contact","contact"]] },
            { title:"Explore",    items:[["Research Fields","opportunities"],["Student Applications","student"],["Faculty Review","dashboard"]] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ color:C.white, fontWeight:700, fontSize:14, marginBottom:16 }}>{col.title}</div>
              {col.items.map(([label, target]) => <div key={label} onClick={()=>setPage(target)} style={{ color:C.dim, fontSize:13, marginBottom:9, cursor:"pointer" }}>{label}</div>)}
            </div>
          ))}
        </div>
        <div style={{ borderTop:`1px solid ${C.borderSub}`, paddingTop:22, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
          <div style={{ color:C.dim, fontSize:13 }}>2026 RECON — Research and Connection. All rights reserved.</div>
          <div style={{ color:C.dim, fontSize:13 }}>Built by students, for students.</div>
        </div>
      </div>
    </footer>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function HomePage({ setPage, setSelectedOpp, onPartner }) {
  return (
    <>
      <Hero setPage={setPage} onPartner={onPartner} />
      <ProblemSection />
      <UniversityValueSection />
      <HowItWorks />
      <Benefits />
      <FeaturedFields />
      <div id="opportunities-section" style={{ padding:"90px 28px", background:C.bgMid }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:36 }}>
            <div>
              <span style={{ color:C.sky, fontSize:12, fontWeight:700, letterSpacing:"1.8px", textTransform:"uppercase" }}>Featured</span>
              <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize:"clamp(1.8rem,3vw,2.5rem)", fontWeight:800, color:C.white, marginTop:8, letterSpacing:"-0.4px" }}>Open Research Opportunities</h2>
            </div>
            <button onClick={()=>setPage("opportunities")}
              style={{ background:"rgba(37,99,235,.1)", border:"1px solid rgba(37,99,235,.3)", color:C.sky, borderRadius: 4, padding:"10px 20px", fontSize:14, fontWeight:600, cursor:"pointer" }}>
              View All →
            </button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))", gap:20 }}>
            {mockOpportunities.slice(0,4).map(opp => (
              <OpportunityCard key={opp.id} opp={opp} onClick={()=>{ setSelectedOpp(opp); setPage("opportunity"); }} />
            ))}
          </div>
        </div>
      </div>
      <CTA setPage={setPage} onPartner={onPartner} />
    </>
  );
}

// ─── SCROLL TO TOP BUTTON ─────────────────────────────────────────────────────
function ScrollTop() {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const h = () => setVis(window.scrollY > 400);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <button className="scroll-top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}
      style={{ position:"fixed", bottom:28, right:28, zIndex:300, width:44, height:44, borderRadius:"50%", background:C.blue, border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 20px rgba(37,99,235,.5)", opacity:vis?1:0, transform:vis?"scale(1)":"scale(.8)", pointerEvents:vis?"auto":"none" }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 19V5M5 12l7-7 7 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </button>
  );
}

// ─── AUTHENTICATION MODALS ───────────────────────────────────────────────────
function MockAuthModal({ onClose, onLogin }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:"#fff", width:400, borderRadius:8, padding:32, textAlign:"center", boxShadow:"0 20px 50px rgba(0,0,0,0.15)", position:"relative" }}>
        <button onClick={onClose} style={{ position:"absolute", top:16, right:16, background:"none", border:"none", fontSize:20, cursor:"pointer", color:C.dim }}>✕</button>
        <div style={{ display:"flex", justifyContent:"center", marginBottom:20 }}>
          <Logo onClick={()=>{}} />
        </div>
        <h2 style={{ fontFamily:"Helvetica, Arial, sans-serif", fontSize:22, fontWeight:700, color:C.navy, marginBottom:8 }}>Sign in to RECON</h2>
        <p style={{ color:C.dim, fontSize:14, marginBottom:28 }}>Access your dashboard to apply for or manage research opportunities.</p>
        
        <button onClick={() => onLogin({ name: "RECON User", email: "user@research.edu" })}
          style={{ width:"100%", padding:"12px", background:"#fff", border:`1px solid ${C.border}`, borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center", gap:12, cursor:"pointer", fontSize:14, fontWeight:600, color:C.dimLight, boxShadow:"0 1px 2px rgba(0,0,0,0.05)" }} className="opp-card">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" style={{ width:18, height:18 }} />
          Sign in with Google
        </button>
      </div>
    </div>
  );
}

function RoleSelectionModal({ onSelectRole }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:"#fff", width:440, borderRadius:8, padding:32, textAlign:"center", boxShadow:"0 20px 50px rgba(0,0,0,0.15)" }}>
        <h2 style={{ fontFamily:"Helvetica, Arial, sans-serif", fontSize:22, fontWeight:700, color:C.navy, marginBottom:8 }}>Welcome to RECON!</h2>
        <p style={{ color:C.dim, fontSize:14, marginBottom:28 }}>Please select your account type to continue to your dashboard.</p>
        
        <div style={{ display:"flex", gap:16 }}>
          <button onClick={() => onSelectRole("student")} style={{ flex:1, padding:"24px", background:C.bgMid, border:`1px solid ${C.border}`, borderRadius:6, cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:12 }} className="opp-card">
            <div style={{ width:48, height:48, borderRadius:"50%", background:C.skyPale, display:"flex", alignItems:"center", justifyContent:"center", color:C.sky }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            </div>
            <div>
              <div style={{ fontWeight:700, color:C.navy, fontSize:16, marginBottom:4 }}>Student</div>
              <div style={{ fontSize:12, color:C.dim, lineHeight:1.4 }}>Apply for labs & manage applications</div>
            </div>
          </button>
          
          <button onClick={() => onSelectRole("professor")} style={{ flex:1, padding:"24px", background:C.bgMid, border:`1px solid ${C.border}`, borderRadius:6, cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:12 }} className="opp-card">
            <div style={{ width:48, height:48, borderRadius:"50%", background:"rgba(129,140,248,0.15)", display:"flex", alignItems:"center", justifyContent:"center", color:C.purple }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
            </div>
            <div>
              <div style={{ fontWeight:700, color:C.navy, fontSize:16, marginBottom:4 }}>Professor</div>
              <div style={{ fontSize:12, color:C.dim, lineHeight:1.4 }}>Post opportunities & review applicants</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [selectedOpp, setSelectedOpp] = useState(null);
  const [contactContext, setContactContext] = useState("");

  // Authentication State
  const [user, setUser] = useState(() => readStoredJSON("recon_user", null));
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);

  const changePage = (p) => {
    if (p !== "contact") setContactContext("");
    // Protected routes
    if ((p === "dashboard" || p === "student") && !user) {
      setShowAuthModal(true);
      return;
    }
    setPage(p);
    window.scrollTo({ top:0, behavior:"smooth" });
  };

  const handleLogin = (userData) => {
    setShowAuthModal(false);
    // Check if role is known
    const existingRole = localStorage.getItem("recon_role");
    if (existingRole) {
      const fullUser = { ...userData, role: existingRole };
      setUser(fullUser);
      localStorage.setItem("recon_user", JSON.stringify(fullUser));
      changePage(existingRole === "professor" ? "dashboard" : "student");
    } else {
      setUser(userData); // partial user
      setShowRoleModal(true);
    }
  };

  const handleSelectRole = (role) => {
    const fullUser = { ...user, role };
    setUser(fullUser);
    localStorage.setItem("recon_role", role);
    localStorage.setItem("recon_user", JSON.stringify(fullUser));
    setShowRoleModal(false);
    changePage(role === "professor" ? "dashboard" : "student");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("recon_user");
    localStorage.removeItem("recon_role");
    changePage("home");
  };

  const handlePartnerContact = () => {
    setContactContext("partner");
    writeStoredJSON(CONTACT_CONTEXT_STORAGE_KEY, "partner");
    changePage("contact");
  };

  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      <style>{GLOBAL_CSS}</style>
      <Nav page={page} setPage={changePage} user={user} setShowAuthModal={setShowAuthModal} handleLogout={handleLogout} />

      {showAuthModal && <MockAuthModal onClose={() => setShowAuthModal(false)} onLogin={handleLogin} />}
      {showRoleModal && <RoleSelectionModal onSelectRole={handleSelectRole} />}

      {page==="home"        && <HomePage        setPage={changePage} setSelectedOpp={setSelectedOpp} onPartner={handlePartnerContact} />}
      {page==="opportunities"&& <OpportunitiesPage setPage={changePage} setSelectedOpp={setSelectedOpp} />}
      {page==="opportunity" && <OpportunityDetailPage opp={selectedOpp} setPage={changePage} />}
      {page==="apply"       && <ApplicationForm setPage={changePage} opp={selectedOpp} />}
      {page==="student"     && <StudentDashboard setPage={changePage} />}
      {page==="dashboard"   && <ProfessorDashboard />}
      {page==="about"       && <AboutPage />}
      {page==="faq"         && <FAQPage />}
      {page==="contact"     && <ContactPage contactContext={contactContext} />}

      {!["dashboard","student"].includes(page) && <Footer setPage={changePage} />}
      <ScrollTop />
    </div>
  );
}
