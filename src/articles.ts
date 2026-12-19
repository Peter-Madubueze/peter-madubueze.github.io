import portfolioSite from "./articles/01-portfolio-site.md?raw";
import cppMastermind from "./articles/02-cpp-mastermind.md?raw";
import apexquantOnline from "./articles/03-apexquant-online.md?raw";
import oilAndGasClient from "./articles/04-oil-and-gas-client-ai-customer-representative.md?raw";
import awsThreeTier from "./articles/05-aws-3-tier-web-application.md?raw";
import awsTerraform from "./articles/06-aws-terraform-project.md?raw";
import serverlessScraping from "./articles/07-serverless-web-scraping.md?raw";
import genaiRagDemo from "./articles/08-genai-rag-demo.md?raw";
import cloudSecurityDashboard from "./articles/09-cloud-security-monitoring-dashboard.md?raw";

export type ArticleImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Article = {
  slug: string;
  title: string;
  summary: string;
  source: string;
  images: readonly ArticleImage[];
};

export const articles: readonly Article[] = [
  {
    slug: "portfolio-site",
    title: "Building a Fact-Checked Technical Portfolio on GitHub Pages",
    summary:
      "Why I treated my personal portfolio like a production product, with a clean React stack and an automated fact-check script.",
    source: portfolioSite,
    images: [
      {
        src: "screenshots/01-portfolio-site.png",
        alt: "Peter Madubueze portfolio homepage with hero, portrait, and About section",
        caption: "Peter Madubueze's portfolio site.",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "cpp-mastermind",
    title: "How I Built CPP Mastermind: Grounding an AI Study Platform for Working Security Professionals",
    summary:
      "Taking an ASIS CPP exam prep platform from concept to over 3,000 registered users using retrieval-augmented generation and iterative product design.",
    source: cppMastermind,
    images: [
      {
        src: "screenshots/02-cpp-mastermind-dashboard.png",
        alt: "CPP Mastermind dashboard showing 5,000 flashcards, 1,437 exam questions, and 75 learning modules",
        caption:
          "CPP Mastermind dashboard with 5,000 flashcards, 1,437 exam questions, and 75 learning modules.",
        width: 1920,
        height: 1072,
      },
      {
        src: "screenshots/02-cpp-mastermind-ai-tutor.png",
        alt: "CPP Mastermind AI Tutor, the ASIS CPP Super Agent",
        caption: "CPP Mastermind AI Tutor, the ASIS CPP Super Agent.",
        width: 1920,
        height: 1072,
      },
    ],
  },
  {
    slug: "apexquant-online",
    title: "Designing ApexQuant Online: Pairing Foundation AI Models with Economics-Informed Market Analysis",
    summary:
      "Building an AI-assisted financial intelligence platform that bridges global and Nigerian markets.",
    source: apexquantOnline,
    images: [],
  },
  {
    slug: "oil-and-gas-client-ai-customer-representative",
    title: "Implementing a Company-Grounded AI Customer Representative for an Oil and Gas Client",
    summary:
      "How grounding an AI assistant in approved company information creates more consistent access to business and service details.",
    source: oilAndGasClient,
    images: [],
  },
  {
    slug: "aws-3-tier-web-application",
    title: "Designing a Highly Available Multi-AZ 3-Tier Web Application on AWS",
    summary:
      "Architecture documentation and a locally validated CloudFormation template for a resilient multi-AZ AWS web application.",
    source: awsThreeTier,
    images: [
      {
        src: "screenshots/05-aws-3-tier-architecture-overview.png",
        alt: "Architecture overview of the highly available, multi-AZ 3-tier AWS design",
        caption: "Architecture overview of the highly available, multi-AZ 3-tier AWS design.",
        width: 1440,
        height: 1204,
      },
    ],
  },
  {
    slug: "aws-terraform-project",
    title: "Building a Modular 3-Tier AWS Stack with Terraform",
    summary:
      "How I structured a clean, secret-free Infrastructure as Code starter covering VPC networking, ALB, private EC2 compute, and RDS MySQL.",
    source: awsTerraform,
    images: [
      {
        src: "screenshots/06-aws-terraform-architecture-overview.png",
        alt: "Architecture overview of the modular Terraform 3-tier AWS stack",
        caption:
          "Modular Terraform for a 3-tier AWS stack: public ALB, private EC2 application tier, and isolated RDS MySQL with Secrets Manager credentials.",
        width: 1440,
        height: 1225,
      },
    ],
  },
  {
    slug: "serverless-web-scraping",
    title: "Designing a Guardrailed Serverless Web Scraper on AWS Lambda and SAM",
    summary:
      "Building a Python 3.12 Lambda pipeline that scrapes a practice catalogue, enforces host allowlists, and writes structured JSON to S3.",
    source: serverlessScraping,
    images: [
      {
        src: "screenshots/07-serverless-web-scraping-architecture-overview.png",
        alt: "Architecture overview of the serverless web scraping pipeline",
        caption:
          "Event-driven serverless scraper: EventBridge schedule, Python 3.12 Lambda with guardrails, and private S3 output.",
        width: 1440,
        height: 1204,
      },
    ],
  },
  {
    slug: "genai-rag-demo",
    title: "Building a Transparent Python RAG Demo with Grounded, Cited Answers",
    summary:
      "A local Python retrieval-augmented generation demo that answers questions over a sample document set and shows the passages behind each answer.",
    source: genaiRagDemo,
    images: [
      {
        src: "screenshots/08-genai-rag-demo-local-app.png",
        alt: "RAG Study Demo running locally with a grounded cited answer and retrieved source chunks",
        caption:
          'The RAG Study Demo running locally: a grounded, cited answer to "How does least privilege support a security management program?" with the retrieved source chunks and BM25 scores.',
        width: 1440,
        height: 1808,
      },
    ],
  },
  {
    slug: "cloud-security-monitoring-dashboard",
    title: "Checking AWS for Public S3 Buckets and Open Security Groups",
    summary:
      "A read-only AWS security monitoring starter that checks for two common exposure risks and presents the findings in a local dashboard.",
    source: cloudSecurityDashboard,
    images: [
      {
        src: "screenshots/09-cloud-security-monitoring-dashboard-local-demo-mode.png",
        alt: "AWS Defensive Security Monitor dashboard running locally in demo mode with sample data",
        caption:
          "The AWS Defensive Security Monitor dashboard running locally in demo mode with sample data, showing severity-ranked findings for S3 public exposure and security group ingress.",
        width: 1440,
        height: 900,
      },
    ],
  },
];

export function articleHref(slug: string) {
  return `#/articles/${slug}`;
}

export function readingTimeMinutes(source: string) {
  const words = source.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(4, Math.round(words / 200));
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
