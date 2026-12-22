import type { LocalizedText } from './products/types';

import terrea700sPool from '@/assets/products/warema/terrea-700s-pool.jpg';
import pereaP70Lakeside from '@/assets/products/warema/perea-p70-lakeside.jpg';
import hellaInnenrolloLoft from '@/assets/products/hella/hella-innenrollo-loft.jpg';
import sg2360Seaside from '@/assets/products/silentgliss/sg2360-seaside.jpg';
import lamaxaL70Hero from '@/assets/products/warema/lamaxa-l70-hero.webp';
import terrea530Exterior from '@/assets/products/warema/terrea-530-exterior.jpg';

import terrea530Lifestyle from '@/assets/products/warema/terrea-530-lifestyle.jpg';
import climaraW10Conference from '@/assets/products/warema/climara-w10a-conference.jpg';

import hellaVentur from '@/assets/products/hella/terrassendach-ventur.png';
import climaraW9Patio from '@/assets/products/warema/climara-w9-patio.jpg';
import sg6840Lifestyle from '@/assets/products/silentgliss/sg6840-living.jpg';

import terreaK55RedHouse from '@/assets/products/warema/terrea-k55-red-house.jpg';
import lamaxaL70Pool from '@/assets/products/warema/lamaxa-l70-aerial-pool.jpg';
import sg5600Pair from '@/assets/products/silentgliss/sg5600-streamlined-pair.jpg';
import pereaP60Autumn from '@/assets/products/warema/perea-p60-autumn.jpg';
import climaraW19 from '@/assets/products/warema/climara-w19-architectural.jpg';

import hellaJalousienLight from '@/assets/products/hella/hella-innenjalousien-light.jpg';
import hellaJalousienOffice from '@/assets/products/hella/hella-innenjalousien-office.jpg';

import terrea700sDeck from '@/assets/products/warema/terrea-700s-deck.jpg';
import hellaPlisseeSkylight from '@/assets/products/hella/hella-plissee-skylight.jpg';
import terreaK60Lifestyle from '@/assets/products/warema/terrea-k60-lifestyle.jpg';
import climaraW7Exterior from '@/assets/products/warema/climara-w7-exterior.jpg';
import hellaInnenrolloOffice from '@/assets/products/hella/hella-innenrollo-office.jpg';
import pereaGallery from '@/assets/products/warema/perea-gallery2.webp';

import lamaxaL70StoneHouse from '@/assets/products/warema/lamaxa-l70-stone-house.jpg';
import raffstorenHero from '@/assets/products/warema/raffstoren-hero.webp';
import raffstorenTopmounted from '@/assets/products/warema/raffstoren-topmounted.jpg';
import rollladenFrontmounted from '@/assets/products/warema/rollladen-frontmounted.jpg';
import easyzip from '@/assets/products/warema/easyzip.webp';
import sg5600Bedroom from '@/assets/products/silentgliss/sg5600-bedroom.jpg';

export interface HeroSlide {
  src: string;
  caption: string;
  alt: LocalizedText;
  /** Focal point: the hero window is close to square on desktop and wide on phones. */
  position: string;
}

export const heroSlides: HeroSlide[] = [
  {
    src: pereaGallery,
    caption: 'WAREMA Perea',
    position: '22% 50%',
    alt: {
      ru: 'Светлая терраса с перголой WAREMA Perea и видом на горы',
      hy: 'Լուսավոր տեռաս WAREMA Perea պերգոլայով և լեռների տեսարանով',
      en: 'Sunlit terrace with a WAREMA Perea pergola and a mountain view',
    },
  },
  {
    src: terrea700sPool,
    caption: 'WAREMA Terrea 700S',
    position: '60% 50%',
    alt: {
      ru: 'Современный дом у бассейна с маркизой WAREMA Terrea над террасой',
      hy: 'Ժամանակակից տուն լողավազանի մոտ՝ WAREMA Terrea մարկիզայով տեռասի վրա',
      en: 'Modern house by a pool with a WAREMA Terrea awning over the terrace',
    },
  },
  {
    src: sg2360Seaside,
    caption: 'Silent Gliss 2360',
    position: '30% 50%',
    alt: {
      ru: 'Светлая гостиная у моря с римскими шторами Silent Gliss',
      hy: 'Լուսավոր հյուրասենյակ ծովի ափին՝ Silent Gliss հռոմեական վարագույրներով',
      en: 'Bright seaside living room with Silent Gliss Roman blinds',
    },
  },
  {
    src: hellaInnenrolloLoft,
    caption: 'HELLA Innenrollo',
    position: '50% 50%',
    alt: {
      ru: 'Светлая гостиная с рулонными шторами HELLA',
      hy: 'Լուսավոր հյուրասենյակ HELLA ռուլոնային վարագույրներով',
      en: 'Bright living room with HELLA roller blinds',
    },
  },
];

