import React from 'react';
import { cn } from '@/lib/utils';
import hellaLogo from '@/assets/brands/hella-logo.svg';
import waremaLogo from '@/assets/brands/warema-logo.svg';
import silentglissLogo from '@/assets/brands/silentgliss-logo.svg';

type BrandSlug = 'hella' | 'warema' | 'silent-gliss';

// The three marks have very different proportions; WAREMA's wordmark is a fifth of its
// logo's height. These heights (in em) give the names equal visual weight.
const logos: Record<BrandSlug, { src: string; name: string; height: string }> = {
  hella: { src: hellaLogo, name: 'HELLA', height: 'h-[1em]' },
  warema: { src: waremaLogo, name: 'WAREMA', height: 'h-[3em]' },
  'silent-gliss': { src: silentglissLogo, name: 'Silent Gliss', height: 'h-[1.35em]' },
};

interface BrandLogoProps {
  brand: BrandSlug;
  /** Sets the scale through font-size, e.g. `text-[1rem]`. */
  className?: string;
  /** White tile for use over photography. */
  plate?: boolean;
}

const BrandLogo: React.FC<BrandLogoProps> = ({ brand, className, plate = false }) => {
  const { src, name, height } = logos[brand];
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center leading-none',
        plate && 'h-[3.6em] rounded-sm bg-white px-[0.85em]',
        className,
      )}
    >
      <img src={src} alt={name} className={cn('w-auto max-w-none', height)} />
    </span>
  );
};

export default BrandLogo;
