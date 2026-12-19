export const executiveDecksIntro =
  "Two 8-slide executive portfolio decks for hiring managers. Open either deck in the browser or download the PDF.";

export const productPortfolioIntro =
  "Product case studies, a product requirements document, a roadmap, a prioritization framework, and a Scrum Product Owner backlog from my AI product work. Planning targets, RICE scores, and sprint KPIs are forward-looking planning figures, not measured results.";

export type ProductDocument = {
  id: string;
  title: string;
  headline: string;
  summary: string;
  href: string;
  downloadName: string;
};

export const executiveDecks: readonly ProductDocument[] = [
  {
    id: "po-pm-deck",
    title: "Product Owner & AI Product Manager Portfolio Deck",
    headline:
      "Eight-slide executive overview of Scrum Product Ownership, live AI products, and architecture on cloud platforms such as AWS.",
    summary:
      "Covers executive positioning, career arc, CPP Mastermind, ApexQuant Online, the Oil and Gas Client AI customer representative, PSPO I backlog craft, and locally validated cloud work. Credentials on the deck include PSPO I, AWS Certified AI Business Strategist, and AWS Certified Solutions Architect – Associate.",
    href: "documents/product-owner-ai-pm-portfolio-deck.pdf",
    downloadName: "product-owner-ai-pm-portfolio-deck.pdf",
  },
  {
    id: "ai-strategist-deck",
    title: "AI Business Strategist & Transformation Portfolio Deck",
    headline:
      "Eight-slide executive overview of AI strategy, transformation advisory, and the three AWS certifications.",
    summary:
      "Presents a value-realization framework, live product case studies, and B2B transformation advisory. The deck features the three AWS certifications listed on this site: AWS Certified AI Business Strategist, AWS Certified Solutions Architect – Associate, and AWS Certified Cloud Practitioner.",
    href: "documents/ai-business-strategist-portfolio-deck.pdf",
    downloadName: "ai-business-strategist-portfolio-deck.pdf",
  },
];

