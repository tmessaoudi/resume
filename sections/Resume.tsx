import { type ComponentChildren, type ComponentType } from "preact";
import {
  BackIcon,
  DockerIcon,
  FastApiIcon,
  FranceFlagIcon,
  GitHubIcon,
  GitIcon,
  HonoIcon,
  JavaIcon,
  JavaScriptIcon,
  KubernetesIcon,
  LinkedinIcon,
  LinuxIcon,
  MailIcon,
  MongoIcon,
  NodeJsIcon,
  PostgreSQLIcon,
  PythonIcon,
  RabbitMQIcon,
  ReactIcon,
  RedisIcon,
  RemixIcon,
  SpringIcon,
  SqliteIcon,
  TailwindcssIcon,
  TanStackIcon,
  TypeScriptIcon,
  UkFlagIcon,
  WebsiteIcon,
} from "../components/SVGIcons.tsx";
import Print from "../islands/Print.tsx";

export type Lang = "en" | "fr";
type Text = Record<Lang, string>;
// deno-lint-ignore no-explicit-any
type Icon = ComponentType<any>;
type Bullet = Text & { icons?: Icon[] };
type Project = { title: Text; icons: Icon[]; bullets: Text[] };
type Job = {
  role: Text;
  period: Text;
  company: string;
  blurb: Text;
  projects?: Project[];
  bullets?: Bullet[];
};

const LABELS = {
  headline: { en: "Full Stack Engineer, Medical Imaging", fr: "Ingénieur Full Stack, imagerie médicale" },
  summary: {
    en:
      "Full-stack engineer with **9 years** of experience, the past six in **medical imaging** software: DICOM pipelines, MRI viewers and an MRI scanner operator app, from the UI down to DICOM and hospital-system integration.",
    fr:
      "Ingénieur full stack, **9 ans** d'expérience dont six dans les logiciels d'**imagerie médicale** : pipelines DICOM, visualiseurs IRM et application opérateur d'un scanner IRM, de l'interface au DICOM et à l'intégration hospitalière.",
  },
  work: { en: "Work Experience", fr: "Expérience professionnelle" },
  skills: { en: "Technical Skills", fr: "Compétences techniques" },
  education: { en: "Education", fr: "Formation" },
  projects: { en: "Projects & Awards", fr: "Projets et distinctions" },
  degree: { en: "Software engineering", fr: "Cursus ingénieur logiciel" },
  semester: {
    en: "// incl. a semester at Chungnam Univ., South Korea",
    fr: "// dont un semestre à l'Univ. de Chungnam, Corée du Sud",
  },
  lom: {
    en: "Persistent strategy/city-builder browser game",
    fr: "Jeu de stratégie et de gestion de ville persistant sur navigateur",
  },
  award: { en: '"Entreprise du Futur" Award', fr: "Prix « Entreprise du Futur »" },
  awardBy: { en: "By Thales, from Challenge Entreprendre", fr: "Décerné par Thales, Challenge Entreprendre" },
};

const PRINT = {
  en: {
    pdf: "/resume-en.pdf",
    filename: "Tarek's Resume",
    downloadLabel: "Download PDF",
    printLabel: "Print",
    otherHref: "/resume/fr",
    otherLabel: "Français",
  },
  fr: {
    pdf: "/resume-fr.pdf",
    filename: "CV Tarek Messaoudi",
    downloadLabel: "Télécharger le PDF",
    printLabel: "Imprimer",
    otherHref: "/resume/en",
    otherLabel: "English",
  },
};

