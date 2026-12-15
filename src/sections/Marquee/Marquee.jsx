import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const words = ["React", "Node.js", "Express", "Laravel", "MongoDB", "Tailwind", "MySQL", "JavaScript"];

/* Oversized stack names. Scrolling speeds the band up and flips its direction. */
const Marquee = () => {
  const reduced = useReducedMotion();
  const position = useMotionValue(0);
  const direction = useRef(-1);

  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), {
    damping: 50,
    stiffness: 400,
  });
  const skewX = useTransform(velocity, [-2500, 2500], [10, -10]);
  const x = useTransform(position, (v) => `${v}%`);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const v = velocity.get();
    if (v > 40) direction.current = -1;
    if (v < -40) direction.current = 1;

    const speed = 1.6 + Math.min(Math.abs(v) / 250, 10);
    let next = position.get() + direction.current * speed * (delta / 1000);

    // The track holds two identical halves, so wrap within one half.
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    position.set(next);
  });

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-line/80 bg-night py-6 md:py-8"
    >
      <motion.div
        style={{ x, skewX: reduced ? 0 : skewX }}
        className="flex w-max will-change-transform"
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {[...words, ...words].map((word, i) => (
              <span
                key={i}
                className={`flex items-center whitespace-nowrap font-display text-3xl font-bold md:text-5xl ${
                  i % 2 ? "text-outline" : "text-cream"
                }`}
              >
                {word}
                <span className="mx-8 h-2 w-2 rounded-full bg-coral md:mx-12" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
