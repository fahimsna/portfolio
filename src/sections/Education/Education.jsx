import { motion } from "framer-motion";

import Container from "../../components/layout/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import EducationCard from "../../components/ui/EducationCard";

import education from "../../data/education";

const Education = () => {
  return (
    <section id="education" className="overflow-hidden bg-[#0B1120] py-28">
      <Container>
        <SectionTitle subtitle="Education" title="Academic Journey" />

        <div className="relative mt-16">
          {/* Path that draws itself, lighting a stop above each card */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="absolute left-0 right-0 top-2 hidden h-0.5 origin-left bg-linear-to-r from-cyan-400 via-blue-500 to-transparent lg:block"
          />

          <div className="grid gap-8 lg:grid-cols-3">
            {education.map((item, index) => (
              <div key={item.id} className="relative lg:pt-14">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 12,
                    delay: 0.2 + index * 0.5,
                  }}
                  className="absolute left-8 top-0 hidden h-4.5 w-4.5 rounded-full border-4 border-[#0B1120] bg-cyan-300 shadow-[0_0_20px_4px] shadow-cyan-400/50 lg:block"
                />
                <motion.div
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.15 + index * 0.2,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="h-full"
                >
                  <EducationCard education={item} />
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Education;
