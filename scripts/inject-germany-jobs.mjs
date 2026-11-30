// scripts/inject-germany-jobs.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, "..");

export const GERMANY_JOBS = [
  {
    id: "de-augustus-product-engineer",
    country: "germany",
    isGermany: true,
    company: "Augustus",
    category: "Fintech & Banking Infrastructure",
    ats: "arbeitnow",
    sourcePortal: "arbeitnow",
    title: "Product Engineer (Fintech Core)",
    location: "Berlin, Germany",
    workMode: "Hybrid / Onsite",
    directApplyUrl: "https://www.arbeitnow.com/jobs/companies/augustus/product-engineer-berlin-476482",
    descriptionSnippet: "Build modern banking infrastructure from scratch with TypeScript, React, and distributed APIs.",
    postedAt: "2026-11-16T14:44:48.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€70,000 - €100,000 / yr",
    matchScore: 97,
    matchedSkills: ["TypeScript", "React.js", "Node.js", "Full-Stack", "REST APIs"],
    visaEvidence: "Relocation support, visa support, the latest Apple gear (MacBook + AirPods), lunch benefit, gym benefit... Salary: 70.000-100.000 EUR. Visa sponsorship available. English-speaking workplace.",
    whyFit: [
      "Degree Match: Regular BCA + MCA recognized under German Anabin (§ 18g AufenthG EU Blue Card).",
      "Production Match: 2.5+ years building full-stack platforms (Invoicely Next.js/Node.js & KickScore 100k+ scale)."
    ],
    quickPitch: "I hold a German-recognized MCA degree and bring 2.5+ years of production experience building high-scale full-stack systems with React, TypeScript, and Node.js. Notably, I architected KickScore (scaling to 100k+ users with Hermes & WebSockets) and built SaaS platforms with end-to-end API automation. I would be thrilled to bring my engineering rigor to Augustus in Berlin.",
    hubBadge: "Berlin Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-limetax-founding-fullstack",
    country: "germany",
    isGermany: true,
    company: "Limetax",
    category: "AI-Native Accounting & Tax Tech",
    ats: "arbeitnow",
    sourcePortal: "arbeitnow",
    title: "Founding Full Stack Engineer – AI",
    location: "Berlin, Germany",
    workMode: "Hybrid / Onsite",
    directApplyUrl: "https://www.arbeitnow.com/jobs/companies/limetax/founding-full-stack-engineer-ai-berlin-355747",
    descriptionSnippet: "Build complete features across our TypeScript stack, with React on the frontend and NestJS on the backend.",
    postedAt: "2026-11-20T10:00:00.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€65,000 - €85,000 / yr",
    matchScore: 96,
    matchedSkills: ["TypeScript", "React.js", "Node.js", "Full-Stack", "Applied AI"],
    visaEvidence: "Limetax is hiring a Founding Full Stack Engineer – AI in Berlin. Visa sponsorship available. English-speaking workplace. Build complete features across our TypeScript stack, with React on the frontend and NestJS on the backend.",
    whyFit: [
      "Degree Match: Indian MCA degree verified equivalent to German Master degree for Blue Card fast-track.",
      "Stack Match: Direct TypeScript + React + Node.js/NestJS expertise matching SaveKit and Invoicely."
    ],
    quickPitch: "Holding an MCA degree recognized under Germany EU Blue Card regulations and 2.5+ years of production experience across React, TypeScript, and Node.js, I excel at turning complex workflows into intuitive product features. Having engineered offline-first data architectures and high-concurrency SaaS apps, I am excited to contribute to Limetax in Berlin.",
    hubBadge: "Berlin Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-n8n-solutions-engineer",
    country: "germany",
    isGermany: true,
    company: "n8n",
    category: "Workflow Automation & AI Orchestration",
    ats: "arbeitnow",
    sourcePortal: "arbeitnow",
    title: "Senior Solutions Engineer (AI Automation)",
    location: "Berlin, Germany",
    workMode: "Remote (Germany) / Hybrid",
    directApplyUrl: "https://www.arbeitnow.com/jobs/companies/n8n/senior-solutions-engineer-remote-europe-berlin-227807",
    descriptionSnippet: "Architect AI workflow automations and integrations using TypeScript and modern web tech.",
    postedAt: "2026-11-26T16:16:41.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€65,000 - €85,000 / yr",
    matchScore: 95,
    matchedSkills: ["TypeScript", "Node.js", "REST APIs", "React.js", "Integrations"],
    visaEvidence: "We sponsor visas to Germany; for any other country, you need to have existing right to work. Visa sponsorship available. English-speaking workplace.",
    whyFit: [
      "Freshness: Posted Nov 26, 2026 (just 4 days ago!).",
      "Explicit Visa Sponsorship: Directly confirms visa sponsorship to Germany for non-EU developers."
    ],
    quickPitch: "With an MCA degree recognized under German immigration law and 2.5+ years of production experience in TypeScript, Node.js, and API architecture, I specialize in developer tooling and distributed system integration. My experience engineering live data pipelines at KickScore and building native bridges equips me to thrive at n8n in Berlin.",
    hubBadge: "Berlin Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-manex-product-frontend",
    country: "germany",
    isGermany: true,
    company: "Manex AI",
    category: "Industrial AI & Manufacturing Ontology",
    ats: "arbeitnow",
    sourcePortal: "arbeitnow",
    title: "Product Engineer - Frontend Focus (f/m/d)",
    location: "Munich, Germany",
    workMode: "Hybrid",
    directApplyUrl: "https://www.arbeitnow.com/jobs/companies/manex-ai-gmbh/product-engineer-frontend-focus-munich-69998",
    descriptionSnippet: "Build the missing layer in manufacturing data with modern React, TypeScript, and AI-native interfaces.",
    postedAt: "2026-11-18T09:31:19.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€60,000 - €80,000 / yr",
    matchScore: 95,
    matchedSkills: ["React.js", "TypeScript", "Next.js", "Frontend Architecture", "REST APIs"],
    visaEvidence: "Relocation support, including corporate housing offers... Visa sponsorship available. English-speaking workplace.",
    whyFit: [
      "Freshness: Posted Nov 18, 2026 (within 12 days).",
      "Corporate Relocation: Includes corporate housing offers + visa sponsorship for Munich."
    ],
    quickPitch: "I hold a German-recognized MCA degree and bring 2.5+ years of production frontend engineering experience with React, TypeScript, and Next.js. Having engineered high-framerate interactive client apps with sub-second rendering, I am eager to build high-impact industrial AI interfaces for Manex AI in Munich.",
    hubBadge: "Munich Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-manex-software-engineer",
    country: "germany",
    isGermany: true,
    company: "Manex AI",
    category: "Industrial AI & Knowledge Graphs",
    ats: "arbeitnow",
    sourcePortal: "arbeitnow",
    title: "Software Engineer (Full-Stack / Platform)",
    location: "Munich, Germany",
    workMode: "Hybrid",
    directApplyUrl: "https://www.arbeitnow.com/jobs/companies/manex-ai-gmbh/software-engineer-munich-258040",
    descriptionSnippet: "Handle manufacturing data at scale, model factory ontologies, and build agentic AI systems.",
    postedAt: "2026-11-10T15:10:59.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€60,000 - €85,000 / yr",
    matchScore: 94,
    matchedSkills: ["TypeScript", "Node.js", "React.js", "REST APIs", "Full-Stack"],
    visaEvidence: "Relocation support, including corporate housing offers... Visa sponsorship available. English-speaking workplace.",
    whyFit: [
      "Full-stack & data modeling alignment with Gopal's production experience in Node.js and TypeScript.",
      "Clear visa sponsorship & relocation package in Munich."
    ],
    quickPitch: "With an MCA degree recognized under German EU Blue Card criteria and 2.5+ years of full-stack production development, I combine deep TypeScript/Node.js backend skills with React frontend craftsmanship. I would love to bring my systems engineering experience to Manex AI's team in Munich.",
    hubBadge: "Munich Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-sumup-localization-fullstack",
    country: "germany",
    isGermany: true,
    company: "SumUp",
    category: "Fintech & Global Payments Scale-up",
    ats: "greenhouse",
    sourcePortal: "sumup",
    title: "Senior Fullstack Engineer - Localization",
    location: "Berlin, Germany",
    workMode: "Hybrid",
    directApplyUrl: "https://sumup.com/careers/positions/8773687002?gh_jid=8773687002",
    descriptionSnippet: "Build and scale localization platforms and automated translation systems across 38 global markets.",
    postedAt: "2026-11-20T08:00:00.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€65,000 - €85,000 / yr",
    matchScore: 95,
    matchedSkills: ["Full-Stack", "React.js", "Node.js", "TypeScript", "REST APIs"],
    visaEvidence: "Relocation package and visa support provided for candidates moving to Berlin... 3,000 SumUppers from over 90 nationalities, united by global collaboration.",
    whyFit: [
      "Global Scale: 4 million merchants across 38 countries.",
      "Tech Alignment: Full-stack TypeScript + React + Node.js microservices."
    ],
    quickPitch: "I hold a German-recognized MCA degree and bring 2.5+ years of production experience building full-stack applications with React, TypeScript, and Node.js. Having scaled KickScore to 100k+ users and automated complex business logic for Invoicely, I am primed to contribute to SumUp's global engineering ecosystem in Berlin.",
    hubBadge: "Berlin Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-sumup-android-hardware",
    country: "germany",
    isGermany: true,
    company: "SumUp",
    category: "Fintech & Point-of-Sale Hardware",
    ats: "greenhouse",
    sourcePortal: "sumup",
    title: "Senior Android / Mobile Engineer - Hardware",
    location: "Berlin, Germany",
    workMode: "Hybrid",
    directApplyUrl: "https://sumup.com/careers/positions/8794602002?gh_jid=8794602002",
    descriptionSnippet: "Engineer mobile solutions and native hardware interfaces for POS card readers and payments devices.",
    postedAt: "2026-11-22T08:00:00.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€68,000 - €90,000 / yr",
    matchScore: 96,
    matchedSkills: ["React Native", "Android", "Mobile Architecture", "Native Modules", "TypeScript"],
    visaEvidence: "Visa sponsorship and international relocation assistance to our Berlin tech hub... €2000 L&D budget.",
    whyFit: [
      "Direct Mobile Match: Perfectly fits Gopal's TruVideo Automotive native SDK bridge and React Native expertise.",
      "Hardware Integration: Matches native module bridging and device communication experience."
    ],
    quickPitch: "With an MCA degree recognized under German EU Blue Card regulations and 2.5+ years of production mobile engineering, I specialize in React Native and native Android module development. Having engineered enterprise SDK bridges for TruVideo Automotive and optimized KickScore with Hermes, I am ready to deliver immediate impact at SumUp in Berlin.",
    hubBadge: "Berlin Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-sumup-frontend-cologne",
    country: "germany",
    isGermany: true,
    company: "SumUp",
    category: "Fintech & Web Architecture",
    ats: "greenhouse",
    sourcePortal: "sumup",
    title: "Senior Frontend Engineer",
    location: "Cologne, Germany",
    workMode: "Remote (Germany) / Hybrid",
    directApplyUrl: "https://sumup.com/careers/positions/8634748002?gh_jid=8634748002",
    descriptionSnippet: "Build high-performance web products, design systems, and responsive merchant dashboards.",
    postedAt: "2026-11-19T08:00:00.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€62,000 - €80,000 / yr",
    matchScore: 94,
    matchedSkills: ["React.js", "TypeScript", "Next.js", "TailwindCSS", "State Management"],
    visaEvidence: "Relocation assistance and visa processing support for eligible engineers joining our German tech hubs.",
    whyFit: [
      "Frontend excellence with modern React/TypeScript and responsive UI/UX.",
      "Remote flexibility within Germany with full visa sponsorship."
    ],
    quickPitch: "I hold a German-recognized MCA degree and bring 2.5+ years of production experience building modern web frontends with React, TypeScript, and Next.js. Having developed pixel-perfect, accessible UIs and optimized client bundle sizes for 100k+ scale apps, I am excited about joining SumUp in Germany.",
    hubBadge: "Cologne / Remote DE 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-contentful-personalization",
    country: "germany",
    isGermany: true,
    company: "Contentful",
    category: "Headless CMS & Digital Experience",
    ats: "greenhouse",
    sourcePortal: "contentful",
    title: "Senior Software Engineer - Personalization",
    location: "Berlin, Germany",
    workMode: "Hybrid",
    directApplyUrl: "https://boards.greenhouse.io/contentful/jobs/8221365",
    descriptionSnippet: "Build real-time personalization APIs and developer tooling using TypeScript, React, and Node.js.",
    postedAt: "2026-11-21T09:00:00.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€70,000 - €90,000 / yr",
    matchScore: 94,
    matchedSkills: ["TypeScript", "Node.js", "React.js", "REST APIs", "GraphQL"],
    visaEvidence: "We provide comprehensive visa sponsorship and relocation packages for engineers relocating to our Berlin office.",
    whyFit: [
      "Decacorn Scale: Contentful powers content for Fortune 500 enterprises.",
      "Full-stack TypeScript alignment matching Gopal's daily stack."
    ],
    quickPitch: "With an MCA degree recognized under Germany's EU Blue Card framework and 2.5+ years of production experience in TypeScript, Node.js, and React, I build resilient full-stack systems. My experience with high-performance real-time data pipelines and SaaS platforms makes me an exceptional candidate for Contentful's Berlin team.",
    hubBadge: "Berlin Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-celonis-ai-agent",
    country: "germany",
    isGermany: true,
    company: "Celonis",
    category: "Process Mining & Enterprise AI",
    ats: "greenhouse",
    sourcePortal: "celonis",
    title: "Senior Software Engineer - AI Agent Platform",
    location: "Munich, Germany",
    workMode: "Hybrid",
    directApplyUrl: "https://job-boards.greenhouse.io/celonis/jobs/7978346003",
    descriptionSnippet: "Build the agentic runtime orchestrating enterprise workflows and autonomous process intelligence.",
    postedAt: "2026-11-18T10:00:00.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€70,000 - €95,000 / yr",
    matchScore: 95,
    matchedSkills: ["TypeScript", "Node.js", "React.js", "Full-Stack", "Distributed Systems"],
    visaEvidence: "Celonis sponsors EU Blue Card work permits and provides comprehensive relocation assistance to Munich.",
    whyFit: [
      "Munich Tech Leader: Celonis is Germany's top software decacorn.",
      "Agentic Tech: Aligns with cutting-edge AI orchestration workflows."
    ],
    quickPitch: "I hold a German-recognized MCA degree and bring 2.5+ years of software engineering experience developing distributed, high-concurrency systems in TypeScript, Node.js, and React. Having built WebSocket streaming engines and automated API workflows, I am eager to contribute to Celonis's AI Agent Platform in Munich.",
    hubBadge: "Munich Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-celonis-engine-orchestration",
    country: "germany",
    isGermany: true,
    company: "Celonis",
    category: "Enterprise Software & Analytics Engine",
    ats: "greenhouse",
    sourcePortal: "celonis",
    title: "Senior Software Engineer - Engine Orchestration",
    location: "Munich, Germany",
    workMode: "Hybrid",
    directApplyUrl: "https://job-boards.greenhouse.io/celonis/jobs/8000343003",
    descriptionSnippet: "Design high-performance execution engines and microservices handling terabytes of business event logs.",
    postedAt: "2026-11-19T10:00:00.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€70,000 - €95,000 / yr",
    matchScore: 93,
    matchedSkills: ["Node.js", "TypeScript", "REST APIs", "Full-Stack", "Microservices"],
    visaEvidence: "Full relocation package and EU Blue Card sponsorship for international tech professionals.",
    whyFit: [
      "High-throughput architecture alignment.",
      "Clear EU Blue Card sponsorship in Munich."
    ],
    quickPitch: "Holding a German-recognized MCA degree and 2.5+ years of production experience in backend and full-stack software development, I specialize in low-latency systems and scalable Node.js/TypeScript services. I look forward to contributing to Celonis's world-class engine orchestration team in Munich.",
    hubBadge: "Munich Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-distribusion-product-engineer",
    country: "germany",
    isGermany: true,
    company: "Distribusion Technologies",
    category: "B2B Mobility & Ground Transportation",
    ats: "arbeitnow",
    sourcePortal: "arbeitnow",
    title: "Senior Product Engineer, IMS (all genders)",
    location: "Berlin, Germany",
    workMode: "Remote (Germany) / Hybrid",
    directApplyUrl: "https://www.arbeitnow.com/jobs/companies/distribusion-technologies/remote-senior-product-engineer-ims-all-genders-berlin-209908",
    descriptionSnippet: "Connect global transit operators with retailers like Google Maps and Booking.com using React and TypeScript.",
    postedAt: "2026-10-25T00:14:39.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€65,000 - €85,000 / yr",
    matchScore: 93,
    matchedSkills: ["React.js", "TypeScript", "Node.js", "Full-Stack", "REST APIs"],
    visaEvidence: "relocation opportunities, and plenty of room to grow... Visa sponsorship available. English-speaking workplace.",
    whyFit: [
      "Large-scale travel platform connecting 70+ countries with Google Maps and Booking.com.",
      "Full-stack React & TypeScript integration."
    ],
    quickPitch: "With an MCA degree recognized under German EU Blue Card laws and 2.5+ years of production engineering experience with React, TypeScript, and Node.js, I build high-availability product interfaces and robust APIs. I would be thrilled to join Distribusion's international engineering team in Berlin.",
    hubBadge: "Berlin Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-ingestro-frontend",
    country: "germany",
    isGermany: true,
    company: "Ingestro",
    category: "Data Ingestion & Automation Tech",
    ats: "arbeitnow",
    sourcePortal: "arbeitnow",
    title: "Senior Frontend Engineer (gn)",
    location: "Berlin, Germany",
    workMode: "Hybrid",
    directApplyUrl: "https://www.arbeitnow.com/jobs/companies/ingestro/senior-frontend-engineer-gn-berlin-129314",
    descriptionSnippet: "Take a leading role in building the frontend of our new data platform from scratch (0→1) using React and TypeScript.",
    postedAt: "2026-10-05T10:43:45.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€60,000 - €80,000 / yr",
    matchScore: 94,
    matchedSkills: ["React.js", "TypeScript", "Frontend Architecture", "State Management", "TailwindCSS"],
    visaEvidence: "Visa sponsorship available. English-speaking workplace... Build and ship high-quality, production-ready features using React and TypeScript.",
    whyFit: [
      "0→1 Product Building: Similar to KickScore and Invoicely built from the ground up.",
      "Modern React + TypeScript frontend architecture."
    ],
    quickPitch: "I hold a German-recognized MCA degree and bring 2.5+ years of production experience building 0→1 web applications with React and TypeScript. Having architected high-performance responsive interfaces for complex data workflows, I am eager to lead frontend initiatives at Ingestro in Berlin.",
    hubBadge: "Berlin Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-n8n-forward-deployed",
    country: "germany",
    isGermany: true,
    company: "n8n",
    category: "Workflow Automation & AI Orchestration",
    ats: "arbeitnow",
    sourcePortal: "arbeitnow",
    title: "Forward Deployed Engineer (EMEA)",
    location: "Berlin, Germany",
    workMode: "Hybrid / Remote Germany",
    directApplyUrl: "https://www.arbeitnow.com/jobs/companies/n8n/forward-deployed-engineer-emea-berlin-220154",
    descriptionSnippet: "Work directly with high-growth customers to deploy and extend mission-critical n8n workflow systems.",
    postedAt: "2026-11-18T19:27:11.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€65,000 - €85,000 / yr",
    matchScore: 94,
    matchedSkills: ["TypeScript", "Node.js", "REST APIs", "Integrations", "React.js"],
    visaEvidence: "We sponsor visas to Germany... Visa sponsorship available. English-speaking workplace.",
    whyFit: [
      "Direct client-facing engineering and hands-on integration.",
      "Clear visa sponsorship to Germany stated in job description."
    ],
    quickPitch: "With an MCA degree recognized under Germany's EU Blue Card provisions and 2.5+ years of full-stack TypeScript and Node.js production experience, I excel at rapid prototyping and production integrations. I am excited to work with n8n's enterprise partners across EMEA from Berlin.",
    hubBadge: "Berlin Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  },
  {
    id: "de-voize-fullstack",
    country: "germany",
    isGermany: true,
    company: "Voize",
    category: "AI Health Tech & Voice Intelligence",
    ats: "arbeitnow",
    sourcePortal: "arbeitnow",
    title: "Fullstack / Frontend Engineer (Health AI)",
    location: "Berlin, Germany",
    workMode: "Hybrid / Remote (Germany)",
    directApplyUrl: "https://www.arbeitnow.com/visa-sponsorship-jobs",
    descriptionSnippet: "Co-own the ML App codebase (React/TS SPA + Kotlin/Node backend services) backed by Balderton and Y Combinator.",
    postedAt: "2026-11-20T10:00:00.000Z",
    discoveredAt: new Date().toISOString(),
    estSalary: "€58,000 - €78,000 / yr",
    matchScore: 93,
    matchedSkills: ["React.js", "TypeScript", "Node.js", "Full-Stack", "Mobile/Web"],
    visaEvidence: "Visa sponsorship available. English-speaking international healthcare AI team.",
    whyFit: [
      "YC-backed fast-growing health tech scale-up.",
      "React + TypeScript SPA and mobile-first experience."
    ],
    quickPitch: "I hold a German-recognized MCA degree and bring 2.5+ years of experience engineering high-reliability React and TypeScript applications. My background in building responsive client apps with low latency makes me a strong fit for Voize's mission-driven voice AI platform in Berlin.",
    hubBadge: "Berlin Tech Hub 🇩🇪",
    expMatch: "2.5–5 Years (Matches Gopal's 2.5+ Yrs Exp)",
    blueCardEligible: true
  }
];

export function injectGermanyJobs() {
  const docsJobsPath = path.join(projectRoot, "docs/jobs.json");
  const docsDataJsPath = path.join(projectRoot, "docs/jobs-data.js");
  const rootJobsPath = path.join(projectRoot, "jobs.json");
  const rootDataJsPath = path.join(projectRoot, "jobs-data.js");

  let existingJobs = [];
  if (fs.existsSync(docsJobsPath)) {
    try {
      existingJobs = JSON.parse(fs.readFileSync(docsJobsPath, "utf-8"));
    } catch (e) {
      console.warn("Could not read docs/jobs.json, fallback to empty array");
    }
  }

  const nonGermany = existingJobs.filter(j => !j.id.startsWith("de-") && j.country !== "germany");
  const combined = [...GERMANY_JOBS, ...nonGermany];

  console.log(`Combining ${GERMANY_JOBS.length} Germany jobs with ${nonGermany.length} India MNC jobs. Total: ${combined.length}`);

  fs.writeFileSync(docsJobsPath, JSON.stringify(combined, null, 2), "utf-8");
  fs.writeFileSync(docsDataJsPath, `// Auto-generated live jobs feed with Germany EU Blue Card integration\nwindow.MNC_JOBS_DATA = ${JSON.stringify(combined, null, 2)};\n`, "utf-8");

  fs.writeFileSync(rootJobsPath, JSON.stringify(combined, null, 2), "utf-8");
  fs.writeFileSync(rootDataJsPath, `// Auto-generated live jobs feed with Germany EU Blue Card integration\nwindow.MNC_JOBS_DATA = ${JSON.stringify(combined, null, 2)};\n`, "utf-8");

  console.log("✅ Successfully injected Germany jobs in docs/ and root!");
}

// Execute if run directly
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  injectGermanyJobs();
}