const JOBS: Job[] = [
  {
    role: { en: "Software Engineer", fr: "Ingénieur logiciel" },
    period: { en: "2026 – Present", fr: "2026 – Aujourd'hui" },
    company: "Chipiron",
    blurb: {
      en: "// Medtech building an ultra-low-field MRI scanner for breast imaging",
      fr: "// Medtech : IRM à ultra-bas champ dédiée au sein",
    },
    projects: [
      {
        title: { en: "🖥️ MRI Operator Web Application", fr: "🖥️ Application web opérateur pour IRM" },
        icons: [TypeScriptIcon, ReactIcon, TanStackIcon, TailwindcssIcon],
        bullets: [
          {
            en:
              "Built the operator app from scratch, covering the full exam workflow from protocol setup to image review",
            fr:
              "Application opérateur créée de zéro, couvrant tout le parcours d'examen, du protocole à la revue des images",
          },
          {
            en: "Delivered real-time scan control in the browser: live acquisition progress and in-app abort",
            fr:
              "Contrôle du scan en temps réel depuis le navigateur : suivi de l'acquisition en direct et arrêt depuis l'application",
          },
          {
            en: "Designed a dynamic form engine for MRI acquisition parameters (JSON Schema)",
            fr: "Moteur de formulaires dynamiques pour les paramètres d'acquisition IRM (JSON Schema)",
          },
        ],
      },
      {
        title: { en: "🩻 DICOM & RIS/PACS Integration", fr: "🩻 Intégration DICOM et RIS/PACS" },
        icons: [PythonIcon, FastApiIcon, ReactIcon, DockerIcon, RabbitMQIcon],
        bullets: [
          {
            en: "Integrated DICOM image storage and a medical image viewer (Orthanc, DICOMweb, Cornerstone.js)",
            fr:
              "Intégration du stockage DICOM et d'un visualiseur d'images médicales (Orthanc, DICOMweb, Cornerstone.js)",
          },
          {
            en: "Connected the scanner to hospital RIS and PACS for exam scheduling and image delivery",
            fr:
              "Connexion du scanner aux RIS et PACS hospitaliers pour la planification des examens et l'envoi des images",
          },
        ],
      },
      {
        title: { en: "🔐 Access Control & Quality", fr: "🔐 Contrôle d'accès et qualité" },
        icons: [PythonIcon, FastApiIcon, PostgreSQLIcon],
        bullets: [
          {
            en: "Implemented authentication and role-based access control",
            fr: "Authentification et contrôle d'accès par rôles",
          },
          {
            en: "Set up the front-end testing strategy (Vitest, Playwright) and type-safe API contracts",
            fr: "Mise en place de la stratégie de tests front-end (Vitest, Playwright) et de contrats d'API typés",
          },
        ],
      },
    ],
  },
  {
    role: { en: "Full Stack Engineer", fr: "Ingénieur Full Stack" },
    period: { en: "2020 – 2025", fr: "2020 – 2025" },
    company: "Qynapse",
    blurb: {
      en: "// Healthcare technology company in neuroimaging and AI",
      fr: "// Technologies de santé, neuro-imagerie et IA",
    },
    projects: [
      {
        title: { en: "🧠 Medical Imaging Web Platform", fr: "🧠 Plateforme web d'imagerie médicale" },
        icons: [
          TypeScriptIcon,
          ReactIcon,
          TailwindcssIcon,
          PythonIcon,
          FastApiIcon,
          PostgreSQLIcon,
          RedisIcon,
        ],
        bullets: [
          {
            en: "Led the end-to-end rebuild of a neuroimaging web app: React UI, FastAPI backend, Kubernetes pipelines",
            fr:
              "Pilotage de la refonte d'une application de neuro-imagerie : interface React, back-end FastAPI, pipelines Kubernetes",
          },
          {
            en: "Cut brain MRI loading times over DICOMweb by up to 70%, from database lookup to in-browser display",
            fr:
              "Chargement des IRM cérébrales via DICOMweb jusqu'à 70 % plus rapide, de la base de données à l'affichage",
          },
          {
            en: "Delivered a new admin panel, interactive data visualizations and a robust MRI viewer",
            fr: "Nouveau panneau d'administration, visualisations de données interactives et visualiseur IRM robuste",
          },
          {
            en: "Added advanced imaging features: segmentation correction, lesion tracking, 3D rendering",
            fr: "Fonctionnalités d'imagerie avancées : correction de segmentation, suivi de lésions, rendu 3D",
          },
        ],
      },
      {
        title: { en: "🧬 Reporting & Domain Tools", fr: "🧬 Rapports et outils métier" },
        icons: [PythonIcon, DockerIcon],
        bullets: [
          {
            en: "Rebuilt the clinical report generator, multilingual and disease-specific (Alzheimer's, dementia, MS)",
            fr: "Refonte du générateur de rapports cliniques, multilingue et par pathologie (Alzheimer, démence, SEP)",
          },
          {
            en: "Created a normative imaging metrics library and a 3D brain mesh service",
            fr: "Bibliothèque de métriques d'imagerie normatives et service de maillage 3D du cerveau",
          },
        ],
      },
      {
        title: { en: "📦 Infrastructure & Interoperability", fr: "📦 Infrastructure et interopérabilité" },
        icons: [PythonIcon, DockerIcon, KubernetesIcon],
        bullets: [
          {
            en: "Helped turn the BrainVisa research platform into a scalable Kubernetes pipeline",
            fr: "Contribution au passage de la plateforme de recherche BrainVisa à un pipeline Kubernetes scalable",
          },
          {
            en: "Main developer of the DICOM agent deployed at customer sites",
            fr: "Développeur principal de l'agent DICOM déployé chez les clients",
          },
          {
            en: "Developed an HL7 v2 interface with hospital systems and contributed to the FHIR API",
            fr: "Interface HL7 v2 avec les systèmes hospitaliers et participation à l'API FHIR",
          },
        ],
      },
    ],
  },
  {
    role: { en: "Full Stack Engineer", fr: "Ingénieur Full Stack" },
    period: { en: "2017 – 2020", fr: "2017 – 2020" },
    company: "Alter Solutions",
    blurb: {
      en: "// IT consulting company · 5+ production apps built from scratch",
      fr: "// Conseil en informatique · plus de 5 applications créées de zéro",
    },
    bullets: [
      {
        en: "IRT System X: created a central dashboard for research project web services",
        fr: "IRT System X : tableau de bord central des services web de projets de recherche, créé de zéro",
        icons: [NodeJsIcon, ReactIcon],
      },
      {
        en: "SFR Altice: moved the customer-service CRM to microservices, with email and SMS notifications",
        fr: "SFR Altice : passage du CRM du service client en microservices, avec notifications e-mail et SMS",
        icons: [JavaIcon, ReactIcon],
      },
      {
        en: "PSA: developed a backend service to process raw automotive data files",
        fr: "PSA : service back-end de traitement de fichiers de données automobiles bruts",
        icons: [JavaIcon],
      },
    ],
  },
];

