import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const TimelineItem = ({
  role,
  company,
  companyUrl,
  duration,
  responsibilities,
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.55"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const top = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="lg:sticky lg:top-32 lg:self-start lg:text-right"
      >
        <h3 className="text-2xl font-bold leading-tight text-snow md:text-[1.75rem]">
          {role}
        </h3>

        {companyUrl ? (
          <a
            href={companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-lg font-medium text-accent hover:underline"
          >
            {company}
          </a>
        ) : (
          <p className="mt-3 text-lg font-medium text-accent">{company}</p>
        )}

        <p className="mt-2 text-muted">{duration}</p>
      </motion.div>

      <div ref={ref} className="relative pl-10">
        {/* Line fills as you scroll, with a glowing head */}
        <div className="absolute bottom-0 left-0 top-0 w-0.5 bg-ink" />
        <motion.div
          style={{ scaleY: progress }}
          className="absolute bottom-0 left-0 top-0 w-0.5 origin-top bg-linear-to-b from-transparent to-accent"
        />
        <motion.div
          style={{ top }}
          className="absolute -left-1.75 -mt-2 h-4 w-4 rounded-full bg-accent shadow-[0_0_24px_6px] shadow-accent/50"
        />

        <ul className="space-y-6 py-3">
          {responsibilities.map((item) => (
            <motion.li
              key={item}
              initial={{ opacity: 0.2, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -32% 0px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="leading-7 text-soft"
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TimelineItem;
