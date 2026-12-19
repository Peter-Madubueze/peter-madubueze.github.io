import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const srcDir = join(root, "src");
const publicDir = join(root, "public");
const failures = [];

function fail(message) {
  failures.push(message);
}

function read(path) {
  return readFileSync(path, "utf8");
}

function walk(dir, files = []) {
  if (!existsSync(dir)) {
    return files;
  }
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".git" || name === "dist") {
      continue;
    }
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      walk(path, files);
    } else {
      files.push(path);
    }
  }
  return files;
}

function isTextFile(path) {
  return /\.(ts|tsx|css|html|md|mjs|json|txt|svg|yml|yaml)$/i.test(path);
}

const srcFiles = walk(srcDir);
const srcTextFiles = srcFiles.filter(isTextFile);
const content = read(join(srcDir, "content.ts"));
const app = read(join(srcDir, "App.tsx"));
const css = read(join(srcDir, "styles.css"));
const articlesIndex = read(join(srcDir, "articles.ts"));
const portfolio = read(join(srcDir, "portfolio.ts"));
const combined = srcTextFiles.map((path) => read(path)).join("\n");
const indexHtml = read(join(root, "src", "index.html"));
const readme = read(join(root, "README.md"));
const publicNames = walk(publicDir).map((path) => relative(publicDir, path)).join("\n");
const repoNames = walk(root)
  .filter((path) => !path.includes(`${join(root, "node_modules")}`) && !path.includes(`${join(root, ".git")}`))
  .map((path) => relative(root, path))
  .join("\n");

const forbidden = [
  { pattern: /green\s*card/i, label: "green card" },
  { pattern: /citizen/i, label: "citizen" },
  { pattern: /permanent resident/i, label: "permanent resident" },
  { pattern: /nationality/i, label: "nationality" },
  { pattern: /NEITI/i, label: "NEITI" },
  { pattern: /\bDSS\b/, label: "DSS" },
  { pattern: /AFAGAF/i, label: "AFAGAF" },
  { pattern: /azure/i, label: "Azure" },
];

function scanForbidden(label, text) {
  for (const rule of forbidden) {
    if (rule.pattern.test(text)) {
      fail(`${label} contains forbidden wording: ${rule.label}`);
    }
  }
}

scanForbidden("Source copy", combined);
scanForbidden("index.html", indexHtml);
scanForbidden("README.md", readme);
scanForbidden("Public filenames", publicNames);
scanForbidden("Repository filenames", repoNames);

