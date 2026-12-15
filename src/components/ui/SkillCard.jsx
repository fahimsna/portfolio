import { motion } from "framer-motion";

const SkillCard = ({ category, items }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-graphite border border-line rounded-3xl p-8 hover:border-accent transition"
    >
      <h3 className="text-2xl font-bold text-snow mb-6">{category}</h3>

      <div className="flex flex-wrap gap-3">
        {items.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 rounded-full bg-ink text-soft text-sm hover:bg-accent hover:text-ink transition"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default SkillCard;
