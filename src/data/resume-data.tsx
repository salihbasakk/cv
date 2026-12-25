import { ConsultlyLogo } from "@/images/logos";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Salih Başak",
  initials: "SB",
  location: "Istanbul, Türkiye",
  locationLink: "https://www.google.com/maps/place/Istanbul",
  about:
    "Senior Product Engineer | Agentic AI Systems, MCP Tooling & Distributed Backend",
  summary: (
    <>
      Senior Product Engineer with 8+ years of production experience designing
      and operating high-traffic digital products across global travel,
      telecommunications, and recruitment. Specializes in scalable backend
      architectures (PHP/Symfony, distributed systems, microservices,
      event-driven APIs) while pioneering AI-native engineering—building agentic
      AI workflows, custom Model Context Protocol (MCP) servers, context
      engineering pipelines, tool-calling interfaces, and production evaluation
      systems. Combines deep systems reliability on AWS and GCP with modern
      AI-assisted development to ship dependable software at scale.
    </>
  ),
  avatarUrl: "https://avatars.githubusercontent.com/u/41720222?v=4",
  personalWebsiteUrl: "https://www.salihb.dev",
  contact: {
    email: "salihbasakk@gmail.com",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/salihbasakk",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/salihbasakk",
        icon: LinkedInIcon,
      },
      {
        name: "X",
        url: "https://x.com/salihbasakk",
        icon: XIcon,
      },
    ],
  },
  education: [
    {
      school: "Yıldız Technical University",
      degree: "BSc in Mathematical Engineering",
      start: "2014",
      end: "2019",
    },
  ],
  work: [
    {
      company: "eSIM io (Teknasyon)",
      link: "https://esim.io",
      badges: ["Hybrid", "Agentic AI", "MCP", "PHP/Symfony", "FrankenPHP"],
      title: "Senior Product Engineer",
      logo: ConsultlyLogo,
      start: "Jun 2023",
      end: null,
      description: (
        <>
          Architecting core platform services and AI-native engineering
          workflows for a global eSIM connectivity platform serving individual
          consumers and enterprise clients worldwide.
          <br></br>
          <ul className="list-inside list-disc">
            <li>
              Designing and shipping agentic AI workflows, custom Model Context
              Protocol (MCP) servers, agent plugins, and automated review
              tooling (including Claude-driven processes) to accelerate feature
              delivery, test generation, refactoring, and operational
              reliability.
            </li>
            <li>
              Building scalable backend services for dynamic eSIM profile
              provisioning, activation, and real-time subscription lifecycle
              management.
            </li>
            <li>
              Engineering resilient API orchestration layers with global telecom
              operators and SIM providers for live package retrieval, pricing
              updates, and fault-tolerant integrations.
            </li>
            <li>
              Improving runtime throughput and latency under peak traffic via
              modern Symfony architecture, asynchronous processing (FrankenPHP),
              high-volume data modeling (MySQL, MongoDB), and multi-tier Redis
              caching.
            </li>
            <li>
              Maintaining strict OpenAPI (Swagger) contracts, automated CI
              quality gates (PHPUnit), and production observability across
              services and agentic tools.
            </li>
          </ul>
        </>
      ),
    },
    {
      company: "24 Saatte İş (Bonded)",
      link: "https://24saatteis.com",
      badges: ["Remote", "PHP", "Symfony", "TypeScript", "NestJS"],
      title: "Software Engineer",
      logo: ConsultlyLogo,
      start: "Aug 2021",
      end: "Jun 2023",
      description: (
        <>
          <ul className="list-inside list-disc">
            <li>
              Led the migration of a monolithic PHP (Symfony) application to a
              distributed TypeScript (NestJS) microservices architecture for a
              mobile recruitment platform.
            </li>
            <li>
              Designed event-driven communication pipelines using AWS SQS to
              decouple core services and improve system resilience.
            </li>
            <li>
              Devised Elasticsearch-based matching algorithms to optimize
              real-time job posting and candidate alignment.
            </li>
            <li>
              Established JWT authentication across microservices via AWS API
              Gateway and integrated third-party platforms including Firebase,
              Twilio, WhatsApp, Stripe, and Iyzico.
            </li>
            <li>
              Orchestrated Test-Driven Development (TDD) practices utilizing
              Cucumber and Jest.
            </li>
          </ul>
        </>
      ),
    },
    {
      company: "Wingie Enuygun Group",
      link: "https://enuygun.com",
      badges: ["On-site", "PHP", "Symfony", "MySQL", "RabbitMQ"],
      title: "Software Engineer",
      logo: ConsultlyLogo,
      start: "Jul 2018",
      end: "Aug 2021",
      description: (
        <>
          <ul className="list-inside list-disc">
            <li>
              Engineered core backend systems for high-traffic travel platforms
              using PHP (Symfony), MySQL, Redis, Memcached, RabbitMQ, Varnish,
              and Elasticsearch.
            </li>
            <li>
              Developed and scaled core product features for bus ticket booking
              flows under heavy concurrent traffic.
            </li>
            <li>
              Optimized performance for multi-provider data aggregation engines
              to significantly reduce response times.
            </li>
            <li>
              Integrated payment gateways and external travel APIs, built
              RESTful APIs for mobile applications, and launched a scalable user
              comment and review system.
            </li>
          </ul>
        </>
      ),
    },
  ],
  skills: [
    "AI Agents",
    "Model Context Protocol (MCP)",
    "Context Engineering",
    "Tool Calling",
    "Agent Skills & Plugins",
    "AI Evals",
    "Human-in-the-Loop",
    "Claude",
    "PHP (Symfony)",
    "FrankenPHP",
    "Distributed Systems",
    "Microservices",
    "Event-Driven Architecture",
    "API Orchestration",
    "OpenAPI",
    "MySQL",
    "MongoDB",
    "Redis",
    "Memcached",
    "Varnish",
    "Elasticsearch",
    "RabbitMQ",
    "AWS",
    "GCP",
    "Docker",
    "Kubernetes",
    "Grafana",
    "PHPUnit",
    "TDD (Jest, Cucumber)",
    "TypeScript",
    "NestJS",
  ],
  projects: [
    {
      title: "a11y-check-mcp",
      techStack: ["Open Source", "Playwright", "MCP Server", "CI/CLI"],
      description:
        "Model Context Protocol (MCP) server and CI CLI featuring 9 focused tools that audit live URLs and localhost dev servers for WCAG 2.1 AA/AAA accessibility, keyboard traps, SEO, Core Web Vitals, and broken links—returning exact CSS selectors and HTML snippets for AI code-patching.",
      link: {
        label: "github.com/salihbasakk/a11y-check-mcp",
        href: "https://github.com/salihbasakk/a11y-check-mcp",
      },
    },
    {
      title: "AI Podcast & Audio Reader",
      techStack: [
        "Gemini AI",
        "Multi-Speaker TTS",
        "Failover Routing",
        "Client-Side PDF",
      ],
      description:
        "NotebookLM-style two-speaker AI podcast and audiobook studio converting English/Turkish PDFs, articles, and Markdown into multi-speaker episodes and 96 kbps MP3s with Gemini multi-speaker TTS, automatic Edge Neural TTS failover, and auto-chaptering for 100+ page documents.",
      link: {
        label: "text-to-speech-flax-five.vercel.app",
        href: "https://text-to-speech-flax-five.vercel.app",
      },
    },
  ],
} as const;