const required = [
  "Peter Madubueze",
  "AI Product Strategist · Cloud Solutions Architect · Business Development & Digital Transformation",
  "New York, NY",
  "Authorized to work in the US · No sponsorship required",
  "Available for on-site work",
  "madubuezepeter03@gmail.com",
  "https://www.linkedin.com/in/peter-madubueze",
  "https://github.com/Peter-Madubueze",
  "https://medium.com/@madubuezepeter03",
  "https://cppmastermind.com",
  "https://apexquant.online",
  "https://medium.com/@madubuezepeter03/cpp-mastermind-how-i-built-an-ai-powered-study-companion-for-the-asis-cpp-exam-f11fd72c7467",
  "Founder & Chief Technology and Strategy Lead",
  "Raccoon Technology Company Limited (Raccoon Networks)",
  "October 2020 – Present",
  "Cloud Solutions Architect & Digital Transformation Lead",
  "October 2022 – Present",
  "Cybersecurity & Technology Risk Analyst",
  "Peefra",
  "June 2016 – September 2020",
  "Business Development Manager (Tech Solutions)",
  "Raccoon Technologies Ltd (Freelance)",
  "August 2014 – June 2016",
  "Drive business initiatives that support over 100% growth in lead generation and a 20% improvement in lead conversion.",
  "Translate business opportunities into product requirements, user journeys and implementation priorities.",
  "Developed an AI adoption roadmap covering pilot, evaluation, deployment and scaling phases.",
  "Own product execution from concept through iterative development, user testing, refinement and launch.",
  "Use GPT-assisted workflows to structure product backlogs and guide development decisions.",
  "Integrate foundation AI models with product-specific prompts, domain instructions and business logic.",
  "Design and implement cloud platforms such as AWS that support digital transformation initiatives for government services.",
  "cloud platforms such as AWS",
  "Contribute to a 34% reduction in cloud expenditure and a 19% reduction in downtime following government service cloud migration.",
  "Apply AWS CloudFormation to reduce manual infrastructure setup time by 60% across cloud deployments.",
  "Develop cloud financial dashboards associated with a 23% improvement in financial oversight and decision-making speed.",
  "Train government IT teams, contributing to a 33% improvement in technical inquiry response times.",
  "Conducted technology risk assessments to identify exposure, document findings and support remediation planning.",
  "Evaluated security controls and tracked mitigation actions to strengthen protection across key systems and processes.",
  "Supported incident-response automation that reduced average resolution time by 40% across recurring security workflows.",
  "Contributed to initiatives that improved security compliance by 30% through stronger control alignment and risk follow-up.",
  "Contributed to security awareness and risk mitigation initiatives that reduced reported incident frequency by 25%, while lowering risk exposure by 50%.",
  "Identified client technical needs and recommended cloud-based solutions aligned with business objectives.",
  "Supported cloud adoption initiatives, increasing lead conversion by 20%.",
  "Acted as liaison between technical teams and business stakeholders, improving client engagement by 80%.",
  "Built and launched a learning platform for the ASIS Certified Protection Professional (CPP) examination, using retrieval-augmented generation (RAG) with uploaded textbooks and reference materials to ground learning interactions.",
  "Reached more than 3,000 registered users following its September 2026 launch.",
  "Developed an AI-assisted financial intelligence and forecasting platform, integrating foundation models with economics-informed metrics and analytical instructions.",
  "Designed workflows for market analysis, stock forecasting and generative-AI portfolio guidance, refining the product through prompt design and iterative Base44 implementation.",
  "Integrated Flutterwave payment functionality.",
  "Developed an AI customer representative designed to respond using company-specific information, supporting more consistent access to business and service information.",
  "Oil and Gas Client",
  "AWS Certified AI Business Strategist",
  "AWS Certified Solutions Architect – Associate",
  "AWS Certified Cloud Practitioner",
  "Professional Scrum Product Owner I (PSPO I)",
  "University of Calabar · 2025",
  "University of Lagos · 2013",
  "National Open University of Nigeria · In Progress",
  "3,000+ registered users",
  "peter.jpg",
  "object-cover object-top",
  "object-fit: cover",
  "object-position: top center",
  "https://github.com/Peter-Madubueze/aws-terraform-project",
  "https://github.com/Peter-Madubueze/serverless-web-scraping",
  "https://github.com/Peter-Madubueze/genai-rag-demo",
  "https://github.com/Peter-Madubueze/cloud-security-monitoring-dashboard",
  "https://github.com/Peter-Madubueze/AWS-3-tier-web-application",
  "https://github.com/Peter-Madubueze/Serverless-Data-Processing-Pipeline-ETL-",
  "https://github.com/Peter-Madubueze/s3-lambda-function-code",
  "Terraform starter configuration for a 3-tier AWS web application architecture (VPC, ALB, compute, RDS).",
  "Serverless Python web scraping service using AWS Lambda and SAM, with local runner and unit tests.",
  "Python retrieval-augmented generation (RAG) demo with a web interface over a sample document set, local retrieval engine, optional LLM hook, and automated tests.",
  "Defensive read-only AWS security checks for public S3 buckets and open EC2 security groups, with a Lambda handler, SAM template, a local dashboard that runs on sample data, and unit tests.",
  "Architecture documentation and a locally validated AWS CloudFormation template (cloudformation/template.yaml) for a highly available, multi-AZ 3-tier web application on AWS, covering Route 53, CloudFront, an Application Load Balancer, Auto Scaling EC2, ElastiCache, Multi-AZ RDS, and S3. The template was validated locally with cfn-lint and sam validate --lint and has not been deployed to AWS.",
  "Serverless ETL pipeline prototype on AWS that extracts files from S3, transforms them with Lambda, and loads the results into DynamoDB.",
  "Lambda function triggered by S3 uploads. It notifies an operator through SNS when an object is larger than 10GB.",
  "Technical Writing",
  "Executive Portfolio Decks",
  "Product Owner & AI Product Manager Portfolio Deck",
  "AI Business Strategist & Transformation Portfolio Deck",
  "Product Management & Product Owner Portfolio",
  "Scrum Product Backlog, User Stories & Sprint Release Plan — CPP Mastermind",
  "Product Owner (PSPO I) · Scrum Execution",
  "#/articles/",
  'slug: "portfolio-site"',
  'slug: "cpp-mastermind"',
  'slug: "apexquant-online"',
  'slug: "oil-and-gas-client-ai-customer-representative"',
  'slug: "aws-3-tier-web-application"',
  'slug: "aws-terraform-project"',
  'slug: "serverless-web-scraping"',
  'slug: "genai-rag-demo"',
  'slug: "cloud-security-monitoring-dashboard"',
  "Building a Fact-Checked Technical Portfolio on GitHub Pages",
  "How I Built CPP Mastermind: Grounding an AI Study Platform for Working Security Professionals",
  "Designing ApexQuant Online: Pairing Foundation AI Models with Economics-Informed Market Analysis",
  "Implementing a Company-Grounded AI Customer Representative for an Oil and Gas Client",
  "Designing a Highly Available Multi-AZ 3-Tier Web Application on AWS",
  "Building a Modular 3-Tier AWS Stack with Terraform",
  "Designing a Guardrailed Serverless Web Scraper on AWS Lambda and SAM",
  "Building a Transparent Python RAG Demo with Grounded, Cited Answers",
  "Checking AWS for Public S3 Buckets and Open Security Groups",
  "Executive Summary / Context",
  "Problem & Constraints",
  "Architecture & System Design",
  "Key Trade-Offs & Design Decisions",
  "Verification, Scope & Production Readiness",
  "Lessons Learned & Next Steps",
  "Key takeaway:",
  "min read",
  "cloudformation/template.yaml",
  "cfn-lint",
  "sam validate --lint",
  "has not been deployed to AWS",
  "View PDF",
  "Download PDF",
  "documents/cpp-mastermind-case-study.pdf",
  "documents/apexquant-online-case-study.pdf",
  "documents/oil-and-gas-client-ai-customer-representative-case-study.pdf",
  "documents/prd-cpp-mastermind-ai-tutor-and-study-plans.pdf",
  "documents/product-roadmap-cpp-mastermind.pdf",
  "documents/rice-prioritization-framework-cpp-mastermind.pdf",
  "documents/scrum-product-backlog-and-user-stories-cpp-mastermind.pdf",
  "documents/product-owner-ai-pm-portfolio-deck.pdf",
  "documents/ai-business-strategist-portfolio-deck.pdf",
  "screenshots/01-portfolio-site.png",
  "screenshots/02-cpp-mastermind-dashboard.png",
  "screenshots/02-cpp-mastermind-ai-tutor.png",
  "screenshots/05-aws-3-tier-architecture-overview.png",
  "screenshots/06-aws-terraform-architecture-overview.png",
  "screenshots/07-serverless-web-scraping-architecture-overview.png",
  "screenshots/08-genai-rag-demo-local-app.png",
  "screenshots/09-cloud-security-monitoring-dashboard-local-demo-mode.png",
];

