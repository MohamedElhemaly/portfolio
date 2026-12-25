export type Tone = "plum" | "sage" | "violet" | "teal" | "royal" | "azure";
export type Ground = "sky" | "sage" | "sun" | "peach";

export interface PortraitAsset {
  src: string;
  w: number;
  h: number;
  ground: Ground;
  alt: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  href: string;
  tone: Tone;
  img?: string;
  w: number;
  h: number;
  coverLabel: string;
  coverSub: string;
}

export interface ExperienceItem {
  role: string;
  where: string;
  date: string;
  text: string;
}

export interface CredentialCard {
  heading: string;
  items: string[];
}

export interface ReportStop {
  id: string;
  caption: string;
  line: string;
  kind: "scope" | "method" | "findings" | "controls" | "ir" | "backup" | "a11y" | "evidence";
}

export interface AlertStep {
  heading: string;
  line: string;
  chips: string[];
}

export interface HardeningCard {
  id: string;
  tab: string;
  tabSub: string;
  filename: string;
  code: string;
  prose: string;
}

export const me = {
  first: "Mohamed",
  last: "Elhemaly",
  arabicName: "محمد الحملي",
  line: "Cybersecurity and infrastructure engineer in Damanhur. I keep a lab online, then look for what could take it down.",
  location: "Damanhur, Egypt",
  email: "mohamed.elhemaly88@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohamed-magdi-elhemaly",
  linkedinLabel: "in/mohamed-magdi-elhemaly",
  github: "https://github.com/MohamedElhemaly",
  githubLabel: "MohamedElhemaly",
  cv: "/Mohamed-Elhemaly-CV.pdf",
  closingLine: "Mohamed Magdi Elhemaly, Damanhur, Egypt. Arabic and English.",
  portraits: [
    {
      src: "/me/portrait-1.webp",
      w: 900,
      h: 1350,
      ground: "sky",
      alt: "Mohamed Elhemaly",
    },
  ] as PortraitAsset[],
  tools: ["PowerShell", "Nmap", "Nessus", "Burp Suite", "Windows Server", "Next.js"],
};

export const projects: ProjectItem[] = [
  {
    id: "work",
    name: "Wazzra",
    href: "#work",
    tone: "plum",
    img: "wazzra-login",
    w: 1800,
    h: 1125,
    coverLabel: "wazzra",
    coverSub: "Multi-tenant ERP",
  },
  {
    id: "lims",
    name: "LIMS",
    href: "#lims",
    tone: "sage",
    w: 1600,
    h: 1000,
    coverLabel: "LIMS",
    coverSub: "C# / .NET / SQLite",
  },
  {
    id: "sodfa",
    name: "Sodfa",
    href: "#sodfa",
    tone: "violet",
    img: "sodfa-home",
    w: 1700,
    h: 900,
    coverLabel: "Sodfa",
    coverSub: "Arabic storefront",
  },
  {
    id: "reports",
    name: "Reports",
    href: "#reports",
    tone: "teal",
    w: 1600,
    h: 1000,
    coverLabel: "Reports",
    coverSub: "Scope · Evidence · Risk",
  },
  {
    id: "hardening",
    name: "Hardening",
    href: "#hardening",
    tone: "royal",
    w: 1600,
    h: 1000,
    coverLabel: "Hardening",
    coverSub: "Baselines & restores",
  },
  {
    id: "stack",
    name: "One alert",
    href: "#stack",
    tone: "azure",
    w: 1600,
    h: 1000,
    coverLabel: "One alert",
    coverSub: "Detection to report",
  },
];

export const wazzra = {
  title: "wazzra",
  description:
    "A multi-tenant ERP for agriculture companies and medical labs. Every client gets its own data, its own roles and its own branding, on one deployment.",
  demoUrl: "https://erp-demo-mh.vercel.app",
  demoLabel: "Open the demo",
  codeLabel: "Ask me for the code",
  stickers: ["Next.js 15", "TypeScript", "Drizzle ORM", "Turso", "RBAC", "Multi-tenant"],
  demoHeading: "Follow one tenant through it",
  defaultTenant: "shalaby",
  idleLine: "Type a tenant slug. Watch which database the request is allowed to reach.",
  note: "This is a drawing of the real routing. Nothing leaves your browser.",
  slides: [
    { caption: "Dashboard", sub: "KPIs, pending approvals, tenant branding" },
    { caption: "Sales", sub: "Orders, customers, line items" },
    { caption: "Stock", sub: "Warehouse levels and movements" },
    { caption: "Purchase order", sub: "Vendor requests and approval chain" },
    { caption: "Invoice", sub: "Printable layout tied to ledger" },
    { caption: "Roles", sub: "Per-tenant RBAC permission matrix" },
    { caption: "Tenant switcher", sub: "Isolated DB binding per slug" },
  ],
};

