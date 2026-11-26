import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/Card.tsx";
import type { JSX } from "preact";
import { Badge } from "../components/Badge.tsx";
import {
  GitHubIcon,
  HonoIcon,
  NodeJsIcon,
  ReactIcon,
  SqliteIcon,
  TypeScriptIcon,
  WebsiteIcon,
  ZigIcon,
} from "../components/SVGIcons.tsx";

type Project = {
  title: string;
  description: string;
  technologies: { icon: JSX.Element; label: string }[];
  githubUrl?: string;
  liveUrl?: string;
};

export function SideProjects() {
  const projects: Project[] = [
    {
      title: "Project 'LOM'",
      description: "A persistent strategy/city-builder browser game",
      technologies: [
        { icon: <TypeScriptIcon />, label: "TypeScript" },
        { icon: <ReactIcon />, label: "React" },
        { icon: <HonoIcon />, label: "Hono" },
        { icon: <NodeJsIcon />, label: "Node.js" },
        { icon: <SqliteIcon />, label: "SQLite" },
      ],
      githubUrl: "https://github.com/tmessaoudi/lom-legacy",
    },
    {
      title: "Project 'KIB'",
      description: "A 2D total-war like multiplayer game",
      technologies: [{ icon: <ZigIcon />, label: "Zig" }],
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Side Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Personal projects I've built to explore new technologies and solve interesting problems.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8">Featured Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                  </div>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech.label} variant="outline">
                        {tech.icon} {tech.label}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank">
                        <GitHubIcon className="h-4 w-4 mr-2" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank">
                        <WebsiteIcon className="h-4 w-4 mr-2" />
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
