import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

import contact from "../../data/contact";

const Footer = () => {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-ink border-t border-line">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left */}

          <div>
            <h2 className="text-2xl font-bold text-snow">
              Fahim
              <span className="text-accent">.</span>
            </h2>

            <p className="text-muted mt-2">Full Stack Developer</p>
          </div>

          {/* Social */}

          <div className="flex gap-6 text-2xl">
            <a
              href={contact.github}
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-accent transition"
            >
              <FaGithub />
            </a>

            <a
              href={contact.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-accent transition"
            >
              <FaLinkedin />
            </a>

            <a
              href={`mailto:${contact.email}`}
              aria-label="Email"
              className="text-muted hover:text-accent transition"
            >
              <FaEnvelope />
            </a>
          </div>

          {/* Back To Top */}

          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="w-12 h-12 rounded-full bg-snow hover:bg-accent flex items-center justify-center transition"
          >
            <FaArrowUp className="text-ink" />
          </button>
        </div>

        <div className="border-t border-line mt-10 pt-6 text-center text-muted text-sm">
          © {new Date().getFullYear()} Fahim Shahriar Nur. Built with React,
          Vite & Tailwind CSS.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
