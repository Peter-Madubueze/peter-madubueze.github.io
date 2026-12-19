/**
 * Portfolio facts.
 * Source of truth: Peter Madubueze standard resume, plus the public URLs he supplied.
 * Do not add employers, metrics, dates, quotes, or credentials that are not in that resume.
 * The portrait is public/peter.jpg. Replace that one file to swap the headshot.
 */

export const portrait = {
  src: "peter.jpg",
  width: 1024,
  height: 1024,
  alt: "Peter Madubueze, head and shoulders portrait",
} as const;

export const officePortrait = {
  src: "peter-office.jpg",
  width: 864,
  height: 1152,
  alt: "Peter Madubueze standing in a tech office, holding a mug with the Raccoon Networks logo",
} as const;

export const hero = {
  name: "Peter Madubueze",
  location: "New York, NY",
  tagline:
    "AI Product Strategist · Cloud Solutions Architect · Business Development & Digital Transformation",
  authorization: "Authorized to work in the US · No sponsorship required",
} as const;

export const about = [
  "AI product builder and technology strategist who takes products from concept through requirements, iterative implementation, user testing, and launch. As founder of Raccoon Technology Company Limited (Raccoon Networks), Peter bridges commercial outcomes and product discovery with cloud platforms such as AWS, cybersecurity and technology risk, and an MSc in Economics.",
  "He has built two live AI-enabled platforms, including CPP Mastermind (3,000+ registered users) and ApexQuant Online, and implemented an AI customer representative grounded in an oil and gas client's company information.",
] as const;

export type Role = {
  title: string;
  organization?: string;
  dates: string;
  bullets: readonly string[];
  concurrent?: {
    title: string;
    dates: string;
    bullets: readonly string[];
  };
};

export const roles: readonly Role[] = [
  {
    title: "Founder & Chief Technology and Strategy Lead",
    organization: "Raccoon Technology Company Limited (Raccoon Networks)",
    dates: "October 2020 – Present",
    bullets: [
      "Drive business initiatives that support over 100% growth in lead generation and a 20% improvement in lead conversion.",
      "Translate business opportunities into product requirements, user journeys and implementation priorities.",
      "Developed an AI adoption roadmap covering pilot, evaluation, deployment and scaling phases.",
      "Own product execution from concept through iterative development, user testing, refinement and launch.",
      "Use GPT-assisted workflows to structure product backlogs and guide development decisions.",
      "Integrate foundation AI models with product-specific prompts, domain instructions and business logic.",
    ],
    concurrent: {
      title: "Cloud Solutions Architect & Digital Transformation Lead",
      dates: "October 2022 – Present",
      bullets: [
        "Design and implement cloud platforms such as AWS that support digital transformation initiatives for government services.",
        "Contribute to a 34% reduction in cloud expenditure and a 19% reduction in downtime following government service cloud migration.",
        "Apply AWS CloudFormation to reduce manual infrastructure setup time by 60% across cloud deployments.",
        "Develop cloud financial dashboards associated with a 23% improvement in financial oversight and decision-making speed.",
        "Train government IT teams, contributing to a 33% improvement in technical inquiry response times.",
      ],
    },
  },
  {
    title: "Cybersecurity & Technology Risk Analyst",
    organization: "Peefra",
    dates: "June 2016 – September 2020",
    bullets: [
      "Conducted technology risk assessments to identify exposure, document findings and support remediation planning.",
      "Evaluated security controls and tracked mitigation actions to strengthen protection across key systems and processes.",
      "Supported incident-response automation that reduced average resolution time by 40% across recurring security workflows.",
      "Contributed to initiatives that improved security compliance by 30% through stronger control alignment and risk follow-up.",
      "Contributed to security awareness and risk mitigation initiatives that reduced reported incident frequency by 25%, while lowering risk exposure by 50%.",
    ],
  },
  {
    title: "Business Development Manager (Tech Solutions)",
    organization: "Raccoon Technologies Ltd (Freelance)",
    dates: "August 2014 – June 2016",
    bullets: [
      "Identified client technical needs and recommended cloud-based solutions aligned with business objectives.",
      "Supported cloud adoption initiatives, increasing lead conversion by 20%.",
      "Acted as liaison between technical teams and business stakeholders, improving client engagement by 80%.",
    ],
  },
];

