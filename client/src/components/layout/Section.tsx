import type { ReactNode } from 'react';
import { Reveal } from '../ui/Reveal';

type Props = {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  aside?: string;
  children: ReactNode;
};

export function Section({ id, index, label, title, aside, children }: Props) {
  const headingId = `${id}-title`;
  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <div className="container">
        <Reveal as="header" className="section__head">
          <p className="section__label mono">
            <b>{index}</b>
            <span aria-hidden="true">—</span>
            {label}
          </p>
          <h2 id={headingId} className="section__title">
            {title}
          </h2>
          {aside && <p className="section__aside">{aside}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
