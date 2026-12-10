import { about, capabilities } from '../../content/site';
import { Section } from '../layout/Section';
import { Reveal, RevealItem } from '../ui/Reveal';
import { CapabilityGroup } from './CapabilityGroup';

export function About() {
  return (
    <Section
      id="about"
      index="02"
      label="About & capabilities"
      title={
        <>
          Support engineer, <em>analyst at heart.</em>
        </>
      }
    >
      <div className="about">
        <Reveal className="about__bio">
          <p className="about__lead">{about.lead}</p>
          <div className="about__text">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>

        <div className="timeline">
          {[
            { heading: 'Experience', items: about.experience },
            { heading: 'Education & certification', items: about.credentials },
          ].map((group) => (
            <Reveal key={group.heading} className="timeline__group" group>
              <RevealItem as="h3" className="timeline__heading mono">
                {group.heading}
              </RevealItem>
              <ul>
                {group.items.map((t) => (
                  <RevealItem as="li" key={t.role}>
                    <span className="role">{t.role}</span>
                    <span className="org">{t.org}</span>
                    <span className="when mono">{t.when}</span>
                  </RevealItem>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal group className="caps">
          {capabilities.map((c) => (
            <RevealItem key={c.title}>
              <CapabilityGroup {...c} />
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
