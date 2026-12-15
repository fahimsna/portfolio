import {
  FaGithub,
  FaExternalLinkAlt,
  FaReact,
  FaNodeJs,
  FaCode,
} from "react-icons/fa";

import {
  SiJavascript,
  SiVite,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiStripe,
  SiAxios,
  SiJsonwebtokens,
  SiGit,
  SiGithub,
  SiVercel,
  SiRender,
  SiHtml5,
} from "react-icons/si";

const techIcons = {
  React: <FaReact />,
  "React.js": <FaReact />,
  Vite: <SiVite />,
  "Tailwind CSS": <SiTailwindcss />,
  JavaScript: <SiJavascript />,
  Node: <FaNodeJs />,
  "Node.js": <FaNodeJs />,
  Express: <SiExpress />,
  "Express.js": <SiExpress />,
  MongoDB: <SiMongodb />,
  Mongoose: <SiMongoose />,
  Stripe: <SiStripe />,
  Axios: <SiAxios />,
  JWT: <SiJsonwebtokens />,
  "REST API": <FaCode />,
  Git: <SiGit />,
  GitHub: <SiGithub />,
  Vercel: <SiVercel />,
  Render: <SiRender />,
  HTML5: <SiHtml5 />,
  CSS3: <FaCode />,
};

/* Shared by every project, so they say nothing about this one. */
const commonTech = new Set(["Git", "GitHub", "Vercel", "Render", "Axios"]);

const Preview = ({ project, className = "" }) => (
  <a
    href={project.live}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Open ${project.title}`}
    className={`preview flex flex-col overflow-hidden border border-line bg-ink ${className}`}
  >
    <span className="flex h-8 shrink-0 items-center gap-1.5 bg-ink px-3">
      <span className="h-2.5 w-2.5 rounded-full bg-line" />
      <span className="h-2.5 w-2.5 rounded-full bg-line" />
      <span className="h-2.5 w-2.5 rounded-full bg-line" />
      <span className="ml-3 min-w-0 truncate rounded-full bg-ink/70 px-3 py-0.5 text-[11px] text-muted">
        {new URL(project.live).host}
      </span>
    </span>
    {/* Hovering scrolls the screenshot from top to bottom (see index.css) */}
    <img
      src={project.image}
      alt={`${project.title} home page`}
      loading="lazy"
      className="preview-image min-h-0 w-full flex-1 object-cover object-top"
    />
  </a>
);

const Details = ({ project }) => (
  <>
    <p className="text-sm font-semibold text-accent">
      {project.category}
    </p>

    <h3 className="mt-2 text-2xl font-bold text-snow lg:text-[1.75rem]">
      {project.title}
    </h3>

    <p className="mt-3 text-[15px] leading-7 text-soft">{project.description}</p>

    <div className="mt-5 flex flex-wrap gap-2">
      {project.technologies
        .filter((tech) => !commonTech.has(tech))
        .map((tech) => (
          <span
            key={tech}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line/70 bg-ink/50 px-2.5 py-1.5 text-xs text-soft"
          >
            <span className="text-muted">
              {techIcons[tech] || <FaCode />}
            </span>
            {tech}
          </span>
        ))}
    </div>

    <div className="mt-7 flex flex-wrap gap-3">
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className="shine inline-flex items-center gap-2 rounded-xl bg-snow px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-accent"
      >
        Live Demo
        <FaExternalLinkAlt className="text-xs" />
      </a>

      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-snow transition hover:border-accent hover:text-accent"
        >
          <FaGithub />
          GitHub
        </a>
      )}
    </div>
  </>
);

/* `wide` is the full-width card used in the stack; otherwise a compact one. */
const ProjectCard = ({ project, wide = false }) => {
  if (wide) {
    return (
      <article
        className="project-glow project-wide grid grid-cols-1 overflow-hidden rounded-3xl border border-line/60 bg-graphite shadow-2xl shadow-black/50 lg:grid-cols-[0.85fr_1.15fr]"
      >
        <div className="order-2 flex min-w-0 flex-col justify-center p-6 sm:p-10 lg:order-1">
          <Details project={project} />
        </div>
        <div className="order-1 min-h-0 min-w-0 pl-6 pt-6 sm:pl-10 sm:pt-10 lg:order-2 lg:pl-0 lg:pt-14">
          <Preview
            project={project}
            className="h-64 rounded-tl-2xl border-b-0 border-r-0 sm:h-96 lg:h-full"
          />
        </div>
      </article>
    );
  }

  return (
    <article
      className="project-glow flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-line/60 bg-graphite"
    >
      <div className="px-6 pt-6 sm:px-8 sm:pt-8">
        <Preview project={project} className="h-56 rounded-2xl sm:h-72" />
      </div>
      <div className="p-6 sm:p-8">
        <Details project={project} />
      </div>
    </article>
  );
};

export default ProjectCard;
