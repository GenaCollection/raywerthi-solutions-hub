import React, { startTransition, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Moon, Pause, Play, Sun } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { heroSlides } from '@/data/siteImages';
import { cn } from '@/lib/utils';
import Blinds from './home/Blinds';

const AUTOPLAY_MS = 7000;
/** Matches the `--open` transition on `.blinds-scene` in index.css. */
const TILT_MS = 750;
const INITIAL_OPEN = 91;

const HeroSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(INITIAL_OPEN);
  // While a scene changes the blind closes, the photo swaps behind it, and it tilts back open.
  const [closing, setClosing] = useState(false);
  const [touched, setTouched] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const swapTimer = useRef<number>();
  const drag = useRef<{ x: number; open: number } | null>(null);

  useEffect(() => {
    // A transition keeps this from interrupting hydration of the prerendered page.
    startTransition(() => setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches));
    return () => window.clearTimeout(swapTimer.current);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      window.clearTimeout(swapTimer.current);
      setTouched(true);
      if (reducedMotion) {
        setActive(index);
        return;
      }
      setClosing(true);
      swapTimer.current = window.setTimeout(() => {
        setActive(index);
        setClosing(false);
      }, TILT_MS);
    },
    [reducedMotion],
  );

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setTimeout(() => goTo((active + 1) % heroSlides.length), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, reducedMotion, goTo]);

  const tilt = (value: number) => {
    window.clearTimeout(swapTimer.current);
    setClosing(false);
    setTouched(true);
    setPaused(true);
    setOpen(Math.min(100, Math.max(0, Math.round(value))));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, open };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const delta = e.clientX - drag.current.x;
    if (!dragging && Math.abs(delta) < 4) return;
    setDragging(true);
    tilt(drag.current.open + (delta / e.currentTarget.clientWidth) * 140);
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  return (
    <section
      aria-labelledby="hero-title"
      className={cn(
        'blinds-scene relative isolate overflow-hidden pt-16 md:pt-20',
        !touched && 'blinds-intro',
        dragging && 'blinds-live',
      )}
      style={{ '--open': (closing ? 0 : open) / 100 } as React.CSSProperties}
    >
      <div aria-hidden className="blinds-glow" />

      <div className="grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,1fr)_54vw]">
        <div className="order-2 flex flex-col justify-center px-5 pb-12 pt-7 md:px-10 md:py-14 lg:order-none lg:pr-12 xl:pl-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))]">
          <p className="eyebrow text-primary">{t('hero.eyebrow')}</p>
          <h1 id="hero-title" className="hero-title mt-5 text-foreground md:mt-7">
            {t('hero.title')}
          </h1>
          <p className="mt-5 max-w-lg leading-relaxed text-foreground/75 md:mt-6 md:text-lg">{t('hero.subtitle')}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link to="/solutions" className="btn btn-primary">
              {t('hero.cta')} <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
            <Link to="/contacts" className="btn btn-outline">
              {t('hero.ctaSecondary')}
            </Link>
          </div>
        </div>

        <div className="relative flex flex-col">
          <div
            className="relative h-[34svh] min-h-[15rem] flex-1 cursor-ew-resize touch-pan-y select-none overflow-hidden bg-sand lg:h-auto"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {heroSlides.map((slide, i) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt[lang]}
                aria-hidden={i !== active}
                draggable={false}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                {...(i === 0 ? { fetchpriority: 'high' } : {})}
                style={{ objectPosition: slide.position }}
                className={cn('absolute inset-0 h-full w-full object-cover', i !== active && 'invisible')}
              />
            ))}
            <Blinds />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-ink px-5 py-3 text-ink-foreground md:px-8">
            <label className="flex min-w-[8.5rem] flex-1 items-center gap-3 lg:max-w-xs">
              <Moon size={15} strokeWidth={1.5} aria-hidden className="shrink-0 text-ink-muted" />
              <span className="sr-only">{t('hero.tilt')}</span>
              <input
                type="range"
                min={0}
                max={100}
                value={open}
                onChange={(e) => tilt(Number(e.target.value))}
                aria-valuetext={`${open}%`}
                className="range"
              />
              <Sun size={17} strokeWidth={1.5} aria-hidden className="shrink-0 text-gold" />
            </label>

            <div className="flex items-center gap-1">
              {heroSlides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`${t('hero.slide')} ${i + 1}: ${slide.caption}`}
                  aria-current={i === active}
                  className="group grid h-9 w-7 place-items-center"
                >
                  <span
                    className={cn(
                      'h-px w-5 transition-colors',
                      i === active ? 'bg-gold' : 'bg-white/35 group-hover:bg-white',
                    )}
                  />
                </button>
              ))}
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? t('hero.play') : t('hero.pause')}
                  className="grid h-9 w-9 place-items-center text-white/70 transition-colors hover:text-white"
                >
                  {paused ? <Play size={14} strokeWidth={1.5} /> : <Pause size={14} strokeWidth={1.5} />}
                </button>
              )}
            </div>

            <p className="flex w-full justify-between gap-4 text-xs text-ink-muted">
              <span className="hidden sm:inline">{t('hero.tiltHint')}</span>
              <span>
                {t('hero.pictured')}: <span className="text-white">{heroSlides[active].caption}</span>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
