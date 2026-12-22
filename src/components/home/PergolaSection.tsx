import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';
import { buildPergola, VIEW } from './pergolaScene';

const STATIC_OPEN = 0.45;

const PergolaSection: React.FC = () => {
  const { t, tRaw } = useLanguage();
  const id = useId();
  const section = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(STATIC_OPEN);

  useEffect(() => {
    const el = section.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < 0 || rect.top > vh) return;
      const pinned = rect.height > vh * 1.4;
      // Pinned (desktop): progress along the sticky travel. Otherwise: while the drawing crosses the screen.
      const raw = pinned ? -rect.top / (rect.height - vh) : (vh * 0.55 - rect.top) / (vh * 0.75);
      const clamped = Math.min(1, Math.max(0, (raw - 0.06) / 0.82));
      setOpen(Math.round(clamped * 200) / 200);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scene = useMemo(() => buildPergola(open), [open]);
  const stages = tRaw('pergola.stages') as { title: string; text: string }[];
  const facts = tRaw('pergola.facts') as { value: string; label: string }[];
  const stage = open < 0.18 ? 0 : open < 0.68 ? 1 : 2;

  return (
    <section ref={section} aria-labelledby="pergola-title" className="pin-scene relative bg-sand">
      <div className="pin-stage flex flex-col justify-center overflow-hidden py-14 lg:pb-5 lg:pt-[5.5rem]">
        <div aria-hidden className="pergola-sky" style={{ opacity: open }} />

        <div className="container-site relative grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="eyebrow text-primary">WAREMA Lamaxa L70</p>
            <h2 id="pergola-title" className="display-2 mt-5 text-foreground">
              {t('pergola.title')}
            </h2>
            <ol className="mt-6 hidden lg:block">
              {stages.map((item, i) => (
                <li
                  key={item.title}
                  className={cn(
                    'border-t py-3 transition-[border-color,color] duration-500',
                    i === stage ? 'border-primary' : 'border-foreground/15',
                  )}
                >
                  <p
                    className={cn(
                      'font-medium transition-colors duration-500',
                      i === stage ? 'text-foreground' : 'text-muted-foreground',
                    )}
                  >
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <figure className="lg:col-span-8">
            <svg
              viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
              role="img"
              aria-label={t('pergola.alt')}
              className="w-full lg:max-h-[calc(100svh-15rem)] lg:min-h-[24rem]"
            >
              <defs>
                <clipPath id={`${id}floor`}>
                  <path d={scene.floor} />
                </clipPath>
                {scene.furniture.map(
                  (f) =>
                    f.shadow && (
                      <clipPath key={f.id} id={`${id}${f.id}`}>
                        <path d={f.shape.d} />
                      </clipPath>
                    ),
                )}
              </defs>

              <path d={scene.floor} fill="#fbf8f1" />
              <path d={scene.floorShadow} fill="#26313d" fillOpacity={0.3} clipPath={`url(#${id}floor)`} />

              {scene.back.map((s, i) => (
                <path key={i} d={s.d} fill={s.fill} />
              ))}
              {scene.furniture.map((f) => (
                <React.Fragment key={f.id}>
                  <path d={f.shape.d} fill={f.shape.fill} />
                  {f.shadow && <path d={f.shadow} fill="#26313d" fillOpacity={0.34} clipPath={`url(#${id}${f.id})`} />}
                </React.Fragment>
              ))}
              {scene.front.map((s, i) => (
                <path key={i} d={s.d} fill={s.fill} />
              ))}
              {scene.slats.map((s, i) => (
                <path key={i} d={s.d} fill={s.fill} stroke="#8d8a82" strokeWidth={0.7} />
              ))}
              {scene.rim.map((s, i) => (
                <path key={i} d={s.d} fill={s.fill} />
              ))}
            </svg>
            <figcaption className="text-xs text-muted-foreground lg:text-right">{t('pergola.note')}</figcaption>
          </figure>

          <p
            aria-hidden
            className="min-h-[5.5rem] border-t border-primary pt-4 text-sm leading-relaxed text-muted-foreground lg:hidden"
          >
            <span className="mb-1 block text-base font-medium text-foreground">{stages[stage].title}</span>
            {stages[stage].text}
          </p>
        </div>

        <div className="container-site relative mt-8 flex flex-col gap-6 lg:mt-2 lg:flex-row lg:items-end lg:justify-between">
          <dl className="grid gap-x-12 gap-y-4 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end">
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="font-display text-2xl text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <Link to="/solutions/category/pergolas" className="btn btn-outline shrink-0">
            {t('pergola.link')} <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PergolaSection;