type SkillGroup = { label: Text; items: [Icon | null, string | Text][] };

const TECH_SKILLS: SkillGroup[] = [
  {
    label: { en: "Programming", fr: "Programmation" },
    items: [[TypeScriptIcon, "TypeScript"], [JavaScriptIcon, "JavaScript"], [PythonIcon, "Python"], [JavaIcon, "Java"]],
  },
  {
    label: { en: "Frontend", fr: "Front-end" },
    items: [[ReactIcon, "React"], [TanStackIcon, "TanStack"], [TailwindcssIcon, "Tailwind CSS"], [RemixIcon, "Remix"]],
  },
  {
    label: { en: "Backend", fr: "Back-end" },
    items: [[FastApiIcon, "FastAPI"], [NodeJsIcon, "Node.js"], [HonoIcon, "Hono"], [SpringIcon, "Spring"]],
  },
  {
    label: { en: "Databases", fr: "Bases de données" },
    items: [[PostgreSQLIcon, "PostgreSQL"], [RedisIcon, "Redis"], [SqliteIcon, "SQLite"], [MongoIcon, "MongoDB"]],
  },
  {
    label: { en: "Infrastructure", fr: "Infrastructure" },
    items: [
      [DockerIcon, "Docker"],
      [KubernetesIcon, "Kubernetes"],
      [RabbitMQIcon, "RabbitMQ"],
      [GitIcon, "Git"],
      [LinuxIcon, "Linux"],
    ],
  },
];