export const lims = {
  arabic: "المعمل",
  title: "LIMS",
  description:
    "A Windows desktop system in C# and .NET, written to replace the commercial system the lab runs today. Sample registration, worklists, results and printed reports, on the lab's own machines, with no browser in the middle.",
  ctaLabel: "Ask for a walkthrough",
  factsHeading: "What keeps it running",
  factsText:
    "Keyboard-first, like the system it replaces: Enter moves, F-keys act, and a bench technician never reaches for a mouse. A local SQLite file means the bench keeps working when the network does not. Results and invoices print from the same record the analyser wrote.",
  stickers: ["C#", ".NET", "WPF", "SQLite", "Windows service", "Keyboard-first"],
  status: "In build. Not shipped yet.",
  shots: [
    { caption: "Registration", keyHint: "F2 · New sample", note: "Barcode & patient intake" },
    { caption: "Worklist", keyHint: "F4 · Bench queue", note: "Grouped by analyser" },
    { caption: "Result entry", keyHint: "Enter · Next field", note: "Reference ranges inline" },
    { caption: "Invoice", keyHint: "Ctrl+P · Direct print", note: "Same record as result" },
  ],
};

export const sodfa = {
  arabic: "صُدْفَة",
  title: "Sodfa",
  description:
    "A watch storefront in Arabic with its own admin: products, prices, discounts, orders, and a WhatsApp checkout. Live on Vercel, with the data in Turso.",
  ctaLabel: "Open the store",
  ctaUrl: "https://sodfawatchez.vercel.app",
  stickers: ["JavaScript", "Vite", "Turso", "Vercel", "Admin RBAC", "WhatsApp checkout"],
  cards: [
    { caption: "The window", img: "sodfa-home", w: 1700, h: 900, alt: "Sodfa watch storefront home page" },
    { caption: "One watch", img: "sodfa-product", w: 1700, h: 900, alt: "Sodfa watch product view" },
    {
      caption: "Orders, live",
      img: undefined,
      w: 1700,
      h: 900,
      alt: "Sodfa admin orders portal overview",
      coverSub: "Products · Discounts · Order status · WhatsApp checkout",
    },
  ],
};

export const reportsMeta = {
  title: "Security reports",
  description:
    "Two people read what I write: the engineer who has to fix the finding, and the underwriter who has to price the risk. So every report carries the evidence, the severity, the fix and the part that is still unknown.",
  stickers: ["Nmap", "Nessus", "Burp Suite", "Windows Event Logs", "NIST IR", "WCAG"],
};

export const reportStops: ReportStop[] = [
  {
    id: "scope",
    caption: "Scope and authorization",
    line: "What was in scope, what was not, and who signed.",
    kind: "scope",
  },
  {
    id: "method",
    caption: "Method",
    line: "Passive review first, then active testing, in the order that proves the finding.",
    kind: "method",
  },
  {
    id: "findings",
    caption: "Findings",
    line: "Severity, evidence, remediation, owner. One row per finding, no padding.",
    kind: "findings",
  },
  {
    id: "controls",
    caption: "Control status",
    line: "Every control marked VERIFIED, REPORTED, GAP or UNKNOWN, so nothing reads as better than it is.",
    kind: "controls",
  },
  {
    id: "ir",
    caption: "Incident response plan",
    line: "Who is called, in what order, at 3am.",
    kind: "ir",
  },
  {
    id: "backup",
    caption: "Backup and recovery",
    line: "What is backed up, where, how often, and when it was last restored.",
    kind: "backup",
  },
  {
    id: "a11y",
    caption: "Accessibility",
    line: "The public pages, checked against WCAG, with the failing elements named.",
    kind: "a11y",
  },
  {
    id: "evidence",
    caption: "Evidence index",
    line: "Every screenshot, log excerpt and command output, numbered so a claim can be checked.",
    kind: "evidence",
  },
];

export const hardeningMeta = {
  title: "Hardening",
  description:
    "The part of the job nobody films: baselines, firewalls, patch state and backups that have actually been restored.",
  stickers: ["Windows Server", "Active Directory", "CSF", "PowerShell", "SQLite", "Tested restores"],
};

