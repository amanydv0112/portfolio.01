import { motion, useReducedMotion } from 'motion/react';
import { heroChild, heroParent } from '../../lib/motion';
import { site } from '../../content/site';

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <motion.div
        className="container"
        variants={heroParent}
        initial={reduce ? false : 'hidden'}
        animate="show"
      >
        <motion.p className="hero__eyebrow mono" variants={heroChild}>
          <span className="status-dot" aria-hidden="true" />
          <span>
            {site.role} · {site.company}
          </span>
          <span aria-hidden="true">/</span>
          <span>{site.location}</span>
        </motion.p>

        <motion.h1 className="hero__title" variants={heroChild}>
          Aman <em>Yadav</em>
        </motion.h1>

        <motion.div className="hero__row" variants={heroChild}>
          <p className="hero__sub">{site.positioning}</p>
          <div className="hero__ctas">
            <a className="btn btn--primary" href="#work">
              View selected work <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn btn--ghost" href="#contact">
              Get in touch
            </a>
          </div>
        </motion.div>

        <motion.dl className="hero__meta" variants={heroChild}>
          <div>
            <dt className="mono">Build</dt>
            <dd>MERN stack</dd>
          </div>
          <div>
            <dt className="mono">Analyse</dt>
            <dd>SQL · Excel · Power BI</dd>
          </div>
          <div>
            <dt className="mono">Accelerate</dt>
            <dd>Claude · Gemini · Codex</dd>
          </div>
        </motion.dl>
      </motion.div>
    </section>
  );
}
