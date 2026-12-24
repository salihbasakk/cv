import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { RESUME_DATA } from "@/data/resume-data";

type Project = (typeof RESUME_DATA)["projects"][number];

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden border p-3">
      <CardHeader>
        <div className="space-y-1">
          <CardTitle className="text-base">
            {project.link ? (
              <a
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                {project.title}{" "}
                <span
                  className="size-1 rounded-full bg-green-500"
                  aria-hidden="true"
                />
              </a>
            ) : (
              project.title
            )}
          </CardTitle>
          <div className="hidden font-mono text-xs underline print:visible">
            {project.link?.href
              .replace("https://", "")
              .replace("www.", "")
              .replace("/", "")}
          </div>
          <CardDescription className="font-mono text-xs print:text-[10px]">
            {project.description}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="mt-auto flex">
        <div className="mt-2 flex flex-wrap gap-1">
          {project.techStack.map((tag) => (
            <Badge
              className="px-1 py-0 text-[10px] print:px-1 print:py-0.5 print:text-[8px] print:leading-tight"
              variant="secondary"
              key={tag}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

interface ProjectsProps {
  projects: readonly Project[];
}

export function Projects({ projects }: ProjectsProps) {
  if (!projects.length) return null;

  return (
    <Section className="print-force-new-page scroll-mb-16 print:space-y-4">
      <h2 className="text-xl font-bold" id="projects-section">
        Selected Work
      </h2>
      <div
        className="-mx-3 grid grid-cols-1 gap-3 print:grid-cols-2 print:gap-2 md:grid-cols-2"
        role="feed"
        aria-labelledby="projects-section"
      >
        {projects.map((project) => (
          <article key={project.title} className="h-full">
            <ProjectCard project={project} />
          </article>
        ))}
      </div>
    </Section>
  );
}
