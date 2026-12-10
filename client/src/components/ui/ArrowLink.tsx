type Props = {
  href: string;
  children: string;
  className?: string;
};

export function ArrowLink({ href, children, className = '' }: Props) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={`arrow-link ${className}`}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
    >
      <span className="u-line">{children}</span>
      <span className="arrow" aria-hidden="true">
        ↗
      </span>
      {external && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  );
}
