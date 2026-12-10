import { Tag } from '../ui/Tag';

type Props = { title: string; index: string; desc: string; items: string[] };

export function CapabilityGroup({ title, index, desc, items }: Props) {
  return (
    <div className="cap">
      <div className="cap__head">
        <h3 className="cap__title">{title}</h3>
        <span className="mono muted">{index}</span>
      </div>
      <p className="cap__desc">{desc}</p>
      <ul className="cap__list" aria-label={`${title} tools`}>
        {items.map((i) => (
          <li key={i}>
            <Tag>{i}</Tag>
          </li>
        ))}
      </ul>
    </div>
  );
}
