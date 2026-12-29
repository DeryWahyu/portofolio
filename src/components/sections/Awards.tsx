'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowUpRight, Trophy, UserRound } from 'lucide-react';
import { SectionHeading } from '@/components/ui';
import ImageLightbox from '@/components/ui/ImageLightbox';
import { awards, type Award } from '@/data/awards';
import styles from './Awards.module.css';

export function Awards() {
  const locale = useLocale() === 'id' ? 'id' : 'en';
  const t = useTranslations('awards');
  const [selected, setSelected] = useState<Award | null>(null);

  return (
    <section className={styles.awards}>
      <div className="container">
        <SectionHeading title={t('title')} subtitle={t('subtitle')} align="center" />

        <ul className={styles.grid} aria-label={t('title')}>
          {awards.map((award) => (
            <li key={award.id} className={styles.card}>
              <div className={styles.preview}>
                <Image
                  src={award.image}
                  alt={award.alt[locale]}
                  fill
                  sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1023px) 46vw, 352px"
                  className={styles.image}
                />
              </div>

              <div className={styles.content}>
                <div className={styles.badges}>
                  <span className={styles.achievement}>
                    <Trophy size={15} aria-hidden="true" />
                    {award.achievement[locale]}
                  </span>
                  <span className={styles.level} data-level={award.level}>
                    {t(`level.${award.level}`)}
                  </span>
                </div>
                <h3 className={styles.title}>{award.title}</h3>
                <p className={styles.description}>{award.description[locale]}</p>

                <div className={styles.role}>
                  <UserRound size={18} aria-hidden="true" />
                  <div>
                    <p className={styles.roleLabel}>{t('role')}</p>
                    <p className={styles.roleName}>{award.role}</p>
                  </div>
                </div>

                <button
                  type="button"
                  className={styles.viewButton}
                  onClick={() => setSelected(award)}
                  aria-label={`${t('view')} — ${award.title}`}
                >
                  {t('view')}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {selected && (
        <ImageLightbox
          isOpen
          onClose={() => setSelected(null)}
          src={selected.image}
          alt={selected.alt[locale]}
          title={selected.title}
          closeLabel={t('close')}
          loadingLabel={t('loading')}
          width={selected.width}
          height={selected.height}
        />
      )}
    </section>
  );
}