const OTHER_SKILLS: SkillGroup[] = [
  {
    label: { en: "Medical Imaging", fr: "Imagerie médicale" },
    items: [
      [null, "DICOM (DICOMweb, DIMSE, Modality Worklist)"],
      [null, "HL7 v2"],
      [null, "FHIR"],
      [null, "RIS/PACS"],
      [null, "Orthanc"],
      [null, "Cornerstone.js"],
    ],
  },
  {
    label: { en: "Regulatory", fr: "Réglementaire" },
    items: [[null, { en: "IEC 62304 (training)", fr: "IEC 62304 (formations)" }], [null, { en: "QMS", fr: "SMQ" }], [
      null,
      { en: "GDPR", fr: "RGPD" },
    ]],
  },
  {
    label: { en: "Languages", fr: "Langues" },
    items: [
      [FranceFlagIcon, { en: "French (fluent)", fr: "Français (courant)" }],
      [UkFlagIcon, { en: "English (fluent)", fr: "Anglais (courant)" }],
    ],
  },
];

function Rich({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/).map((part, index) => index % 2 ? <b key={index}>{part}</b> : part)}</>;
}

function Bullets({ items, lang }: { items: Bullet[]; lang: Lang }) {
  return (
    <ul class="list-disc pl-5">
      {items.map(({ icons, ...item }) => (
        <li key={item.en}>
          {icons
            ? (
              <span class="flex items-center justify-between">
                {item[lang]}
                <span class="flex gap-2">
                  {icons.map((BulletIcon, index) => <BulletIcon key={index} />)}
                </span>
              </span>
            )
            : item[lang]}
        </li>
      ))}
    </ul>
  );
}

