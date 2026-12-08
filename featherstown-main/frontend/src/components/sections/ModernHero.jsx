import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Tag,
  Truck,
  ShieldCheck,
  Sparkles,
  Play,
  Pause,
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import cinnamonCrop from '../../assets/birds/crop-cinnamon-conure.webp';

const LEGACY_TITLES = [
  'companion birds raised for peaceful homes',
  'hand-raised companion birds for thoughtful homes',
  'gentle companion birds, raised with care',
];

const STORE_DEAL_CARDS = [
  {
    id: 'cages',
    badge: 'FLAT 30% OFF',
    badgeBg: '#D9381E',
    title: 'Playtop Flight Cages',
    subtitle: 'Starter & large aviary homes',
    priceLine: 'Save up to ₹1,500',
    to: '/accessories?category=Cages',
    image: '/assets/products/flight-cage.jpg',
    bg: '#F3F7F4',
  },
  {
    id: 'food',
    badge: 'UP TO 28% OFF',
    badgeBg: '#D9381E',
    title: 'Food & Seed Blends',
    subtitle: 'Fresh pellet & millet nutrition',
    priceLine: 'Starting ₹199',
    to: '/accessories?category=Food',
    image: '/assets/products/seed-blend.jpg',
    bg: '#FAF6F0',
  },
  {
    id: 'toys',
    badge: 'BESTSELLER',
    badgeBg: '#1B3B22',
    title: 'Foraging Toys & Swings',
    subtitle: 'Chew blocks, bells & cotton',
    priceLine: 'Starting ₹449',
    to: '/accessories?category=Toys',
    image: '/assets/products/foraging-toy.jpg',
    bg: '#FCF2EE',
  },
  {
    id: 'perches',
    badge: '33% OFF',
    badgeBg: '#D9381E',
    title: 'Java Wood Perches',
    subtitle: 'Natural claw-trimming grip',
    priceLine: 'Now ₹799',
    to: '/accessories?category=Perches',
    image: '/assets/products/java-perch.jpg',
    bg: '#FAF8F5',
  },
  {
    id: 'waterers',
    badge: 'FROM ₹399',
    badgeBg: '#1B3B22',
    title: 'Waterers & Steel Bowls',
    subtitle: 'No-drip clamp & cage feeders',
    priceLine: 'Free ship ₹999+',
    to: '/accessories?category=Waterers',
    image: '/assets/products/waterer.jpg',
    bg: '#F2F6F8',
  },
  {
    id: 'birds',
    badge: 'VET CHECKED',
    badgeBg: '#1B3B22',
    title: 'Hand-Tamed Pet Birds',
    subtitle: 'Conures, cockatiels & more',
    priceLine: 'From ₹4,500',
    to: '/birds',
    image: cinnamonCrop,
    bg: '#F5F7F2',
    isPortrait: true,
  },
];

