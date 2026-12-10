import { caseStudies } from '../../content/site';
import { Section } from '../layout/Section';
import { Reveal, RevealItem } from '../ui/Reveal';
import { CaseStudyCard } from './CaseStudyCard';

export function SelectedWork() {
  return (
    <Section
      id="work"
      index="01"
      label="Selected work"
      title={
        <>
          Outcomes first, <em>tools second.</em>
        </>
      }
      aside="Four projects across analytics, machine learning, AI-assisted research and full-stack development."
    >
      <Reveal group className="work-grid">
        {caseStudies.map((s, i) => (
          <RevealItem key={s.id}>
            <CaseStudyCard study={s} index={i} />
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
