import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const srcDir = join(root, "src");
const failures = [];

function fail(message) {
  failures.push(message);
}

function read(path) {
  return readFileSync(path, "utf8");
}

const files = ["content.ts", "App.tsx", "styles.css", "main.tsx"].map((name) =>
  read(join(srcDir, name)),
);
const content = files[0];
const app = files[1];
const css = files[2];
const combined = files.join("\n");
const indexHtml = read(join(root, "src", "index.html"));
const readme = read(join(root, "README.md"));

const forbidden = [
  { pattern: /green\s*card/i, label: "green card" },
  { pattern: /citizen/i, label: "citizen" },
  { pattern: /permanent resident/i, label: "permanent resident" },
  { pattern: /nationality/i, label: "nationality" },
  { pattern: /NEITI/i, label: "NEITI" },
  { pattern: /\bDSS\b/, label: "DSS" },
];

for (const rule of forbidden) {
  if (rule.pattern.test(combined) || rule.pattern.test(indexHtml)) {
    fail(`Forbidden wording present: ${rule.label}`);
  }
}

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
  "Defensive read-only AWS security checks for public S3 buckets and open EC2 security groups, with a Lambda handler, SAM template, local mock-mode dashboard, and unit tests.",
  "Architecture README documenting a planned 3-tier AWS web application design (architecture documentation only; no CloudFormation template included).",
  "Work-in-progress prototype for a serverless AWS ETL pipeline using Lambda, S3, and DynamoDB.",
  "Lambda function triggered by S3 uploads. It notifies an operator through SNS when an object is larger than 10GB.",
];

for (const phrase of required) {
  if (!combined.includes(phrase)) {
    fail(`Missing required fact: ${phrase}`);
  }
}

if (/azure/i.test(content) || /azure/i.test(app) || /azure/i.test(readme)) {
  fail("Microsoft Azure must not appear in the portfolio copy.");
}

if (
  content.includes(
    "CloudFormation template for a highly available, scalable 3-tier web application on AWS",
  )
) {
  fail("AWS-3-tier-web-application must not be described as including a CloudFormation template.");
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

for (const rule of forbidden) {
  if (rule.pattern.test(readme)) {
    fail(`README.md contains forbidden wording: ${rule.label}`);
  }
}

if (/noindex|nofollow/i.test(indexHtml)) {
  fail("index.html must not include a noindex or nofollow robots directive on the public site.");
}

const withoutAuth = combined.replaceAll("No sponsorship required", "");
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
    if (/azure/i.test(publishedHtml)) {
      fail("Published index.html mentions Azure.");
    }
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
  if (
    js.includes(
      "CloudFormation template for a highly available, scalable 3-tier web application on AWS",
    )
  ) {
    fail("Built bundle still describes AWS-3-tier-web-application as a CloudFormation template.");
  }
  if (/azure/i.test(js)) {
    fail("Built bundle still mentions Azure.");
  }
  for (const rule of forbidden) {
    if (rule.pattern.test(js) || rule.pattern.test(distHtml)) {
      fail(`Built output contains forbidden wording: ${rule.label}`);
    }
  }
  if (!existsSync(join(dist, "peter.jpg"))) {
    fail("dist/peter.jpg was not copied into the static build.");
  }
  if (!existsSync(join(dist, "peter-office.jpg"))) {
    fail("dist/peter-office.jpg was not copied into the static build.");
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