export default function ModernHero() {
  const { settings } = useSettings();

  const rawTitle = (settings?.heroTitle || '').trim();
  const isLegacyTitle =
    !rawTitle || LEGACY_TITLES.some((t) => rawTitle.toLowerCase().includes(t));
  const slideOneTitle = isLegacyTitle
    ? 'Everything Your Pet Bird Needs, Delivered.'
    : rawTitle;

  const slideOneSub =
    (settings?.heroSubtitle || '').trim() &&
      !settings.heroSubtitle.toLowerCase().includes('calm')
      ? settings.heroSubtitle
      : 'Hand-tamed companion birds, flight cages & organic seed blends delivered across India.';

  const customHeroImg = (settings?.heroImage || '').trim();
  const slideOneImage =
    customHeroImg && customHeroImg.startsWith('http')
      ? customHeroImg
      : '/assets/hero/hero-playstand.jpg';

  const slides = [
    {
      id: 'mega-sale',
      badge: 'MEGA PET SALE • CODE FEATHER10',
      badgeTone: '#D9381E',
      title: slideOneTitle,
      subtitle: slideOneSub,
      highlight: 'Extra 10% OFF sitewide + Free shipping over ₹999',
      primaryCta: {
        text: settings?.heroCtaText || 'Shop All Deals',
        to: settings?.heroCtaLink || '/accessories',
      },
      secondaryCta: {
        text: settings?.heroSecondaryCtaText || 'Shop Pet Birds',
        to: settings?.heroSecondaryCtaLink || '/birds',
      },
      image: slideOneImage,
      imageAlt: 'Vibrant companion parrots perched in natural greenery',
      bg: '#F7F3EC',
      imgPos: 'center center',
    },
    {
      id: 'cages-deal',
      badge: 'FLAT 30% OFF • LIMITED TIME OFFER',
      badgeTone: '#D9381E',
      title: 'Playtop Flight Cages & Habitat Kits',
      subtitle:
        'Wrought-iron bird homes with slide-out trays, steel bowls & playtops — save up to ₹1,500.',
      highlight: 'Includes 2 wooden perches & 4 stainless bowls',
      primaryCta: {
        text: 'Shop Cages & Homes',
        to: '/accessories?category=Cages',
      },
      secondaryCta: {
        text: 'Shop Toys & Swings',
        to: '/accessories?category=Toys',
      },
      image: slideOneImage,
      imageAlt: 'Vibrant companion parrots perched in natural greenery',
      bg: '#F5F2EB',
      imgPos: 'center center',
    },
    {
      id: 'nutrition-deals',
      badge: 'FRESH HARVEST • FREE SHIPPING ₹999+',
      badgeTone: '#D9381E',
      title: 'Up to 28% Off Daily Seed Blends & Treats',
      subtitle:
        'Dust-free millet sprays, sprouted seeds, fortified pellets & mineral blocks sealed fresh.',
      highlight: 'Bundle 2+ nutrition packs for extra savings',
      primaryCta: {
        text: 'Shop Food & Treats',
        to: '/accessories?category=Food',
      },
      secondaryCta: {
        text: 'Shop Waterers',
        to: '/accessories?category=Waterers',
      },
      image: slideOneImage,
      imageAlt: 'Vibrant companion parrots perched in natural greenery',
      bg: '#F7F5F0',
      imgPos: 'center center',
    },
    {
      id: 'pet-birds',
      badge: 'HAND-TAMED COMPANIONS',
      badgeTone: '#1B3B22',
      title: 'Hand-Tamed Pet Birds Starting ₹4,500',
      subtitle:
        'Socialized budgies, cockatiels & conures raised on organic pellets and fresh chop.',
      highlight: '100% Vet-checked • 7-day post-arrival support',
      primaryCta: {
        text: 'Shop Pet Birds',
        to: '/birds',
      },
      secondaryCta: {
        text: 'Take 60s Bird Quiz',
        to: '/quiz',
      },
      image: slideOneImage,
      imageAlt: 'Vibrant companion parrots perched in natural greenery',
      bg: '#F3EEE4',
      imgPos: 'center center',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [navHeight, setNavHeight] = useState(118);
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (reducedMotion) {
      vid.pause();
    } else {
      vid.play?.().catch(() => {});
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const measureNav = () => {
      const headerEl = document.querySelector('header');
      if (headerEl) {
        const h = Math.round(headerEl.getBoundingClientRect().height);
        if (h > 40 && h < 260) {
          setNavHeight(h);
        }
      }
    };
    measureNav();
    const headerEl = document.querySelector('header');
    let ro;
    if (headerEl && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measureNav);
      ro.observe(headerEl);
    }
    window.addEventListener('resize', measureNav);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measureNav);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || reducedMotion) return undefined;
    const timer = window.setInterval(goNext, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion, goNext]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const img = new Image();
    img.src = slideOneImage;
  }, [slideOneImage]);

  const activeSlide = slides[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="ft-hero-section"
      aria-label="Featured pet shop deals and categories"
      style={{
        '--ft-nav-h': `${navHeight}px`,
        width: '100%',
        backgroundColor: '#FAF8F5',
        borderBottom: '1px solid #E5E0D8',
      }}
    >
      <style>{`
        .ft-hero-section {
          display: flex;
          flex-direction: column;
          height: auto;
          min-height: 0;
          padding-bottom: 0;
          box-sizing: border-box;
        }
        .ft-full-banner {
          position: relative;
          width: 100%;
          flex: 0 0 auto;
          height: clamp(650px, calc(100dvh - var(--ft-nav-h, 118px)), 880px);
          min-height: 650px;
          overflow: hidden;
          display: flex;
          align-items: center;
        }
        .ft-video-stage {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 1;
        }
        .ft-banner-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 1;
          transition: opacity 0.35s ease;
        }
        .ft-banner-scrim {
          display: none;
        }
        .ft-banner-inner {
          position: relative;
          z-index: 3;
          width: 100%;
          padding: 18px clamp(18px, 2vw, 30px) 186px;
          box-sizing: border-box;
        }
        .ft-banner-copy {
          max-width: clamp(310px, 27vw, 420px);
          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.16) 0%,
            rgba(12, 28, 15, 0.18) 54%,
            rgba(255, 255, 255, 0.08) 100%
          );
          backdrop-filter: blur(26px) saturate(195%) brightness(1.06);
          -webkit-backdrop-filter: blur(26px) saturate(195%) brightness(1.06);
          border: 1px solid rgba(255, 255, 255, 0.44);
          border-radius: 20px;
          padding: clamp(16px, 2.2vh, 24px) clamp(18px, 1.8vw, 24px);
          box-shadow:
            0 20px 48px rgba(6, 16, 8, 0.24),
            inset 0 1px 0 rgba(255, 255, 255, 0.68),
            inset 1px 0 0 rgba(255, 255, 255, 0.24),
            inset 0 -1px 0 rgba(255, 255, 255, 0.16);
        }
        .ft-banner-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: rgba(255, 255, 255, 0.14);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.36);
          color: #FFFFFF;
          padding: 3px 9px;
          border-radius: 999px;
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
        }
        .ft-banner-title {
          font-size: clamp(1.18rem, 1.62vw, 1.54rem);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.025em;
          color: #FFFFFF;
          text-shadow: 0 1px 8px rgba(0, 0, 0, 0.45);
          margin: 9px 0 6px;
        }
        .ft-banner-sub {
          font-size: clamp(0.75rem, 0.84vw, 0.82rem);
          line-height: 1.45;
          color: rgba(248, 252, 248, 0.94);
          text-shadow: 0 1px 5px rgba(0, 0, 0, 0.4);
          font-weight: 400;
          margin: 0 0 10px;
        }
        .ft-banner-perk {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 0 11px;
          border-top: 1px solid rgba(255, 255, 255, 0.22);
          font-size: 0.72rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.96);
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.38);
        }
        .ft-banner-cta-primary {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background-color: #D9381E;
          color: #FFFFFF;
          padding: 8px 15px;
          border-radius: 999px;
          font-weight: 700;
          font-size: 0.78rem;
          text-decoration: none;
          box-shadow: 0 6px 16px rgba(217, 56, 30, 0.34);
          transition: transform 0.18s ease, background-color 0.18s ease;
        }
        .ft-banner-cta-primary:hover {
          background-color: #C22F17;
          transform: translateY(-1px);
        }
        .ft-banner-cta-secondary {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: rgba(255, 255, 255, 0.14);
          backdrop-filter: blur(10px);
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.34);
          padding: 7px 13px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 0.76rem;
          text-decoration: none;
          transition: background-color 0.18s ease, border-color 0.18s ease;
        }
        .ft-banner-cta-secondary:hover {
          background: rgba(255, 255, 255, 0.24);
          border-color: rgba(255, 255, 255, 0.55);
        }
        .ft-banner-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          align-items: center;
        }
        .ft-banner-dots {
          position: absolute;
          left: 50%;
          bottom: 156px;
          transform: translateX(-50%);
          z-index: 5;
          display: flex;
          align-items: center;
          gap: 6px;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.16) 0%,
            rgba(12, 28, 15, 0.26) 100%
          );
          backdrop-filter: blur(22px) saturate(190%);
          -webkit-backdrop-filter: blur(22px) saturate(190%);
          border: 1px solid rgba(255, 255, 255, 0.42);
          padding: 5px 11px;
          border-radius: 999px;
          box-shadow:
            0 6px 18px rgba(6, 16, 8, 0.22),
            inset 0 1px 0 rgba(255, 255, 255, 0.55);
        }
        .ft-store-dock {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 4;
          width: 100%;
          padding: 28px clamp(10px, 1.4vw, 20px) 12px;
          box-sizing: border-box;
          background: linear-gradient(
            180deg,
            rgba(8, 20, 10, 0) 0%,
            rgba(8, 20, 10, 0.26) 44%,
            rgba(8, 20, 10, 0.48) 100%
          );
        }
        .ft-store-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 10px;
        }
        .ft-store-card {
          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.16) 0%,
            rgba(12, 28, 15, 0.26) 58%,
            rgba(255, 255, 255, 0.08) 100%
          );
          backdrop-filter: blur(24px) saturate(185%) brightness(1.05);
          -webkit-backdrop-filter: blur(24px) saturate(185%) brightness(1.05);
          border: 1px solid rgba(255, 255, 255, 0.38);
          border-radius: 14px;
          padding: 9px 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          box-shadow:
            0 10px 26px rgba(6, 16, 8, 0.20),
            inset 0 1px 0 rgba(255, 255, 255, 0.56),
            inset 0 -1px 0 rgba(255, 255, 255, 0.14);
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, box-shadow 0.22s ease, background 0.2s ease;
        }
        .ft-store-card:hover {
          transform: translateY(-2px);
          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.24) 0%,
            rgba(12, 28, 15, 0.34) 58%,
            rgba(255, 255, 255, 0.14) 100%
          );
          border-color: rgba(255, 255, 255, 0.65);
          box-shadow:
            0 14px 32px rgba(6, 16, 8, 0.28),
            inset 0 1px 0 rgba(255, 255, 255, 0.72);
        }
        .ft-store-thumb {
          width: 56px;
          height: 56px;
          flex-shrink: 0;
          border-radius: 9px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.45);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ft-trust-bar {
          margin-top: 8px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 8px 18px;
          padding: 7px 14px;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.14) 0%,
            rgba(12, 28, 15, 0.26) 55%,
            rgba(255, 255, 255, 0.08) 100%
          );
          backdrop-filter: blur(22px) saturate(185%);
          -webkit-backdrop-filter: blur(22px) saturate(185%);
          border: 1px solid rgba(255, 255, 255, 0.36);
          border-radius: 12px;
          font-size: 0.77rem;
          color: rgba(255, 255, 255, 0.94);
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
          font-weight: 600;
          box-shadow:
            0 8px 22px rgba(6, 16, 8, 0.18),
            inset 0 1px 0 rgba(255, 255, 255, 0.50);
        }
        @media (max-width: 1380px) {
          .ft-store-thumb {
            width: 50px;
            height: 50px;
          }
          .ft-store-card {
            padding: 8px;
            gap: 8px;
          }
        }
        @media (max-width: 1180px) {
          .ft-hero-section {
            height: auto;
            min-height: 0;
            padding-bottom: 0;
          }
          .ft-store-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .ft-full-banner {
            flex: 0 0 auto;
            height: clamp(680px, 88vw, 780px);
            min-height: 680px;
            align-items: flex-start;
          }
          .ft-banner-inner {
            padding: 20px clamp(16px, 2vw, 28px) 270px;
          }
          .ft-banner-dots {
            bottom: 278px;
          }
        }
        @media (max-width: 720px) {
          .ft-hero-section {
            height: auto;
            min-height: 0;
            padding-bottom: 0;
          }
          .ft-full-banner {
            height: auto;
            min-height: 0;
            flex: 0 0 auto;
            flex-direction: column;
            align-items: stretch;
            border-bottom: none;
            background-color: #FAF8F5 !important;
          }
          .ft-video-stage {
            position: relative;
            inset: auto;
            width: 100%;
            height: clamp(470px, 68dvh, 610px);
            min-height: 470px;
            flex: 0 0 auto;
            order: 1;
          }
          .ft-banner-bg {
            position: absolute;
            inset: 0;
            height: 100%;
            min-height: 0;
            object-position: center center !important;
          }
          .ft-store-dock {
            padding: 24px 10px 8px;
          }
          .ft-store-grid {
            display: flex;
            flex-wrap: nowrap;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
            gap: 8px;
            -webkit-overflow-scrolling: touch;
          }
          .ft-store-grid::-webkit-scrollbar {
            display: none;
          }
          .ft-store-card {
            flex: 0 0 218px;
            scroll-snap-align: start;
            padding: 6px 8px;
            gap: 7px;
            border-radius: 10px;
          }
          .ft-store-thumb {
            width: 40px;
            height: 40px;
            border-radius: 7px;
          }
          .ft-trust-bar {
            margin-top: 6px;
            padding: 5px 10px;
            gap: 4px 10px;
            justify-content: center;
            text-align: center;
            font-size: 0.67rem;
          }
          .ft-banner-dots {
            top: auto;
            bottom: 174px;
            padding: 4px 10px;
          }
          .ft-banner-scrim {
            display: none;
          }
          .ft-banner-inner {
            order: 2;
            flex: 0 0 auto;
            padding: 8px 10px 10px;
            background:
              radial-gradient(circle at 18% 25%, rgba(34, 139, 78, 0.14), transparent 58%),
              radial-gradient(circle at 86% 80%, rgba(217, 56, 30, 0.08), transparent 52%),
              #F3EFE6;
          }
          .ft-banner-copy {
            max-width: 100%;
            height: 198px;
            box-sizing: border-box;
            background: linear-gradient(
              145deg,
              rgba(255, 255, 255, 0.72) 0%,
              rgba(255, 255, 255, 0.48) 100%
            );
            backdrop-filter: blur(22px) saturate(180%);
            -webkit-backdrop-filter: blur(22px) saturate(180%);
            border: 1px solid rgba(255, 255, 255, 0.88);
            border-radius: 16px;
            padding: 10px 12px;
            box-shadow:
              0 10px 28px rgba(21, 43, 23, 0.08),
              inset 0 1px 0 rgba(255, 255, 255, 0.95);
            display: flex;
            flex-direction: column;
          }
          .ft-banner-badge {
            align-self: flex-start;
            background: rgba(255, 255, 255, 0.72);
            border-color: rgba(27, 59, 34, 0.18);
            color: #1B3B22;
            text-shadow: none;
          }
          .ft-banner-title {
            font-size: clamp(1.06rem, 4.1vw, 1.22rem);
            line-height: 1.15;
            color: #152B17;
            text-shadow: none;
            margin: 5px 0 3px;
            min-height: calc(1.15em * 2);
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .ft-banner-sub {
            font-size: 0.75rem;
            line-height: 1.35;
            color: #4A594C;
            text-shadow: none;
            margin-bottom: 6px;
            min-height: calc(1.35em * 2);
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .ft-banner-perk {
            border-top-color: #EDE9E1;
            color: #152B17;
            text-shadow: none;
            padding: 5px 0 6px;
            font-size: 0.7rem;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .ft-banner-ctas {
            margin-top: auto;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
            width: 100%;
          }
          .ft-banner-cta-primary,
          .ft-banner-cta-secondary {
            justify-content: center;
            width: 100%;
            box-sizing: border-box;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            padding: 8px 10px;
            font-size: 0.76rem;
          }
          .ft-banner-cta-secondary {
            background: #FAF8F5;
            backdrop-filter: none;
            color: #152B17;
            border-color: #D8D1C5;
          }
        }
        @media (max-width: 420px) {
          .ft-banner-dots {
            top: auto;
            bottom: 174px;
          }
          .ft-banner-copy {
            height: 196px;
            padding: 9px 11px;
          }
          .ft-banner-cta-primary,
          .ft-banner-cta-secondary {
            padding: 8px;
            font-size: 0.72rem;
          }
        }
      `}</style>

      {/* Full-Bleed Hero Video with Category Dock Floating Along Bottom Edge */}
      <div
        className="ft-full-banner"
        role="region"
        aria-roledescription="carousel"
        aria-label="Pet shop seasonal deals"
        style={{ backgroundColor: activeSlide.bg }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <div className="ft-video-stage">
          {!reducedMotion ? (
            <video
              ref={videoRef}
              poster={slideOneImage}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Vibrant companion parrots perched in natural greenery"
              className="ft-banner-bg"
              style={{ objectPosition: 'center center' }}
            >
              <source src="/assets/videos/hero-parrots.mp4" type="video/mp4" />
            </video>
          ) : (
            <img
              src={slideOneImage}
              alt="Vibrant companion parrots perched in natural greenery"
              className="ft-banner-bg"
              style={{ objectPosition: 'center center' }}
            />
          )}

          <div aria-hidden="true" className="ft-banner-scrim" />

          {/* Centered Slide Pills + Pause */}
          <div className="ft-banner-dots">
            {slides.map((s, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show deal slide ${idx + 1}: ${s.title}`}
                  aria-current={isActive ? 'true' : 'false'}
                  style={{
                    width: isActive ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '999px',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    backgroundColor: isActive ? '#FF6247' : 'rgba(255, 255, 255, 0.45)',
                    transition:
                      'width 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease',
                  }}
                />
              );
            })}
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume slide rotation' : 'Pause slide rotation'}
              style={{
                border: 'none',
                background: 'transparent',
                color: 'rgba(255, 255, 255, 0.9)',
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0 2px 0 6px',
                cursor: 'pointer',
                borderLeft: '1px solid rgba(255, 255, 255, 0.25)',
                marginLeft: '3px',
              }}
            >
              {isPaused ? <Play size={12} /> : <Pause size={12} />}
            </button>
          </div>

          {/* Floating Category Deal Tiles + Delivery / Trust / Promo Strip Over Video Bottom */}
          <div className="ft-store-dock">
            <div className="ft-store-grid">
              {STORE_DEAL_CARDS.map((card) => (
                <Link key={card.id} to={card.to} className="ft-store-card">
                  <div
                    className="ft-store-thumb"
                    style={{ backgroundColor: card.bg }}
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: card.isPortrait ? 'cover' : 'contain',
                        objectPosition: card.isPortrait ? 'center top' : 'center',
                      }}
                    />
                  </div>

                  <div style={{ minWidth: 0, flex: 1 }}>
                    <span
                      style={{
                        display: 'inline-block',
                        backgroundColor: card.badgeBg,
                        color: '#FFFFFF',
                        fontSize: '0.56rem',
                        fontWeight: 800,
                        letterSpacing: '0.04em',
                        padding: '2px 6px',
                        borderRadius: '999px',
                        marginBottom: '2px',
                      }}
                    >
                      {card.badge}
                    </span>
                    <div
                      style={{
                        fontSize: '0.77rem',
                        fontWeight: 700,
                        color: '#FFFFFF',
                        textShadow: '0 1px 4px rgba(0, 0, 0, 0.35)',
                        lineHeight: 1.2,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {card.title}
                    </div>
                    <div
                      style={{
                        fontSize: '0.67rem',
                        color: 'rgba(240, 247, 241, 0.86)',
                        textShadow: '0 1px 3px rgba(0, 0, 0, 0.3)',
                        lineHeight: 1.25,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {card.subtitle}
                    </div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        color: '#A7F3D0',
                        textShadow: '0 1px 3px rgba(0, 0, 0, 0.3)',
                        marginTop: '2px',
                      }}
                    >
                      {card.priceLine}
                      <ArrowRight size={10} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="ft-trust-bar">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Truck size={14} color="#86EFAC" />
                Free pan-India delivery on supplies ₹999+
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={14} color="#86EFAC" />
                100% Vet-checked birds &amp; pet-safe gear
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Tag size={14} color="#FF7A63" />
                Use code <strong style={{ color: '#FFFFFF' }}>FEATHER10</strong> for extra 10% off
              </span>
            </div>
          </div>
        </div>

        <div className="ft-banner-inner">
          <div className="ft-banner-copy">
            <span className="ft-banner-badge">
              <span
                aria-hidden="true"
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '999px',
                  backgroundColor: activeSlide.badgeTone === '#D9381E' ? '#FF6B52' : '#6CE689',
                }}
              />
              {activeSlide.badge}
            </span>

            <h1 className="ft-banner-title">{activeSlide.title}</h1>
            <p className="ft-banner-sub">{activeSlide.subtitle}</p>

            <div className="ft-banner-perk">
              <Sparkles size={12} color="#FF7A63" style={{ flexShrink: 0 }} />
              <span>{activeSlide.highlight}</span>
            </div>

            <div className="ft-banner-ctas">
              <Link to={activeSlide.primaryCta.to} className="ft-banner-cta-primary">
                {activeSlide.primaryCta.text}
                <ArrowRight size={13} />
              </Link>

              <Link to={activeSlide.secondaryCta.to} className="ft-banner-cta-secondary">
                {activeSlide.secondaryCta.text}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