export const hardeningCards: HardeningCard[] = [
  {
    id: "servers",
    tab: "Servers",
    tabSub: "SSH & sudo separation",
    filename: "sshd_config (example)",
    code: `# /etc/ssh/sshd_config — example baseline
Port 2222
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
AllowGroups ssh-admins

# sudoers: separate admin accounts
# no shared root shell in auth.log`,
    prose:
      "Root login off, keys only, SSH off port 22, and sudo separated per admin so the log names a person.",
  },
  {
    id: "network",
    tab: "Network",
    tabSub: "Minimal allowlist",
    filename: "csf.allow (example)",
    code: `# /etc/csf/csf.allow — documentation range only
203.0.113.10 # example: branch office gateway
203.0.113.24 # example: admin VPN egress
203.0.113.52 # example: monitoring node

# Everything else denied by default and logged`,
    prose:
      "The allowlist is the shortest list that still lets the lab work. Everything else is denied and logged.",
  },
  {
    id: "endpoints",
    tab: "Endpoints",
    tabSub: "Windows baseline",
    filename: "Baseline.ps1 (example)",
    code: `# Windows workstation baseline — example
Set-MpPreference -DisableRealtimeMonitoring $false
Set-NetFirewallProfile -Profile Domain,Private,Public -Enabled True

# Enforce UAC prompt
Set-ItemProperty -Path "HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System" -Name "EnableLUA" -Value 1

# 10-minute idle screen lock (600s)
Set-ItemProperty -Path "HKCU:\\Control Panel\\Desktop" -Name "ScreenSaveTimeOut" -Value "600"`,
    prose:
      "One script brings a fresh Windows install to the same baseline as every other machine on the floor.",
  },
  {
    id: "backups",
    tab: "Backups",
    tabSub: "Verified restores",
    filename: "backup.ps1 (example)",
    code: `# Nightly versioned backup — example schedule
# 02:00  Snapshot database + config archive
# 02:20  Verify SHA-256 checksum before transfer
# 02:30  Copy to off-site versioned storage

# Monthly restore drill
# Restore latest snapshot to isolated host
# Record RPO/RTO and sign off checklist`,
    prose:
      "Off-site, versioned, and restored on a schedule, so the restore is tested rather than assumed.",
  },
];

export const alertMeta = {
  title: "Follow one alert",
  closing: "The loop I practise in SOC labs, and the loop I run on the lab's own systems.",
};

export const alertSteps: AlertStep[] = [
  {
    heading: "The alert fires",
    line: "Defender flags a script that arrived in a mail attachment.",
    chips: ["Defender", "Event 4688", "Sysmon"],
  },
  {
    heading: "Triage",
    line: "Who ran it, on which host, and does the parent process make sense?",
    chips: ["SIEM", "Event Viewer", "Timeline"],
  },
  {
    heading: "Scope",
    line: "Which other hosts saw the same hash or the same sender?",
    chips: ["Nmap", "Nessus", "Log search"],
  },
  {
    heading: "Contain",
    line: "Isolate the host, disable the account, keep the evidence.",
    chips: ["Isolate", "AD disable", "Evidence"],
  },
  {
    heading: "Fix",
    line: "Close the path it came through, remove what it left, verify on the host.",
    chips: ["Patch", "GPO", "Re-scan"],
  },
  {
    heading: "Write it down",
    line: "Timeline, decisions, what was missed, what changes on Monday.",
    chips: ["NIST IR", "Report", "Lessons"],
  },
];

export const experienceMeta = {
  title: "Work, study and people",
};

export const experience: ExperienceItem[] = [
  {
    role: "System Administrator",
    where: "Shalaby Labs (Shalaby Laboratories), Damanhur",
    date: "Oct 2026 to now",
    text: "Windows servers, workstations and the network for a multi-branch clinical laboratory group. Patch baselines, least-privilege access, backups with tested restores, and the links between lab devices and the lab software.",
  },
  {
    role: "Cybersecurity Engineer",
    where: "LuminaDevEg, Egypt",
    date: "Sep 2025 to now",
    text: "Triage security events across Windows systems, run vulnerability assessments with Nmap and Nessus, track remediation to closure, and harden servers and endpoints.",
  },
  {
    role: "Cyber Defense Incident Responder",
    where: "Digital Egypt Pioneers Initiative",
    date: "Jul 2025 to Dec 2025",
    text: "Incident handling, forensics basics, traffic and log analysis, containment and recovery, in labs and simulated attacks.",
  },
  {
    role: "Programming Instructor",
    where: "iSchool, Digital Egypt Buds, remote",
    date: "Jul 2025 to Sep 2025",
    text: "Live online sessions for Grade 4: logic, loops and conditionals in Scratch and Blockly.",
  },
  {
    role: "IT and Network Intern",
    where: "Beheira Company for Electricity Distribution",
    date: "Jul 2024 to Aug 2024",
    text: "Windows Server administration and network troubleshooting in a live utility IT environment.",
  },
];

export const education = {
  degree: "B.Sc. Computer Science and Mathematics",
  school: "Faculty of Science, Damanhur University",
  year: "Graduated 2026",
  grade: "GPA 3.326 / 4.0",
};

export const credentials: CredentialCard[] = [
  {
    heading: "Cisco Networking Academy",
    items: [
      "Introduction to Cybersecurity, Dec 2025",
      "Networking Basics, Jul 2025",
      "CCNA in progress",
    ],
  },
  {
    heading: "Practice",
    items: [
      "TryHackMe SOC Level 1",
      "LetsDefend",
      "PortSwigger Web Security Academy",
      "Sprints Cybersecurity Fundamentals, Sep 2025",
      "EF SET English C1, Aug 2025",
    ],
  },
];

export const contactMeta = {
  title: "Hiring a SOC analyst?",
};
