import { motion, useReducedMotion } from 'motion/react';
import type { ElementType, ReactNode } from 'react';
import { reveal, revealGroup, VIEWPORT } from '../../lib/motion';

type Props = {
  children: ReactNode;
  className?: string;
  /** Render as a stagger parent; direct <RevealItem> children animate in sequence. */
  group?: boolean;
  as?: 'div' | 'section' | 'ul' | 'li' | 'p' | 'h2' | 'h3' | 'header' | 'article';
};

/** Animates once when scrolled into view. Renders immediately when reduced motion is on. */
export function Reveal({ children, className, group = false, as = 'div' }: Props) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as ElementType;
  return (
    <Comp
      className={className}
      variants={group ? revealGroup : reveal}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </Comp>
  );
}

/** Child of a <Reveal group>; inherits the parent's animation state. */
export function RevealItem({
  children,
  className,
  as = 'div',
}: Omit<Props, 'group'>) {
  const Comp = motion[as] as ElementType;
  return (
    <Comp className={className} variants={reveal}>
      {children}
    </Comp>
  );
}