export const taskImages = {
  private: terrea530Lifestyle,
  projects: climaraW10Conference,
};

export const brandVisuals: Record<'hella' | 'warema' | 'silent-gliss', { image: string; caption: string }> = {
  hella: { image: hellaVentur, caption: 'HELLA VENTUR' },
  warema: { image: climaraW9Patio, caption: 'WAREMA Climara' },
  'silent-gliss': { image: sg6840Lifestyle, caption: 'Silent Gliss 6840' },
};

export interface Flagship {
  name: string;
  brand: string;
  image: string;
  categorySlug: string;
  tagline: LocalizedText;
}

export const flagships: Flagship[] = [
  {
    name: 'Terrea K55',
    brand: 'WAREMA',
    image: terreaK55RedHouse,
    categorySlug: 'patio-awnings',
    tagline: {
      ru: 'Кассетная маркиза для террас и балконов',
      hy: 'Կասետային մարկիզա տեռասների և պատշգամբների համար',
      en: 'Cassette awning for terraces and balconies',
    },
  },
  {
    name: 'Lamaxa L70',
    brand: 'WAREMA',
    image: lamaxaL70Pool,
    categorySlug: 'pergolas',
    tagline: {
      ru: 'Биоклиматическая крыша с поворотными ламелями',
      hy: 'Բիոկլիմայական տանիք պտտվող լամելներով',
      en: 'Bioclimatic roof with rotating louvres',
    },
  },
  {
    name: 'SG 5600',
    brand: 'Silent Gliss',
    image: sg5600Pair,
    categorySlug: 'curtain-tracks',
    tagline: {
      ru: 'Бесшумный электрокарниз',
      hy: 'Անաղմուկ էլեկտրական կարնիզ',
      en: 'Whisper-quiet electric curtain track',
    },
  },
  {
    name: 'Perea P60',
    brand: 'WAREMA',
    image: pereaP60Autumn,
    categorySlug: 'pergolas',
    tagline: {
      ru: 'Пергола-маркиза с тканевой крышей',
      hy: 'Պերգոլա-մարկիզա գործվածքային տանիքով',
      en: 'Pergola awning with a fabric roof',
    },
  },
  {
    name: 'Climara W19',
    brand: 'WAREMA',
    image: climaraW19,
    categorySlug: 'conservatory',
    tagline: {
      ru: 'Защита зимнего сада от перегрева',
      hy: 'Ձմեռային այգու պաշտպանություն գերտաքացումից',
      en: 'Overheating protection for conservatories',
    },
  },
];

export const advantagesImage = hellaJalousienLight;
export const contactImage = hellaJalousienOffice;

export interface InspirationItem {
  src: string;
  caption: string;
}

export const inspiration: InspirationItem[] = [
  { src: terrea700sDeck, caption: 'WAREMA Terrea 700S' },
  { src: hellaPlisseeSkylight, caption: 'HELLA Plissee' },
  { src: terreaK60Lifestyle, caption: 'WAREMA Terrea K60' },
  { src: hellaInnenrolloOffice, caption: 'HELLA Innenrollo' },
  { src: climaraW7Exterior, caption: 'WAREMA Climara W7' },
];

export const pageHeroes = {
  solutions: pereaP70Lakeside,
  services: climaraW7Exterior,
  about: lamaxaL70StoneHouse,
  portfolio: lamaxaL70Hero,
  contacts: hellaPlisseeSkylight,
};

// Stand-ins until real project photos arrive; order matches `portfolio.projects` in translations.
export const portfolioIllustrations = [
  raffstorenHero,
  terrea530Exterior,
  raffstorenTopmounted,
  rollladenFrontmounted,
  sg6840Lifestyle,
  easyzip,
  pereaP70Lakeside,
  sg5600Bedroom,
];
