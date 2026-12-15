import { motion } from "framer-motion";
import RevealText from "../effects/RevealText";

const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="mb-12 text-center">
      <motion.p
        initial={{ opacity: 0, letterSpacing: "0.5em" }}
        whileInView={{ opacity: 1, letterSpacing: "0.1em" }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="text-sm font-semibold uppercase text-accent"
      >
        {subtitle}
      </motion.p>

      <h2
        aria-label={title}
        className="mt-3 text-3xl font-bold text-snow md:text-[2.5rem]"
      >
        <RevealText text={title} by="word" stagger={0.1} />
      </h2>
    </div>
  );
};

export default SectionTitle;