export const skillGroups: readonly { title: string; skills: readonly string[] }[] = [
  {
    title: "AI Strategy & Product",
    skills: [
      "AI Use Case Identification",
      "AI Adoption Roadmaps",
      "Business Value Assessment",
      "Product Discovery",
      "Product Requirements Documents (PRDs)",
      "Product Roadmaps",
      "Backlog Prioritization",
      "User Journey Mapping",
      "User Research",
      "User Testing",
    ],
  },
  {
    title: "AI & Generative AI",
    skills: [
      "Generative AI",
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "Prompt Engineering",
      "AI Model Evaluation",
      "AI APIs",
      "Base44 Implementation",
      "GPT-Assisted Workflows",
    ],
  },
  {
    title: "Cloud & Architecture",
    skills: [
      "AWS Cloud Architecture",
      "AWS CloudFormation",
      "Infrastructure as Code (Terraform)",
      "Cloud Migration",
      "Cloud Cost Optimization",
      "Digital Transformation",
    ],
  },
  {
    title: "Security & Governance",
    skills: [
      "Cybersecurity",
      "Technology Risk Assessment",
      "Security Control Evaluation",
      "Incident Response Automation",
      "Responsible AI",
      "AI Risk Assessment",
      "Data Privacy",
    ],
  },
  {
    title: "Delivery & Business Development",
    skills: [
      "Agile/Scrum",
      "Stakeholder Alignment",
      "Stakeholder Training",
      "Cross-functional Collaboration",
      "Business Development",
    ],
  },
];

export type Credential = {
  title: string;
  detail: string;
};

export const certifications: readonly Credential[] = [
  {
    title: "AWS Certified AI Business Strategist",
    detail: "Amazon Web Services · 2026",
  },
  {
    title: "AWS Certified Solutions Architect – Associate",
    detail: "2024",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    detail: "2024",
  },
  {
    title: "Professional Scrum Product Owner I (PSPO I)",
    detail: "Scrum.org",
  },
];

export const education: readonly Credential[] = [
  {
    title: "Master of Science (MSc), Economics",
    detail: "University of Calabar · 2025",
  },
  {
    title: "Bachelor of Science (BSc), Economics",
    detail: "University of Lagos · 2013",
  },
  {
    title: "Master of Business Administration (MBA)",
    detail: "National Open University of Nigeria · In Progress",
  },
];

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  name: string;
  meta: string;
  href?: string;
  summary: readonly string[];
  links: readonly ProjectLink[];
};

export const projects: readonly Project[] = [
  {
    id: "cpp",
    name: "CPP Mastermind",
    meta: "AI-Powered Learning Platform · Launched September 2026",
    href: "https://cppmastermind.com",
    summary: [
      "Built and launched a learning platform for the ASIS Certified Protection Professional (CPP) examination, using retrieval-augmented generation (RAG) with uploaded textbooks and reference materials to ground learning interactions.",
      "Reached more than 3,000 registered users following its September 2026 launch.",
    ],
    links: [
      { label: "Visit CPP Mastermind", href: "https://cppmastermind.com" },
      {
        label: "Read the CPP Mastermind article",
        href: "#/articles/cpp-mastermind",
      },
    ],
  },
  {
    id: "apex",
    name: "ApexQuant Online",
    meta: "AI-Assisted Financial Intelligence",
    href: "https://apexquant.online",
    summary: [
      "Developed an AI-assisted financial intelligence and forecasting platform, integrating foundation models with economics-informed metrics and analytical instructions.",
      "Designed workflows for market analysis, stock forecasting and generative-AI portfolio guidance, refining the product through prompt design and iterative Base44 implementation.",
      "Integrated Flutterwave payment functionality.",
    ],
    links: [{ label: "Visit ApexQuant Online", href: "https://apexquant.online" }],
  },
  {
    id: "oil-gas-client",
    name: "Oil and Gas Client",
    meta: "AI Customer Representative",
    summary: [
      "Developed an AI customer representative designed to respond using company-specific information, supporting more consistent access to business and service information.",
    ],
    links: [],
  },
];