for (const phrase of required) {
  if (!combined.includes(phrase) && !readme.includes(phrase)) {
    fail(`Missing required fact: ${phrase}`);
  }
}

if (/id:\s*"afagaf"/i.test(content) || /id:\s*"afagaf"/i.test(app)) {
  fail("Internal oil and gas client id must not use a client name.");
}

if (
  content.includes("architecture documentation only; no CloudFormation template included") ||
  content.includes("Architecture README documenting a planned 3-tier AWS web application design")
) {
  fail("AWS-3-tier-web-application is still described as documentation without a CloudFormation template.");
}

const withoutNegatedDeployments = combined
  .replaceAll("has not been deployed to AWS", "")
  .replaceAll("Nothing has been deployed to AWS", "")
  .replaceAll("not been deployed to AWS", "")
  .replaceAll("does not deploy anything to AWS", "");
if (/deployed to AWS/i.test(withoutNegatedDeployments)) {
  fail("Copy claims an AWS deployment that is not supported.");
}

const liveDeploymentClaims = combined.match(/live AWS deployments?/gi) ?? [];
for (const claim of liveDeploymentClaims) {
  const index = combined.toLowerCase().indexOf(claim.toLowerCase());
  const window = combined.slice(Math.max(0, index - 48), index + claim.length).toLowerCase();
  if (!/(not|no|without).{0,40}live aws deployments?/.test(window)) {
    fail(`Copy claims a live AWS deployment: ${claim}`);
  }
}

