import React from 'react';
import { cn } from '@/lib/utils';

interface LogoProps {
  tone?: 'dark' | 'light';
  className?: string;
}

/** Vector redraw of the RayWerThi mark. On light grounds the slats use a deeper gold so the "E" stays readable. */
const Logo: React.FC<LogoProps> = ({ tone = 'dark', className }) => {
  const dark = tone === 'dark';
  const slat = dark ? '#A9742B' : '#E0B566';
  const slatSoft = dark ? '#C79A58' : '#EBD3A4';

  return (
    <svg viewBox="8 8 1386 608" role="img" aria-label="RayWerThi" className={cn('w-auto', className)}>
      <g fill={dark ? '#06142E' : '#FFFFFF'}>
        <path d="M458 15H822C902 15 948 62 948 138C948 208 908 258 837 269L988 428H915L733 237H804C872 237 910 204 910 138C910 82 876 52 806 52H492V133L458 123Z" />
        <path
          fillRule="evenodd"
          d="M16 517H88C111 517 123 526 123 544C123 561 112 570 92 571L125 608H105L73 571H31V608H16ZM31 530V558H88C101 558 107 554 107 544C107 534 101 530 88 530Z"
        />
        <path d="M191 608L245 517H261L310 608H293L252 532L208 608Z" />
        <path d="M348 517H367L399 557L430 517H449L406 571V608H391V571Z" />
        <path d="M514 517H531L557 588L580 517H597L621 588L646 517H662L629 608H613L588 536L565 608H549Z" />
        <path
          fillRule="evenodd"
          d="M881 517H953C976 517 988 526 988 544C988 561 977 570 957 571L990 608H970L938 571H896V608H881ZM896 530V558H953C966 558 972 554 972 544C972 534 966 530 953 530Z"
        />
        <path d="M1047 517H1148V530H1105V608H1090V530H1047Z" />
        <path d="M1214 517H1229V555H1288V517H1303V608H1288V569H1229V608H1214Z" />
        <path d="M1371 517H1386V608H1371Z" />
      </g>
      <g fill={slat}>
        <path d="M458 158L640 206L646 217L458 199Z" />
        <path d="M458 231L671 246L676 252L458 272Z" />
        <path d="M729 517H815V530H729ZM729 555H815V568H729ZM729 595H815V608H729Z" />
      </g>
      <g fill={slatSoft}>
        <path d="M458 303L702 278L458 344Z" />
        <path d="M458 377L724 304L500 397V428L747 327L500 448H458Z" />
      </g>
    </svg>
  );
};

export default Logo;
