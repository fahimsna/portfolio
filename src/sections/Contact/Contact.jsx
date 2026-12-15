import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaCheck,
  FaCopy,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";

import Container from "../../components/layout/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import ContactCard from "../../components/ui/ContactCard";
import Constellation from "../../components/effects/Constellation";
import Magnetic from "../../components/effects/Magnetic";

import contact from "../../data/contact";

const CopyEmail = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
    } catch {
      // Clipboard blocked: fall back to opening the mail app.
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <button
      onClick={copy}
      className="inline-flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700 bg-[#030712]/60 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
    >
      <span aria-live="polite">{copied ? "Email Copied" : "Copy Email"}</span>
      {copied ? <FaCheck className="text-cyan-400" /> : <FaCopy />}
    </button>
  );
};

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#030712] py-32"
    >
      <div className="aurora pointer-events-none absolute left-1/2 top-1/4 h-100 w-200 max-w-full -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[130px]" />
      <Constellation />

      <Container>
        <div className="relative z-10">
          <SectionTitle subtitle="Let's Connect" title="Get In Touch" />

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <a
              href={`mailto:${contact.email}`}
              className="email-link font-display text-[clamp(1.15rem,5.2vw,4rem)] font-bold tracking-tight"
            >
              {contact.email}
            </a>

            <div className="mt-8">
              <Magnetic>
                <CopyEmail />
              </Magnetic>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 grid gap-6 md:grid-cols-3"
          >
            <ContactCard
              icon={<FaGithub />}
              title="GitHub"
              value="fahimsna"
              link={contact.github}
            />
            <ContactCard
              icon={<FaLinkedin />}
              title="LinkedIn"
              value="in/fahimsna"
              link={contact.linkedin}
            />
            <ContactCard
              icon={<FaMapMarkerAlt />}
              title="Location"
              value={contact.location}
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
