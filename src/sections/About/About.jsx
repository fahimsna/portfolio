import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaBriefcase,
  FaCode,
  FaLaptopCode,
} from "react-icons/fa";

import Container from "../../components/layout/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import ScrollWords from "../../components/effects/ScrollWords";
import Tilt from "../../components/effects/Tilt";

import portfolioData from "../../data/portfolioData";

const cards = [
  {
    icon: FaGraduationCap,
    title: "Final-Year Student",
    text: "BSc in Computer Science at BRAC University",
  },
  {
    icon: FaBriefcase,
    title: "Internship",
    text: "Completed my Software Development Internship at Brain Craft Ltd.",
  },
  {
    icon: FaCode,
    title: "Full-Stack",
    text: "React • Node.js • Express • Laravel • MongoDB",
  },
  {
    icon: FaLaptopCode,
    title: "What I Build",
    text: "Modern, responsive and API-driven web applications.",
  },
];

const About = () => {
  return (
    <section id="about" className="overflow-x-clip bg-ink py-28 text-snow">
      <Container>
        <SectionTitle subtitle="Get To Know Me" title="About Me" />

        <ScrollWords
          text={portfolioData.about.description}
          className="mx-auto max-w-3xl text-center font-display text-base font-medium leading-relaxed text-snow md:text-xl md:leading-relaxed"
        />

        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, text }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 70, rotate: index % 2 ? 4 : -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 90,
                damping: 14,
                delay: index * 0.1,
              }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <Tilt className="spotlight group h-full rounded-3xl border border-line bg-graphite p-8 transition-colors duration-300 hover:border-accent/60">
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-accent/40 bg-accent/10 text-accent transition duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-ink">
                  <Icon size={24} />
                </div>
                <h3 className="mt-6 text-lg font-bold text-snow">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {text}
                </p>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default About;
