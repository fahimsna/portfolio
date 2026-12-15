import { FaGraduationCap } from "react-icons/fa";
import Tilt from "../effects/Tilt";

const EducationCard = ({ education }) => {
  return (
    <Tilt
      max={6}
      className="spotlight group h-full rounded-3xl border border-line bg-graphite p-8 transition-colors duration-300 hover:border-accent/60"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent transition duration-300 group-hover:-rotate-12 group-hover:scale-110">
        <FaGraduationCap size={22} />
      </div>

      <p className="mt-5 text-sm font-medium text-accent">{education.duration}</p>
      <h3 className="mt-2 text-lg font-bold text-snow">
        {education.institution}
      </h3>
      <p className="mt-2 text-sm text-soft">{education.degree}</p>

      {education.description && (
        <p className="mt-4 text-sm leading-6 text-muted">
          {education.description}
        </p>
      )}
    </Tilt>
  );
};

export default EducationCard;
