'use client';

import AnimateOnScroll from './AnimateOnScroll';
import styles from './TimelineItem.module.css';

interface TimelineItemProps {
  year: string;
  title: string;
  institution: string;
  isLast?: boolean;
  index?: number;
}

export default function TimelineItem({
  year,
  title,
  institution,
  isLast = false,
  index = 0,
}: TimelineItemProps) {
  return (
    <AnimateOnScroll
      variant="fadeUp"
      delay={index * 0.12}
      className={`${styles.item} ${isLast ? styles.isLast : ''}`}
    >
      <div className={styles.line} aria-hidden="true">
        <span className={styles.dot} />
      </div>
      {!isLast && <span className={styles.connector} aria-hidden="true" />}
      <article className={styles.card}>
        <span className={styles.year}>{year}</span>
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.institution}>{institution}</p>
      </article>
    </AnimateOnScroll>
  );
}
