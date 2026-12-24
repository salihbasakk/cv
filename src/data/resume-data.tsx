import { ConsultlyLogo } from "@/images/logos";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Salih Başak",
  initials: "SB",
  location: "Istanbul, Turkey",
  locationLink: "https://www.google.com/maps/place/Istanbul",
  about:
    "Senior Product Engineer building agentic AI systems, Model Context Protocol (MCP) tooling, and scalable products.",
  summary: (
    <>
      Senior Product Engineer with 8+ years of hands-on production experience
      designing and operating high-traffic digital products across global
      telecommunications, recruitment, and travel. Currently focused on
      agentic AI workflows, Model Context Protocol (MCP) servers, context
      engineering, tool-calling interfaces, and production evaluation systems.
      Experienced across distributed, event-driven, microservice, and
      serverless architectures—combining deep systems reliability with
      AI-native product engineering to ship dependable software at scale.
    </>
  ),
  avatarUrl: "https://avatars.githubusercontent.com/u/41720222?v=4",
  personalWebsiteUrl: "https://www.salihb.dev",
  contact: {
    email: "salih@salihb.dev",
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
      school: "Yildiz Technical University",
      degree: "Bachelor's Degree in Mathematical Engineering",
      start: "2014",
      end: "2019",
    },
  ],
  work: [
    {
      company: "eSIM io (Teknasyon)",
      link: "https://esim.io",
      badges: [
        "On-site",
        "Agentic AI",
        "MCP",
        "Distributed Systems",
        "API Orchestration",
      ],
      title: "Senior Product Engineer",
      logo: ConsultlyLogo,
      start: "2023",
      end: null,
      description: (
        <>
          Building core platform architecture and AI-native engineering
          workflows for eSIM io (Teknasyon), a global eSIM connectivity platform
          serving individual consumers and enterprise clients worldwide.
          <br></br>
          <ul className="list-inside list-disc">
            <li>
              Designing and shipping agentic AI workflows, custom Model Context
              Protocol (MCP) servers, agent plugins, and automated review
              tooling to accelerate product delivery and operational reliability.
            </li>
            <li>
              Architecting scalable core services for dynamic eSIM profile
              provisioning, activation, and real-time subscription lifecycle
              management.
            </li>
            <li>
              Building resilient API orchestration layers with global telecom
              operators and SIM providers for live package retrieval, pricing
              updates, and fault-tolerant integrations.
            </li>
            <li>
              Engineering high-throughput data modeling, multi-tier caching, and
              asynchronous processing to keep latency low under peak traffic.
            </li>
            <li>
              Maintaining strict OpenAPI contracts, automated CI quality gates,
              and production observability across services and agentic tools.
            </li>
          </ul>
        </>
      ),
    },
    {
      company: "24 Saatte İş",
      link: "https://24saatteis.com",
      badges: ["On-site", "PHP", "Symfony", "Nest.js", "TypeScript"],
      title: "Software Developer",
      logo: ConsultlyLogo,
      start: "2021",
      end: "2023",
      description: (
        <>
          Bonded (24 Saatte İş) is a mobile application that connects employers
          and job seekers and its tech stack includes PHP, Symfony, TypeScript,
          NestJs, MySQL, MongoDB, Elasticsearch, React, React Native and AWS.
          <ul className="list-inside list-disc">
            <li>
              Migrating PHP (Symfony) to Typescript (NestJS) microservices
              architecture.
            </li>
            <li>
              Implementing an event-driven architecture through SQS integration.
            </li>
            <li>
              Devising intelligent algorithms for job posting-employee matching
              using Elasticsearch.
            </li>
            <li>
              Establishing JWT authentication for microservices across AWS API
              Gateway. Integrating third-party libraries for NestJS projects,
              such as Firebase, Twilio, WhatsApp, Stripe and Iyzico.
              Orchestrating TDD with Cucumber and Jest.
            </li>
          </ul>
        </>
      ),
    },
    {
      company: "Wingie Enuygun Group",
      link: "https://enuygun.com",
      badges: ["On-site", "PHP", "Symfony", "MySQL", "RabbitMQ"],
      title: "Software Developer",
      logo: ConsultlyLogo,
      start: "2018",
      end: "2021",
      description: (
        <>
          <ul className="list-inside list-disc">
            <li>
              Active role as a software developer with main focus on PHP with
              Symfony, MySQL, Redis, Memcached, RabbitMQ, Varnish and
              Elasticsearch technology.
            </li>
            <li>
              Worked extensively on the design of various features for the bus
              tickets.
            </li>
            <li>
              Experience in performance improvements in receiving multiple
              provider results, development of new APIs for features or mobile
              application needs and payment gateway integrations.
            </li>
          </ul>
        </>
      ),
    },
  ],
  skills: [
    "Agentic AI",
    "AI Agents",
    "Model Context Protocol (MCP)",
    "Context Engineering",
    "Tool Calling",
    "Agent Skills & Plugins",
    "RAG",
    "AI Evals",
    "Human-in-the-Loop",
    "Distributed Systems",
    "API Orchestration",
    "Event-Driven Architecture",
    "Docker",
    "Kubernetes",
    "AWS",
    "GCP",
    "Grafana",
  ],
  projects: [
    {
      title: "a11y-check-mcp",
      techStack: [
        "Open Source",
        "MCP Server",
        "Playwright",
        "WCAG 2.1",
        "SEO Audit",
        "CI / CLI",
      ],
      description:
        "Open-source Model Context Protocol (MCP) server & CI CLI with 9 focused tools auditing live URLs and localhost dev servers for WCAG 2.1 AA/AAA accessibility, keyboard traps, SEO, Core Web Vitals, and broken links—returning exact CSS selectors and HTML snippets for AI code-patching.",
      link: {
        label: "github.com/salihbasakk/a11y-check-mcp",
        href: "https://github.com/salihbasakk/a11y-check-mcp",
      },
    },
    {
      title: "AI Podcast & Audio Reader",
      techStack: [
        "AI Product",
        "Multi-Speaker TTS",
        "Gemini AI",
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
