import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const spring = { stiffness: 220, damping: 14, mass: 0.4 };

/* Pulls its child slightly toward the cursor. */
const Magnetic = ({ children }) => {
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  const onPointerMove = (e) => {
    if (reduced || e.pointerType === "touch") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left - box.width / 2) * 0.25);
    y.set((e.clientY - box.top - box.height / 2) * 0.35);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{ x, y }}
      className="inline-block"
    >
      {children}
    </motion.span>
  );
};

export default Magnetic;