export const productDocuments: readonly ProductDocument[] = [
  {
    id: "cpp-case-study",
    title: "CPP Mastermind Case Study",
    headline:
      "Built and launched a RAG-powered ASIS CPP exam prep platform that reached 3,000+ registered users.",
    summary:
      "Designed, built, and launched CPP Mastermind (cppmastermind.com) in September 2026 on Base44 with dual-currency Flutterwave payments (NGN/USD). Grounded an AI Tutor (\"ASIS CPP Super Agent\") in uploaded textbooks and reference materials via RAG, alongside 75 learning modules, 5,000 flashcards, 1,437 exam questions, 165-question weighted simulations, Score Alerts below 70%, and daily email/WhatsApp AI Study Plans. The platform passed 3,000 registered users by December 14, 2026. The case study sets 2027 planning targets of 8%–12% trial-to-paid conversion and at least 35% weekly active study retention.",
    href: "documents/cpp-mastermind-case-study.pdf",
    downloadName: "cpp-mastermind-case-study.pdf",
  },
  {
    id: "apexquant-case-study",
    title: "ApexQuant Online Case Study",
    headline:
      "Paired foundation AI models with economics-informed workflows bridging global and Nigerian markets.",
    summary:
      "Built and shipped ApexQuant Online (apexquant.online) iteratively on Base44 with Flutterwave payments and Google/email authentication. Encoded structured economic reasoning into dedicated workflows for stock tracking, macroeconomic indicator monitoring, stock forecasting, and generative-AI portfolio guidance, bringing global equities and Nigerian markets into one platform. The growth plan sets planning targets of at least 50% first-session workflow activation and 30% 4-week cross-market retention.",
    href: "documents/apexquant-online-case-study.pdf",
    downloadName: "apexquant-online-case-study.pdf",
  },
  {
    id: "oil-and-gas-case-study",
    title: "Oil and Gas Client AI Customer Representative Case Study",
    headline:
      "Delivered a company-grounded AI customer representative for an oil and gas client through Raccoon Technology Company Limited.",
    summary:
      "Led problem framing, knowledge structuring, and grounding instructions to build an AI customer representative anchored in the client's own business and service information, giving customers and partners more consistent access to company information. The case study includes a B2B production governance blueprint covering refusal boundaries for unverified pricing and contracts, human escalation paths, and a 95% or higher grounded-accuracy planning target.",
    href: "documents/oil-and-gas-client-ai-customer-representative-case-study.pdf",
    downloadName: "oil-and-gas-client-ai-customer-representative-case-study.pdf",
  },
  {
    id: "cpp-prd",
    title: "PRD: CPP Mastermind AI Tutor & Study Plans",
    headline:
      "Product requirements for RAG grounding, WhatsApp/email study plans, non-functional requirements, and acceptance criteria.",
    summary:
      "Documents the requirements for CPP Mastermind's live AI Tutor and 1-, 2-, and 3-month AI Study Plans in standard PRD format, with prioritized functional requirements (FR-01 to FR-07), Given/When/Then acceptance criteria, and edge-case coverage for off-syllabus questions, trial gating, and opt-outs. Operational benchmarks, such as 4-second median latency and 55% AI Tutor activation, are stated as planning targets.",
    href: "documents/prd-cpp-mastermind-ai-tutor-and-study-plans.pdf",
    downloadName: "prd-cpp-mastermind-ai-tutor-and-study-plans.pdf",
  },
  {
    id: "cpp-roadmap",
    title: "Product Roadmap: CPP Mastermind",
    headline:
      "A shipped baseline and an outcome-driven 2027 roadmap balancing growth, adaptive learning, and Responsible AI.",
    summary:
      "Maps CPP Mastermind's live September 2026 baseline across four strategic themes and lays out a 2027 Now / Next / Later roadmap plan: funnel instrumentation and RAG citation trust first (Now), Score Alert-driven study plan adaptation and unit-cost monitoring second (Next), and B2B security-team cohorts third (Later). The roadmap is governed by a monthly review cadence and five planning-target KPIs.",
    href: "documents/product-roadmap-cpp-mastermind.pdf",
    downloadName: "product-roadmap-cpp-mastermind.pdf",
  },
  {
    id: "cpp-rice",
    title: "RICE Prioritization Framework: CPP Mastermind",
    headline:
      "Applied a calibrated RICE scoring matrix and a Responsible-AI governance gate to Q1–Q2 2027 backlog trade-offs.",
    summary:
      "Evaluates four competing CPP Mastermind initiatives with RICE, using quarterly planning estimates for reach, impact, confidence, and effort. Trial-to-Paid Conversion and Flutterwave Checkout Optimization ranks first (RICE estimate: 1,600), followed by Inline RAG Citations (640), Auto-Adjusted Study Plans (480), and Corporate Team Dashboards (75). A three-point AI Quality, Unit Economics, and Responsible-AI governance gate checks each item before it is committed to a sprint.",
    href: "documents/rice-prioritization-framework-cpp-mastermind.pdf",
    downloadName: "rice-prioritization-framework-cpp-mastermind.pdf",
  },
  {
    id: "cpp-scrum-backlog",
    title: "Scrum Product Backlog, User Stories & Sprint Release Plan — CPP Mastermind",
    headline: "Product Owner (PSPO I) · Scrum Execution",
    summary:
      "Prioritized 5-Epic Product Backlog, 9 sprint-ready User Stories with Given/When/Then Gherkin acceptance criteria, Definition of Ready/Done, and a 2-Sprint Release Plan grounded in CPP Mastermind (cppmastermind.com).",
    href: "documents/scrum-product-backlog-and-user-stories-cpp-mastermind.pdf",
    downloadName: "scrum-product-backlog-and-user-stories-cpp-mastermind.pdf",
  },
];
