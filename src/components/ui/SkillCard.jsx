import { motion } from "framer-motion";

const SkillCard = ({ category, items }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-card border border-line rounded-3xl p-8 hover:border-teal transition"
    >
      <h3 className="text-2xl font-bold text-cream mb-6">{category}</h3>

      <div className="flex flex-wrap gap-3">
        {items.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 rounded-full bg-night text-soft text-sm hover:bg-coral hover:text-cream transition"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default SkillCard;
