import { FaGraduationCap } from "react-icons/fa";
import Tilt from "../effects/Tilt";

const EducationCard = ({ education }) => {
  return (
    <Tilt
      max={6}
      className="spotlight group h-full rounded-3xl border border-slate-800 bg-[#111827] p-8 transition-colors duration-300 hover:border-cyan-400/60"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 transition duration-300 group-hover:-rotate-12 group-hover:scale-110">
        <FaGraduationCap size={26} />
      </div>

      <p className="mt-6 font-medium text-cyan-400">{education.duration}</p>
      <h3 className="mt-2 text-2xl font-bold text-white">
        {education.institution}
      </h3>
      <p className="mt-2 text-slate-300">{education.degree}</p>

      {education.description && (
        <p className="mt-4 text-sm leading-6 text-slate-400">
          {education.description}
        </p>
      )}
    </Tilt>
  );
};

export default EducationCard;
