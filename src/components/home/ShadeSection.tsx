import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronsUpDown } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionHeading from '../SectionHeading';
import raisedImg from '@/assets/products/silentgliss/sg2355-bath.jpg';
import loweredImg from '@/assets/products/silentgliss/sg2355-bath-lowered.jpg';

// Position of the window and of the folded hem inside the two (identically framed) photos, in %.
const WINDOW = { left: 25.9, right: 39.2, top: 9.6, bottom: 48.85 };
const HEM = { top: 24.6, bottom: 28.4 };
const TRAVEL = WINDOW.bottom - HEM.bottom;

const layer = 'absolute inset-0 h-full w-full';

const ShadeSection: React.FC = () => {
  const { t } = useLanguage();
  const [value, setValue] = useState(35);
  const frame = useRef<HTMLDivElement>(null);
  const grab = useRef<{ y: number; value: number } | null>(null);

  const p = value / 100;
  const line = HEM.bottom + TRAVEL * p;
  const windowClip = (top: number, bottom: number) =>
    `inset(${top}% ${WINDOW.right}% ${100 - bottom}% ${WINDOW.left}%)`;

  const onPointerMove = (e: React.PointerEvent) => {
    if (!grab.current || !frame.current) return;
    const travelPx = (frame.current.clientHeight * TRAVEL) / 100;
    const next = grab.current.value + ((e.clientY - grab.current.y) / travelPx) * 100;
    setValue(Math.min(100, Math.max(0, Math.round(next))));
  };

  return (
    <section className="section-padding">
      <div className="container-site grid items-center gap-9 lg:grid-cols-12 lg:gap-14">
        <div className="lg:order-last lg:col-span-4">
          <SectionHeading eyebrow={t('shade.eyebrow')} title={t('shade.title')} lede={t('shade.text')} />
          <label className="mt-8 block">
            <span className="field-label">{t('shade.control')}</span>
            <input
              type="range"
              min={0}
              max={100}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              aria-valuetext={`${value}%`}
              className="range range-light"
            />
            <span aria-hidden className="mt-2 flex justify-between text-sm text-muted-foreground">
              <span>{t('shade.raised')}</span>
              <span>{t('shade.lowered')}</span>
            </span>
          </label>
          <Link to="/solutions/category/roller-roman-panel" className="link-arrow mt-8 text-primary">
            {t('shade.link')} <ArrowRight size={14} />
          </Link>
        </div>

        <figure className="lg:col-span-8">
          <div ref={frame} className="relative aspect-[1024/751] select-none overflow-hidden rounded-sm bg-sand">
            <img
              src={raisedImg}
              alt={t('shade.alt')}
              loading="lazy"
              decoding="async"
              draggable={false}
              className={layer}
            />
            {/* Room light: the whole room follows the shade, the window itself is composited above. */}
            <img
              src={loweredImg}
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
              className={layer}
              style={{ opacity: p }}
            />
            <img
              src={raisedImg}
              alt=""
              draggable={false}
              loading="lazy"
              className={layer}
              style={{ clipPath: windowClip(WINDOW.top, WINDOW.bottom) }}
            />
            <img
              src={loweredImg}
              alt=""
              loading="lazy"
              draggable={false}
              className={layer}
              style={{ clipPath: windowClip(WINDOW.top, line), opacity: Math.min(1, p / 0.18) }}
            />
            <img
              src={raisedImg}
              alt=""
              loading="lazy"
              draggable={false}
              className={layer}
              style={{
                clipPath: windowClip(HEM.top, HEM.bottom),
                transform: `translateY(${TRAVEL * p}%)`,
                opacity: Math.min(1, (1 - p) / 0.08),
              }}
            />
            <button
              type="button"
              tabIndex={-1}
              aria-hidden
              onPointerDown={(e) => {
                grab.current = { y: e.clientY, value };
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={onPointerMove}
              onPointerUp={() => (grab.current = null)}
              onPointerCancel={() => (grab.current = null)}
              style={{ top: `${line}%`, left: `${(WINDOW.left + 100 - WINDOW.right) / 2}%` }}
              className="absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ns-resize touch-none place-items-center rounded-full bg-background text-foreground shadow-soft"
            >
              <ChevronsUpDown size={18} strokeWidth={1.5} />
            </button>
          </div>
          <figcaption className="mt-3 text-xs text-muted-foreground">
            Silent Gliss 2355. {t('portfolioPreview.photoCredit')}
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default ShadeSection;
