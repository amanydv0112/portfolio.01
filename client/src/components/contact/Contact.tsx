import { site } from '../../content/site';
import { Section } from '../layout/Section';
import { ArrowLink } from '../ui/ArrowLink';
import { Reveal } from '../ui/Reveal';
import { ContactForm } from './ContactForm';

const links = [
  { label: 'LinkedIn', meta: 'Profile', href: site.links.linkedin },
  { label: 'GitHub', meta: 'Code', href: site.links.github },
  { label: 'Résumé', meta: 'PDF', href: site.resumeUrl },
];

export function Contact() {
  return (
    <Section id="contact" index="03" label="Contact" title={<>Let’s build <em>something useful.</em></>}>
      <div className="contact">
        <Reveal className="contact__intro">
          <p className="muted">
            Open to product support, analytics and full-stack roles, and to conversations about AI-assisted workflows.
            Based in {site.location}.
          </p>
          <a className="contact__email arrow-link" href={`mailto:${site.email}`}>
            <span className="u-line">{site.email}</span>
            <span className="arrow" aria-hidden="true">↗</span>
          </a>
          <ul className="contact__links">
            {links.map((l) => (
              <li key={l.label}>
                <ArrowLink href={l.href} className="contact__link">
                  {l.label}
                </ArrowLink>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="contact__form">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