export const writing = {
  profileLabel: "Medium profile",
  profileHref: "https://medium.com/@madubuezepeter03",
  caseStudyLabel: "CPP Mastermind article on Medium",
  caseStudyHref:
    "https://medium.com/@madubuezepeter03/cpp-mastermind-how-i-built-an-ai-powered-study-companion-for-the-asis-cpp-exam-f11fd72c7467",
} as const;

export type Repository = {
  name: string;
  href: string;
  summary?: string;
};

export const repositories: readonly Repository[] = [
  {
    name: "aws-terraform-project",
    href: "https://github.com/Peter-Madubueze/aws-terraform-project",
    summary:
      "Terraform starter configuration for a 3-tier AWS web application architecture (VPC, ALB, compute, RDS).",
  },
  {
    name: "serverless-web-scraping",
    href: "https://github.com/Peter-Madubueze/serverless-web-scraping",
    summary:
      "Serverless Python web scraping service using AWS Lambda and SAM, with local runner and unit tests.",
  },
  {
    name: "genai-rag-demo",
    href: "https://github.com/Peter-Madubueze/genai-rag-demo",
    summary:
      "Python retrieval-augmented generation (RAG) demo with a web interface over a sample document set, local retrieval engine, optional LLM hook, and automated tests.",
  },
  {
    name: "cloud-security-monitoring-dashboard",
    href: "https://github.com/Peter-Madubueze/cloud-security-monitoring-dashboard",
    summary:
      "Defensive read-only AWS security checks for public S3 buckets and open EC2 security groups, with a Lambda handler, SAM template, a local dashboard that runs on sample data, and unit tests.",
  },
  {
    name: "AWS-3-tier-web-application",
    href: "https://github.com/Peter-Madubueze/AWS-3-tier-web-application",
    summary:
      "Architecture documentation and a locally validated AWS CloudFormation template (cloudformation/template.yaml) for a highly available, multi-AZ 3-tier web application on AWS, covering Route 53, CloudFront, an Application Load Balancer, Auto Scaling EC2, ElastiCache, Multi-AZ RDS, and S3. The template was validated locally with cfn-lint and sam validate --lint and has not been deployed to AWS.",
  },
  {
    name: "Serverless-Data-Processing-Pipeline-ETL-",
    href: "https://github.com/Peter-Madubueze/Serverless-Data-Processing-Pipeline-ETL-",
    summary:
      "Serverless ETL pipeline prototype on AWS that extracts files from S3, transforms them with Lambda, and loads the results into DynamoDB.",
  },
  {
    name: "s3-lambda-function-code",
    href: "https://github.com/Peter-Madubueze/s3-lambda-function-code",
    summary:
      "Lambda function triggered by S3 uploads. It notifies an operator through SNS when an object is larger than 10GB.",
  },
];

export const githubProfile = "https://github.com/Peter-Madubueze";

export const contact = {
  location: "New York, NY",
  availability: "Available for on-site work",
  email: "madubuezepeter03@gmail.com",
  linkedin: "https://www.linkedin.com/in/peter-madubueze",
  github: githubProfile,
  medium: writing.profileHref,
} as const;

export const nav = [
  { href: "#about", id: "about", label: "About" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#writing", id: "writing", label: "Writing" },
  { href: "#decks", id: "decks", label: "Decks" },
  { href: "#product", id: "product", label: "Product" },
  { href: "#contact", id: "contact", label: "Contact" },
] as const;
