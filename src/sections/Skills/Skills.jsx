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
      { name: "JavaScript", icon: FaJs, color: "#f7df1e" },
      { name: "HTML5", icon: FaHtml5, color: "#f1652a" },
      { name: "CSS3", icon: FaCss3Alt, color: "#38a3f1" },
      { name: "PHP", icon: SiPhp, color: "#a5aeea" },
    ],
  },
  {
    title: "Frontend",
    span: "lg:col-span-2",
    grid: "grid-cols-2",
    skills: [
      { name: "React", icon: FaReact, color: "#61dafb" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
    ],
  },
  {
    title: "Backend",
    span: "lg:col-span-3",
    grid: "grid-cols-3",
    skills: [
      { name: "Node.js", icon: FaNodeJs, color: "#6cc24a" },
      { name: "Express.js", icon: SiExpress, color: "#f1f5f9" },
      { name: "Laravel", icon: SiLaravel, color: "#ff4d3d" },
    ],
  },
  {
    title: "Database",
    span: "sm:col-span-2 lg:col-span-2",
    grid: "grid-cols-2",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#4fb84f" },
      { name: "MySQL", icon: SiMysql, color: "#4da3cf" },
    ],
  },
  {
    title: "Deployment & Tools",
    span: "sm:col-span-2 lg:col-span-5",
    grid: "grid-cols-3 sm:grid-cols-5",
    skills: [
      { name: "Vercel", icon: SiVercel, color: "#ffffff" },
      { name: "Render", icon: SiRender, color: "#a78bfa" },
      { name: "Git", icon: FaGitAlt, color: "#f05033" },
      { name: "GitHub", icon: FaGithub, color: "#ffffff" },
      { name: "Postman", icon: SiPostman, color: "#ff6c37" },
    ],
  },
  {
    title: "AI Tools",
    span: "sm:col-span-2 lg:col-span-2",
    grid: "grid-cols-2",
    skills: [
      { name: "ChatGPT", icon: RiOpenaiFill, color: "#faf4e6" },
      { name: "Claude", icon: SiClaude, color: "#d97757" },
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
      className="relative overflow-hidden bg-night py-28 text-cream"
    >
      <Container>
        <SectionTitle subtitle="My Expertise" title="Technical Skills" />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-9">
          {skillCategories.map((category, categoryIndex) => {
            // Each icon lights up in turn, so a wave of colour crosses the grid.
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
                className={`spotlight rounded-3xl border border-line bg-tide p-6 transition-colors duration-300 hover:border-teal/50 ${category.span}`}
              >
                <h3 className="text-base font-semibold text-cream">
                  {category.title}
                </h3>

                <div className={`mt-6 grid gap-2 ${category.grid}`}>
                  {category.skills.map(({ name, icon: Icon, color }, i) => (
                    <motion.div
                      key={name}
                      whileHover={{ y: -8, scale: 1.08 }}
                      transition={{ type: "spring", stiffness: 400, damping: 12 }}
                      className="skill flex min-h-24 flex-col items-center justify-center text-center"
                      style={{
                        "--brand": color,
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
