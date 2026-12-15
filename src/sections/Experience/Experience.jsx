import Container from "../../components/layout/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import TimelineItem from "../../components/ui/TimelineItem";

import portfolioData from "../../data/portfolioData";

const Experience = () => {
  return (
    <section id="experience" className="overflow-x-clip py-28 bg-[#0B1120]">
      <Container>
        <SectionTitle subtitle="Career" title="Work Experience" />

        <div className="mx-auto mt-16 max-w-5xl space-y-24">
          {portfolioData.experience.map((job, index) => (
            <TimelineItem key={index} {...job} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Experience;
