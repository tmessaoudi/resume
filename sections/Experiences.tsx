import type { JSX } from "preact";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/Card.tsx";
import { Badge } from "../components/Badge.tsx";
import { CalendarDays, MapPin } from "../components/LucideIcons.ts";
import {
  DockerIcon,
  FastApiIcon,
  JavaIcon,
  KubernetesIcon,
  MongoIcon,
  NodeJsIcon,
  PostgreSQLIcon,
  PythonIcon,
  RabbitMQIcon,
  ReactIcon,
  RedisIcon,
  SpringIcon,
  TailwindcssIcon,
  TypeScriptIcon,
} from "../components/SVGIcons.tsx";

type Experience = {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string;
  achievements: { title?: string; items: string[] }[];
  technologies: { icon?: JSX.Element; label: string }[];
};

export function Experiences() {
  const experiences: Experience[] = [
    {
      title: "Software Engineer",
      company: "Chipiron",
      location: "Remote",
      period: "2026 - Present",
      description:
        "Medtech building an ultra-low-field MRI scanner for breast imaging. Building the operator web application, from exam workflow to medical image viewing.",
      achievements: [
        {
          title: "🖥️ MRI Operator Web Application",
          items: [
            "Built the operator app from scratch, covering the full exam workflow from protocol setup to image review",
            "Delivered real-time scan control in the browser: live acquisition progress and in-app abort",
            "Drag-and-drop protocol building and step-based exam execution",
            "Designed a dynamic form engine for acquisition parameters (JSON Schema), with field-level server validation",
          ],
        },
        {
          title: "🩻 DICOM & RIS/PACS Integration",
          items: [
            "Integrated DICOM storage in an Orthanc PACS, an authenticated DICOMweb proxy and a multi-series Cornerstone.js viewer",
            "Imported RIS orders as planned exams via DICOM Modality Worklist, with patient data carried into DICOM files",
            "Sent acquired series to hospital PACS, with patient search and patient data erasure",
          ],
        },
        {
          title: "🔐 Access Control & Quality",
          items: [
            "Implemented authentication and role-based access control in a FastAPI service",
            "Introduced automated front-end testing (Vitest, MSW, Playwright) and API types generated from OpenAPI",
          ],
        },
      ],
      technologies: [
        { icon: <TypeScriptIcon />, label: "TypeScript" },
        { icon: <ReactIcon />, label: "React" },
        { icon: <TailwindcssIcon />, label: "Tailwind CSS" },
        { icon: <PythonIcon />, label: "Python" },
        { icon: <FastApiIcon />, label: "FastAPI" },
        { icon: <PostgreSQLIcon />, label: "PostgreSQL" },
        { icon: <DockerIcon />, label: "Docker" },
        { icon: <RabbitMQIcon />, label: "RabbitMQ" },
        { label: "DICOM" },
        { label: "Orthanc" },
      ],
    },
    {
      title: "Full Stack Engineer",
      company: "Qynapse",
      location: "Remote",
      period: "2020 - 2025",
      description:
        "Healthcare technology company in neuroimaging and AI. Led full-stack development of a medical imaging platform, with a focus on DICOM, performance and scalable infrastructure.",
      achievements: [
        {
          title: "🧠 Medical Imaging Web Platform",
          items: [
            "Led the end-to-end rebuild of a neuroimaging web app, from React UI to FastAPI backend and Kubernetes pipelines",
            "Cut brain MRI loading times over DICOMweb by up to 70%, from database lookup to in-browser display of high-resolution images",
            "Delivered a new admin panel, interactive data visualizations and a robust MRI viewer",
            "Added segmentation correction, lesion tracking, 3D rendering, oblique views and multi-modality support",
          ],
        },
        {
          title: "🧬 Reporting & Domain Tools",
          items: [
            "Rebuilt the clinical report generator (Jinja2 + Puppeteer), with templates per language and disease (Alzheimer's, dementia, MS)",
            "Created a normative imaging metrics library and a 3D brain mesh microservice for structural MRI",
          ],
        },
        {
          title: "📦 Scalable Infrastructure",
          items: [
            "Helped turn the academic BrainVisa platform into a scalable Kubernetes pipeline",
            "Reworked or created multiple pipeline microservices",
          ],
        },
        {
          title: "🏥 Interoperability",
          items: [
            "Main developer of the DICOM (DIMSE) agent deployed at customer sites, including its routing logic and detailed logging",
            "Built an outbound HL7 v2 interface reporting pipeline status and health metrics to hospital systems",
            "Contributed to the FHIR API, backed by an Aidbox FHIR database",
          ],
        },
      ],
      technologies: [
        { icon: <TypeScriptIcon />, label: "TypeScript" },
        { icon: <ReactIcon />, label: "React" },
        { icon: <TailwindcssIcon />, label: "Tailwind CSS" },
        { icon: <PythonIcon />, label: "Python" },
        { icon: <FastApiIcon />, label: "FastAPI" },
        { icon: <PostgreSQLIcon />, label: "PostgreSQL" },
        { icon: <RedisIcon />, label: "Redis" },
        { icon: <KubernetesIcon />, label: "Kubernetes" },
        { icon: <DockerIcon />, label: "Docker" },
        { label: "DICOM" },
        { label: "HL7 v2" },
        { label: "FHIR" },
      ],
    },
    {
      title: "Full Stack Engineer",
      company: "Alter Solutions",
      location: "Paris, FR",
      period: "2017 - 2020",
      description:
        "Consulting and IT services company. Built 5+ production applications from scratch for clients, from conception to deployment.",
      achievements: [
        {
          items: [
            "IRT System X: built a central dashboard for research project web services",
            "SFR Altice: moved the customer-service CRM to microservices, with email and SMS notifications",
            "Thales: built a local web app to visualize military inventory data from Excel files",
            "PSA: built a backend service to parse raw automotive files",
          ],
        },
      ],
      technologies: [
        { icon: <TypeScriptIcon />, label: "TypeScript" },
        { icon: <ReactIcon />, label: "React" },
        { icon: <TailwindcssIcon />, label: "Tailwind CSS" },
        { icon: <NodeJsIcon />, label: "Node.js" },
        { icon: <JavaIcon />, label: "Java" },
        { icon: <SpringIcon />, label: "Spring" },
        { icon: <PostgreSQLIcon />, label: "PostgreSQL" },
        { icon: <MongoIcon />, label: "MongoDB" },
      ],
    },
  ];

  return (
    <section
      id="experiences"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My journey in software development, building solutions and growing with amazing teams.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="overflow-hidden">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl">{exp.title}</CardTitle>
                    <CardDescription className="text-lg font-medium text-foreground">
                      {exp.company}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col sm:items-end gap-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CalendarDays className="h-4 w-4" />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{exp.description}</p>

                <div className="mb-4">
                  <h4 className="font-medium mb-2">Key Achievements:</h4>
                  <div className="space-y-3">
                    {exp.achievements.map((group, groupIndex) => (
                      <div key={groupIndex}>
                        {group.title && <p className="text-sm font-medium mb-1">{group.title}</p>}
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          {group.items.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech.label} variant="outline">
                        {tech.icon} {tech.label}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
