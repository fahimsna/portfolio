import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

import Container from "../../components/layout/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import ProjectCard from "../../components/ui/ProjectCard";

import projects from "../../data/projects";

const stacked = projects.slice(0, 4);
const compact = projects.slice(4);

/* Pins under the navbar (see .stack-item) and shrinks back as later cards
   slide over it. On small screens the pinning is off and cards just scroll. */
const StackItem = ({ project, index, progress }) => {
  const reduced = useReducedMotion();
  const behind = stacked.length - 1 - index;
  const scale = useTransform(
    progress,
    [index / stacked.length, 1],
    [1, reduced ? 1 : 1 - behind * 0.045],
  );

  return (
    <div className="stack-item" style={{ "--i": index }}>
      <motion.div style={{ scale }} className="origin-top">
        <ProjectCard project={project} wide />
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section id="projects" className="overflow-x-clip bg-[#08111F] py-24 sm:py-28">
      <Container>
        <SectionTitle subtitle="Portfolio" title="Featured Projects" />

        <div ref={ref} className="relative mt-12 space-y-8">
          {stacked.map((project, index) => (
            <StackItem
              key={project.id}
              project={project}
              index={index}
              progress={scrollYProgress}
            />
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-2">
          {compact.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: index ? 80 : -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