function ExternalLink({ href, children }: { href: string; children: ComponentChildren }) {
  return (
    <a
      class="underline decoration-neutral-400 underline-offset-2"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function Dot() {
  return <span class="mx-1.5 text-neutral-600">·</span>;
}

function Section({ title, children }: { title: string; children: ComponentChildren }) {
  return (
    <section class="mt-[13px]">
      <h2 class="mb-1.5 border-b border-blue-700/30 pb-0.5 text-[12px] font-semibold uppercase tracking-wider text-blue-700">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Entry({ name, title, note, period }: { name: string; title: string; note?: string; period: string }) {
  return (
    <p class="flex items-baseline justify-between">
      <span>
        <b class="text-[14px]">{name}</b>
        <Dot />
        {title}
        {note && <span class="ml-2 text-neutral-600">{note}</span>}
      </span>
      <span class="shrink-0 text-[12px]">{period}</span>
    </p>
  );
}

export function Resume({ lang }: { lang: Lang }) {
  return (
    <main class="text-[12.5px] leading-[1.45] flex min-h-screen flex-col items-center justify-center gap-2 bg-gray-200 print:min-h-0">
      <a href="/" className="absolute top-7 left-4 border border-blue-700 rounded-lg">
        <BackIcon className="w-10 h-10" />
      </a>
      <div class="relative m-4 min-h-[297mm] w-[210mm] rounded-md bg-white px-8 py-4 shadow-lg print:m-0 print:min-h-0 print:w-full print:py-0 print:rounded-none print:shadow-none">
        <header class="flex flex-col gap-1">
          <div class="flex items-baseline gap-3">
            <h1 class="text-3xl font-bold">Tarek Messaoudi</h1>
            <p class="text-lg text-blue-700">{LABELS.headline[lang]}</p>
          </div>
          <div class="flex flex-wrap gap-x-5 gap-y-1 text-neutral-600">
            <a
              href="https://tarek.messaoudi.dev"
              class="flex items-center gap-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WebsiteIcon />
              tarek.messaoudi.dev
            </a>
            <a
              href="https://github.com/tmessaoudi"
              class="flex items-center gap-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              github.com/tmessaoudi
            </a>
            <a href="mailto:tarek@messaoudi.dev" class="flex items-center gap-1">
              <MailIcon />
              tarek@messaoudi.dev
            </a>
            <a href="https://www.linkedin.com/in/tmessaoudi" class="flex items-center gap-1">
              <LinkedinIcon />
              /tmessaoudi
            </a>
          </div>
        </header>
        <p class="mt-3 border-l-4 border-blue-700 pl-3 text-[13px]">
          <Rich text={LABELS.summary[lang]} />
        </p>
        <Section title={LABELS.work[lang]}>
          <div class="space-y-3.5">
            {JOBS.map((job) => (
              <div key={job.company}>
                <Entry name={job.company} title={job.role[lang]} note={job.blurb[lang]} period={job.period[lang]} />
                {job.projects?.map((project) => (
                  <div key={project.title.en} class="mt-[5px]">
                    <p class="flex items-center justify-between font-semibold">
                      {project.title[lang]}
                      <span class="flex gap-2">
                        {project.icons.map((ProjectIcon, index) => <ProjectIcon key={index} />)}
                      </span>
                    </p>
                    <Bullets items={project.bullets} lang={lang} />
                  </div>
                ))}
                {job.bullets && (
                  <div class="mt-1">
                    <Bullets items={job.bullets} lang={lang} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>
        <Section title={LABELS.skills[lang]}>
          <div class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-0.5">
            {[...TECH_SKILLS, ...OTHER_SKILLS].map((group, groupIndex) => {
              const gap = groupIndex === TECH_SKILLS.length ? "mt-2" : "";
              const label = (name: string | Text) => typeof name === "string" ? name : name[lang];
              return [
                <span key={`${group.label.en}-label`} class={`font-semibold ${gap}`}>{group.label[lang]}</span>,
                group.items[0][0]
                  ? (
                    <p key={group.label.en} class={`flex flex-wrap gap-x-4 ${gap}`}>
                      {group.items.map(([SkillIcon, name]) => (
                        <span key={label(name)} class="flex items-center gap-1.5">
                          {SkillIcon && <SkillIcon />}
                          {label(name)}
                        </span>
                      ))}
                    </p>
                  )
                  : <p key={group.label.en} class={gap}>{group.items.map(([, name]) => label(name)).join(", ")}</p>,
              ];
            })}
          </div>
        </Section>
        <Section title={LABELS.education[lang]}>
          <Entry name="IMT Nord Europe" title={LABELS.degree[lang]} note={LABELS.semester[lang]} period="2012 – 2017" />
        </Section>
        <Section title={LABELS.projects[lang]}>
          <ul class="list-disc pl-5">
            <li>
              <span class="flex items-center justify-between">
                <span>
                  <b>
                    <ExternalLink href="https://github.com/tmessaoudi/lom-legacy">LOM</ExternalLink>
                  </b>
                  <Dot />
                  {LABELS.lom[lang]}
                </span>
                <span class="flex gap-2">
                  {[TypeScriptIcon, ReactIcon, HonoIcon, NodeJsIcon, SqliteIcon].map((StackIcon, index) => (
                    <StackIcon key={index} />
                  ))}
                </span>
              </span>
            </li>
            <li>
              <b>
                <ExternalLink href="https://challengeentreprendre.wp.imt.fr/">{LABELS.award[lang]}</ExternalLink>
              </b>
              <Dot />
              {LABELS.awardBy[lang]}
            </li>
          </ul>
        </Section>
      </div>
      <Print {...PRINT[lang]} />
      <style>{"@page { size: A4; margin: 5mm 0; }"}</style>
    </main>
  );
}
