import type { CaseStudy } from '../../content/site';
import { ArrowLink } from '../ui/ArrowLink';
import { Tag } from '../ui/Tag';
import { CaseVisual } from './CaseVisual';

export function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <article className="case" aria-labelledby={`case-${study.id}`}>
      <div className="case__media">
        <CaseVisual kind={study.visual} />
        <span className="case__index mono">{String(index + 1).padStart(2, '0')}</span>
        <p className="case__metric">
          <strong>{study.metric.value}</strong>
          <span className="mono">{study.metric.label}</span>
        </p>
      </div>
      <div className="case__body">
        <p className="case__ctx mono">{study.context}</p>
        <h3 id={`case-${study.id}`} className="case__title">
          {study.title}
        </h3>
        <ul className="case__outcomes">
          {study.outcomes.map((o) => (
            <li key={o.strong}>
              <span>
                <b>{o.strong}</b>
                {o.rest}
              </span>
            </li>
          ))}
        </ul>
        <div className="case__foot">
          <div className="case__tags">
            {study.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <ArrowLink href={study.link.href}>{study.link.label}</ArrowLink>
        </div>
      </div>
    </article>
  );
}
