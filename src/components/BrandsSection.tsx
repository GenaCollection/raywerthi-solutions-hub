import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { brandVisuals } from '@/data/siteImages';
import BrandLogo from './brand/BrandLogo';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const brands = [
  { name: 'HELLA', key: 'hella', slug: 'hella', url: 'https://www.hella.info' },
  { name: 'WAREMA', key: 'warema', slug: 'warema', url: 'https://www.warema.com' },
  { name: 'Silent Gliss', key: 'silentgliss', slug: 'silent-gliss', url: 'https://www.silentgliss.com' },
] as const;

const BrandsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-sand">
      <div className="container-site">
        <SectionHeading eyebrow={t('brands.eyebrow')} title={t('brands.title')} />

        <ul className="mt-10 border-t border-foreground/15 md:mt-14">
          {brands.map((brand) => (
            <Reveal
              as="li"
              key={brand.key}
              className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 border-b border-foreground/15 py-7 lg:grid-cols-12 lg:py-8"
            >
              <div className="flex h-14 items-center lg:col-span-3">
                <BrandLogo brand={brand.slug} className="text-[1.5rem] lg:text-[1.75rem]" />
              </div>
              <span className="text-sm text-muted-foreground lg:col-span-1 lg:col-start-4">
                {t(`brands.origin.${brand.key}`)}
              </span>
              <div className="col-span-2 lg:col-span-5 lg:col-start-5 lg:pl-6">
                <p className="text-sm leading-relaxed text-foreground/80 lg:text-base">{t(`brands.${brand.key}`)}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                  {/* The stretched pseudo-element makes the whole row open the catalogue. */}
                  <Link
                    to={`/solutions/${brand.slug}`}
                    className="link-arrow text-primary after:absolute after:inset-0"
                  >
                    {t('brands.viewCatalog')} <ArrowRight size={14} />
                  </Link>
                  <a
                    href={brand.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t('brands.visitSite')} <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
              <div className="hidden aspect-[16/10] overflow-hidden rounded-sm lg:col-span-3 lg:col-start-10 lg:block">
                <img
                  src={brandVisuals[brand.slug].image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform [transition-duration:1400ms] ease-out-expo group-hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BrandsSection;
