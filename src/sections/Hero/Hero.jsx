import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  FaArrowRight,
  FaEnvelope,
  FaGithub,
  FaJs,
  FaLinkedin,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import { SiExpress, SiMongodb, SiTailwindcss } from "react-icons/si";

import Container from "../../components/layout/Container";
import Constellation from "../../components/effects/Constellation";
import Magnetic from "../../components/effects/Magnetic";
import RevealText from "../../components/effects/RevealText";
import Tilt from "../../components/effects/Tilt";
import contact from "../../data/contact";
import profile from "../../assets/images/profile.webp";

const title = "Full Stack Developer";

const orbitIcons = [
  { icon: FaReact, color: "#61dafb" },
  { icon: FaNodeJs, color: "#6cc24a" },
  { icon: SiMongodb, color: "#47a248" },
  { icon: SiExpress, color: "#e2e8f0" },
  { icon: SiTailwindcss, color: "#38bdf8" },
  { icon: FaJs, color: "#f7df1e" },
];

const socials = [
  { icon: FaGithub, label: "GitHub", href: contact.github },
  { icon: FaLinkedin, label: "LinkedIn", href: contact.linkedin },
  { icon: FaEnvelope, label: "Email", href: `mailto:${contact.email}` },
];

const TypedTitle = () => {
  const reduced = useReducedMotion();
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const full = typed.length === title.length;
    const empty = typed.length === 0;

    const [delay, next] = deleting
      ? empty
        ? [500, () => setDeleting(false)]
        : [45, () => setTyped(title.slice(0, typed.length - 1))]
      : full
        ? [2600, () => setDeleting(true)]
        : [85, () => setTyped(title.slice(0, typed.length + 1))];

    const timeout = setTimeout(next, delay);
    return () => clearTimeout(timeout);
  }, [typed, deleting, reduced]);

  return (
    <p className="min-h-10 font-display text-3xl font-bold text-slate-200 md:text-4xl">
      <span className="sr-only">{title}</span>
      <span aria-hidden="true">
        {reduced ? title : typed}
        <span className="ml-1 inline-block animate-pulse text-cyan-400">|</span>
      </span>
    </p>
  );
};

const Portrait = () => (
  <Tilt max={12} className="relative aspect-square w-[min(80vw,27rem)]">
    <div className="absolute inset-[8%] rounded-full bg-cyan-400/20 blur-3xl" />

    {/* Orbit: the ring turns, each icon counter-turns to stay upright */}
    <div className="absolute inset-[5%] rounded-full border border-dashed border-cyan-400/25" />
    <div className="orbit absolute inset-[5%]">
      {orbitIcons.map(({ icon: Icon, color }, i) => {
        const angle = (i / orbitIcons.length) * Math.PI * 2;
        return (
          <span
            key={color}
            className="absolute -ml-5.5 -mt-5.5 h-11 w-11"
            style={{
              left: `${50 + Math.cos(angle) * 50}%`,
              top: `${50 + Math.sin(angle) * 50}%`,
            }}
          >
            <span
              className="orbit-item flex h-full w-full items-center justify-center rounded-full border border-slate-700 bg-[#0B1628] text-xl shadow-lg shadow-black/40"
              style={{ color }}
            >
              <Icon />
            </span>
          </span>
        );
      })}
    </div>

    <div className="absolute inset-[16%] overflow-hidden rounded-full p-[3px]">
      <div className="ring-sweep absolute inset-[-25%]" />
      <img
        src={profile}
        alt="Fahim Shahriar Nur"
        width="760"
        height="760"
        fetchPriority="high"
        className="relative h-full w-full rounded-full border-4 border-[#030712] object-cover"
      />
    </div>
  </Tilt>
);

const Hero = () => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0.25, 0.85], [1, 0]);

  const rise = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-svh overflow-hidden bg-[#030712]"
    >
      <div className="aurora pointer-events-none absolute -left-40 top-[5%] h-130 w-130 rounded-full bg-cyan-500/15 blur-[130px]" />
      <div className="aurora aurora-late pointer-events-none absolute -bottom-40 -right-25 h-130 w-130 rounded-full bg-blue-600/20 blur-[130px]" />
      <Constellation />

      <Container>
        <motion.div
          style={reduced ? undefined : { y, opacity }}
          className="relative z-10 flex min-h-svh items-center pb-16 pt-28"
        >
          <div className="grid w-full items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <motion.p
                {...rise(0.1)}
                className="text-lg font-semibold text-cyan-400"
              >
                Hello, I'm
              </motion.p>

              <h1
                aria-label="Fahim Shahriar Nur"
                className="mt-3 text-[clamp(2.75rem,7.2vw,6rem)] font-bold leading-[1.02] tracking-tight text-white"
              >
                <span className="block">
                  <RevealText text="Fahim" delay={0.2} />
                </span>
                <span className="block text-cyan-400">
                  <RevealText text="Shahriar Nur" delay={0.38} />
                </span>
              </h1>

              <motion.div {...rise(0.9)} className="mt-6">
                <TypedTitle />
              </motion.div>

              <motion.p
                {...rise(1)}
                className="mt-5 max-w-xl text-lg leading-8 text-slate-400"
              >
                I build modern, scalable and responsive web applications using
                modern full-stack technologies.
              </motion.p>

              <motion.div {...rise(1.1)} className="mt-8 flex flex-wrap gap-4">
                <Magnetic>
                  <a
                    href="#projects"
                    className="shine group inline-flex items-center gap-3 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 hover:shadow-[0_0_40px_-6px] hover:shadow-cyan-400/70"
                  >
                    View My Work
                    <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                  </a>
                </Magnetic>

                <Magnetic>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-3 rounded-xl border border-slate-700 bg-[#030712]/60 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
                  >
                    Contact Me
                    <FaEnvelope />
                  </a>
                </Magnetic>
              </motion.div>

              <motion.div
                {...rise(1.2)}
                className="mt-8 -ml-3 flex items-center gap-1"
              >
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-3 text-xl text-slate-400 transition hover:-translate-y-1 hover:text-cyan-400"
                  >
                    <Icon />
                  </a>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center lg:justify-end"
            >
              <Portrait />
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;
