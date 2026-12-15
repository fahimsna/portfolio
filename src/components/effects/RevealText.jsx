import { motion } from "framer-motion";

const container = { hidden: {}, show: {} };
const piece = {
  hidden: { y: "115%", rotate: 8 },
  show: (i) => ({
    y: 0,
    rotate: 0,
    transition: {
      duration: 0.8,
      delay: i,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

/* Text rises out of a mask, one letter or word at a time. Decorative markup:
   the parent heading must carry the readable text via aria-label. */
const RevealText = ({ text, by = "letter", delay = 0, stagger = 0.035 }) => {
  const parts = by === "letter" ? [...text] : text.split(" ");

  return (
    <motion.span
      aria-hidden="true"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      className="inline-block"
    >
      {parts.map((part, i) => (
        <span key={i}>
          <span className="reveal-mask">
            <motion.span
              variants={piece}
              custom={delay + i * stagger}
              className="inline-block origin-bottom-left"
            >
              {part === " " ? " " : part}
            </motion.span>
          </span>
          {by === "word" && i < parts.length - 1 ? " " : null}
        </span>
      ))}
    </motion.span>
  );
};

export default RevealText;
