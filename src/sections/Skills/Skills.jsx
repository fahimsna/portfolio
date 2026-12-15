import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiClaude,
  SiExpress,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiPhp,
  SiPostman,
  SiVercel,
  SiRender,
} from "react-icons/si";
import { RiOpenaiFill } from "react-icons/ri";

import Container from "../../components/layout/Container";
import SectionTitle from "../../components/ui/SectionTitle";

/* `span` is the panel's width on the 9-column desktop grid: one per skill. */
const skillCategories = [
  {
    title: "Languages",
    span: "sm:col-span-2 lg:col-span-4",
    grid: "grid-cols-2 sm:grid-cols-4",
    skills: [
      { name: "JavaScript", icon: FaJs },
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "PHP", icon: SiPhp },
    ],
  },
  {
    title: "Frontend",
    span: "lg:col-span-2",
    grid: "grid-cols-2",
    skills: [
      { name: "React", icon: FaReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    title: "Backend",
    span: "lg:col-span-3",
    grid: "grid-cols-3",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
      { name: "Laravel", icon: SiLaravel },
    ],
  },
  {
    title: "Database",
    span: "sm:col-span-2 lg:col-span-2",
    grid: "grid-cols-2",
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    title: "Deployment & Tools",
    span: "sm:col-span-2 lg:col-span-5",
    grid: "grid-cols-3 sm:grid-cols-5",
    skills: [
      { name: "Vercel", icon: SiVercel },
      { name: "Render", icon: SiRender },
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Postman", icon: SiPostman },
    ],
  },
  {
    title: "AI Tools",
    span: "sm:col-span-2 lg:col-span-2",
    grid: "grid-cols-2",
    skills: [
      { name: "ChatGPT", icon: RiOpenaiFill },
      { name: "Claude", icon: SiClaude },
    ],
  },
];

const trackPointer = (e) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-ink py-28 text-snow"
    >
      <Container>
        <SectionTitle subtitle="My Expertise" title="Technical Skills" />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-9">
          {skillCategories.map((category, categoryIndex) => {
            // Each icon lights up in turn, so a wave of light crosses the grid.
            const before = skillCategories
              .slice(0, categoryIndex)
              .reduce((sum, c) => sum + c.skills.length, 0);

            return (
              <motion.div
                key={category.title}
                onPointerMove={trackPointer}
                initial={{ opacity: 0, y: 60, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 90,
                  damping: 16,
                  delay: categoryIndex * 0.08,
                }}
                viewport={{ once: true, amount: 0.2 }}
                className={`spotlight rounded-3xl border border-line bg-ink p-6 transition-colors duration-300 hover:border-accent/50 ${category.span}`}
              >
                <h3 className="text-base font-semibold text-snow">
                  {category.title}
                </h3>

                <div className={`mt-6 grid gap-2 ${category.grid}`}>
                  {category.skills.map(({ name, icon: Icon }, i) => (
                    <motion.div
                      key={name}
                      whileHover={{ y: -8, scale: 1.08 }}
                      transition={{ type: "spring", stiffness: 400, damping: 12 }}
                      className="skill flex min-h-24 flex-col items-center justify-center text-center"
                      style={{
                        "--delay": `${(before + i) * 0.32}s`,
                      }}
                    >
                      <Icon className="skill-icon text-4xl" />
                      <span className="mt-3 text-[13px] font-medium text-soft">
                        {name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Skills;