if (/aws-terraform-project` and `serverless-web-scraping`, are linked by name only because those repositories are empty/i.test(readme) || /those repositories are empty/i.test(readme)) {
  fail("README.md still claims that public GitHub repositories are empty.");
}

if (
  /The repository currently contains that README only/i.test(content) ||
  /currently contain README files only/i.test(readme)
) {
  fail("Portfolio copy still describes genai-rag-demo or cloud-security-monitoring-dashboard as README-only.");
}

if (/noindex|nofollow/i.test(indexHtml)) {
  fail("index.html must not include a noindex or nofollow robots directive on the public site.");
}

const withoutAuth = combined.replace(/no sponsorship required/gi, "");
if (/sponsorship required/i.test(withoutAuth)) {
  fail("Sponsorship wording drifted away from “No sponsorship required”.");
}

const percentCount = (content.match(/%/g) ?? []).length;
if (percentCount !== 13) {
  fail(`Expected 13 percentage figures in content.ts, found ${percentCount}.`);
}

const cppBlock = content.slice(content.indexOf('id: "cpp"'), content.indexOf('id: "apex"'));
if (cppBlock.length < 20) {
  fail("Could not isolate the CPP Mastermind project.");
}
if (/base44|flutterwave/i.test(cppBlock)) {
  fail("CPP Mastermind must not be credited with Base44 or Flutterwave.");
}

const articleFiles = [
  "01-portfolio-site.md",
  "02-cpp-mastermind.md",
  "03-apexquant-online.md",
  "04-oil-and-gas-client-ai-customer-representative.md",
  "05-aws-3-tier-web-application.md",
  "06-aws-terraform-project.md",
  "07-serverless-web-scraping.md",
  "08-genai-rag-demo.md",
  "09-cloud-security-monitoring-dashboard.md",
];

for (const name of articleFiles) {
  const path = join(srcDir, "articles", name);
  if (!existsSync(path)) {
    fail(`Missing article source: src/articles/${name}`);
    continue;
  }
  const articleText = read(path);
  const wordCount = articleText.trim().split(/\s+/).filter(Boolean).length;
  if (wordCount < 800 || wordCount > 1200) {
    fail(`src/articles/${name} has ${wordCount} words; expected 800 to 1200.`);
  }
  for (const heading of [
    "## Executive Summary / Context",
    "## Problem & Constraints",
    "## Architecture & System Design",
    "## Key Trade-Offs & Design Decisions",
    "## Verification, Scope & Production Readiness",
    "## Lessons Learned & Next Steps",
    "> **Key takeaway:**",
  ]) {
    if (!articleText.includes(heading)) {
      fail(`src/articles/${name} is missing ${heading}`);
    }
  }
}

if ((articlesIndex.match(/slug: "/g) ?? []).length !== 9) {
  fail("articles.ts must list all 9 technical articles.");
}

if ((portfolio.match(/href: "documents\//g) ?? []).length !== 9) {
  fail("portfolio.ts must list all 7 product documents and both executive portfolio decks.");
}

const requiredPublicFiles = [
  "peter.jpg",
  "peter-office.jpg",
  "screenshots/01-portfolio-site.png",
  "screenshots/02-cpp-mastermind-dashboard.png",
  "screenshots/02-cpp-mastermind-ai-tutor.png",
  "screenshots/05-aws-3-tier-architecture-overview.png",
  "screenshots/06-aws-terraform-architecture-overview.png",
  "screenshots/07-serverless-web-scraping-architecture-overview.png",
  "screenshots/08-genai-rag-demo-local-app.png",
  "screenshots/09-cloud-security-monitoring-dashboard-local-demo-mode.png",
  "documents/cpp-mastermind-case-study.pdf",
  "documents/apexquant-online-case-study.pdf",
  "documents/oil-and-gas-client-ai-customer-representative-case-study.pdf",
  "documents/prd-cpp-mastermind-ai-tutor-and-study-plans.pdf",
  "documents/product-roadmap-cpp-mastermind.pdf",
  "documents/rice-prioritization-framework-cpp-mastermind.pdf",
  "documents/scrum-product-backlog-and-user-stories-cpp-mastermind.pdf",
  "documents/product-owner-ai-pm-portfolio-deck.pdf",
  "documents/ai-business-strategist-portfolio-deck.pdf",
];

for (const name of requiredPublicFiles) {
  if (!existsSync(join(publicDir, name))) {
    fail(`Missing public file: public/${name}`);
  }
}

if (existsSync(join(publicDir, "screenshots", "03-apexquant-online.png"))) {
  fail("The ApexQuant login screenshot must not be published.");
}

const photoPath = join(root, "public", "peter.jpg");
if (!existsSync(photoPath)) {
  fail("public/peter.jpg is missing.");
} else {
  const hash = createHash("sha256").update(readFileSync(photoPath)).digest("hex");
  const expected = "a3dcef338582612ae9d5c20027c339d1652a3744e1ffb41fa23d93e197647bfd";
  if (hash !== expected) {
    fail(`public/peter.jpg hash ${hash} does not match the approved headshot.`);
  }
}

const officePhotoPath = join(root, "public", "peter-office.jpg");
if (!existsSync(officePhotoPath)) {
  fail("public/peter-office.jpg is missing.");
} else {
  const hash = createHash("sha256").update(readFileSync(officePhotoPath)).digest("hex");
  const expected = "70fe57badcea2c364350cb10e4c77bd6e4ddb0bc76fde35164b100887534cd00";
  if (hash !== expected) {
    fail(`public/peter-office.jpg hash ${hash} does not match the approved About portrait.`);
  }
}

if (!css.includes("box-shadow") || !css.includes("border: 1px solid var(--line-strong)")) {
  fail("Portrait frame is missing its border or shadow.");
}

const dist = join(root, "dist");
if (existsSync(dist)) {
  const distHtml = read(join(dist, "index.html"));
  if (/noindex|nofollow/i.test(distHtml)) {
    fail("Built index.html still has a noindex or nofollow directive.");
  }
  const publishedHtmlPath = join(root, "index.html");
  if (existsSync(publishedHtmlPath)) {
    const publishedHtml = read(publishedHtmlPath);
    if (/noindex|nofollow/i.test(publishedHtml)) {
      fail("Published index.html still has a noindex or nofollow directive.");
    }
    scanForbidden("Published index.html", publishedHtml);
  }
  if (!distHtml.includes("peter.jpg")) {
    fail("Built index.html does not reference peter.jpg.");
  }
  const assets = join(dist, "assets");
  const js = readdirSync(assets)
    .filter((name) => name.endsWith(".js"))
    .map((name) => read(join(assets, name)))
    .join("\n");
  if (!js.includes("Peter Madubueze") || !js.includes("No sponsorship required")) {
    fail("Built bundle is missing the hero identity.");
  }
  if (
    !js.includes("https://github.com/Peter-Madubueze/aws-terraform-project") ||
    !js.includes("https://github.com/Peter-Madubueze/serverless-web-scraping") ||
    !js.includes("https://github.com/Peter-Madubueze/genai-rag-demo") ||
    !js.includes("https://github.com/Peter-Madubueze/cloud-security-monitoring-dashboard") ||
    !js.includes("https://github.com/Peter-Madubueze/AWS-3-tier-web-application")
  ) {
    fail("Built bundle is missing one or more public GitHub project links.");
  }
  if (!js.includes("#/articles/") || !js.includes("Product Management & Product Owner Portfolio") || !js.includes("cpp-mastermind")) {
    fail("Built bundle is missing on-site articles or the product portfolio.");
  }
  if (
    !js.includes("Executive Portfolio Decks") ||
    !js.includes("documents/product-owner-ai-pm-portfolio-deck.pdf") ||
    !js.includes("documents/ai-business-strategist-portfolio-deck.pdf")
  ) {
    fail("Built bundle is missing the executive portfolio decks.");
  }
  if (!js.includes("cloudformation/template.yaml") || !js.includes("cfn-lint")) {
    fail("Built bundle is missing the CloudFormation template facts for the 3-tier article.");
  }
  scanForbidden("Built bundle", js);
  scanForbidden("Built index.html", distHtml);
  if (!existsSync(join(dist, "peter.jpg"))) {
    fail("dist/peter.jpg was not copied into the static build.");
  }
  if (!existsSync(join(dist, "peter-office.jpg"))) {
    fail("dist/peter-office.jpg was not copied into the static build.");
  }
  for (const name of requiredPublicFiles) {
    if (!existsSync(join(dist, name))) {
      fail(`dist/${name} was not copied into the static build.`);
    }
  }
  if (existsSync(join(root, "index.html")) && !existsSync(join(root, "peter-office.jpg"))) {
    fail("Published root is missing peter-office.jpg.");
  }
}

if (failures.length > 0) {
  console.error(failures.map((item) => `- ${item}`).join("\n"));
  process.exit(1);
}

console.log("Fact check passed.");
