import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Tag,
  Truck,
  ShieldCheck,
  Sparkles,
  Play,
  Pause,
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import heroBirdsCompanion from '../../assets/hero-birds-companion.jpg';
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
      : 'Shop hand-tamed birds, flight cages, seed blends, perches & toys in India’s trusted online pet shop.';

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
      video: '/assets/videos/hero-parakeet-4k.webm',
      videoType: 'video/webm',
      imageAlt: 'Vibrant 4K Alexandrine parakeet perched in sunlit foliage',
      bg: '#F7F3EC',
      imgPos: 'center 25%',
    },
    {
      id: 'cages-deal',
      badge: 'FLAT 30% OFF • LIMITED TIME OFFER',
      badgeTone: '#D9381E',
      title: 'Playtop Flight Cages & Habitat Kits',
      subtitle:
        'Heavy-duty matte wrought-iron bird homes with slide-out cleaning trays, steel bowls & playtops — save up to ₹1,500 today.',
      highlight: 'Includes 2 wooden perches & 4 stainless bowls',
      primaryCta: {
        text: 'Shop Cages & Homes',
        to: '/accessories?category=Cages',
      },
      secondaryCta: {
        text: 'Shop Toys & Swings',
        to: '/accessories?category=Toys',
      },
      image: '/assets/hero/hero-cages.jpg',
      imageAlt: 'Dark charcoal playtop bird flight cage with green cheek conure on top',
      bg: '#F5F2EB',
      imgPos: 'right 12%',
    },
    {
      id: 'nutrition-deals',
      badge: 'FRESH HARVEST • FREE SHIPPING ₹999+',
      badgeTone: '#D9381E',
      title: 'Up to 28% Off Daily Seed Blends & Treats',
      subtitle:
        'Clean dust-free millet sprays, sprouted seeds, fortified pellets, and mineral blocks sealed fresh for bright plumage.',
      highlight: 'Bundle 2+ nutrition packs for extra store savings',
      primaryCta: {
        text: 'Shop Food & Treats',
        to: '/accessories?category=Food',
      },
      secondaryCta: {
        text: 'Shop Waterers & Bowls',
        to: '/accessories?category=Waterers',
      },
      image: '/assets/hero/hero-nutrition.jpg',
      video: '/assets/videos/hero-cockatiel.webm',
      videoType: 'video/webm',
      imageAlt: '4K cockatiels perched in daylight',
      bg: '#F7F5F0',
      imgPos: 'right 22%',
    },
    {
      id: 'pet-birds',
      badge: 'VET-CHECKED PETS • SAFE DELIVERY',
      badgeTone: '#1B3B22',
      title: 'Hand-Tamed Pet Birds Starting ₹4,500',
      subtitle:
        'Socialized budgies, cockatiels, cinnamon & green cheek conures weaned on pellets & fresh chop with vet health records.',
      highlight: '100% Vet-checked • 7-day post-arrival support',
      primaryCta: {
        text: 'Shop Pet Birds',
        to: '/birds',
      },
      secondaryCta: {
        text: 'Take 60s Bird Quiz',
        to: '/quiz',
      },
      image: heroBirdsCompanion,
      video: '/assets/videos/hero-budgies-4k.webm',
      videoType: 'video/webm',
      imageAlt: '4K budgerigar pair preening on natural branch',
      bg: '#F3EEE4',
      imgPos: 'center 25%',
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
  }, [activeIndex, reducedMotion]);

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

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || reducedMotion) return undefined;
    const timer = window.setInterval(goNext, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion, goNext]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    ['/assets/hero/hero-playstand.jpg', '/assets/hero/hero-cages.jpg', '/assets/hero/hero-nutrition.jpg', heroBirdsCompanion].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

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
          height: calc(100dvh - var(--ft-nav-h, 118px));
          min-height: 440px;
          padding-bottom: 10px;
          box-sizing: border-box;
        }
        .ft-full-banner {
          position: relative;
          width: 100%;
          flex: 1 1 0%;
          min-height: 220px;
          overflow: hidden;
          border-bottom: 1px solid #E5E0D8;
          display: flex;
          align-items: center;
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
          padding: 14px clamp(46px, 4.2vw, 64px) 28px;
          box-sizing: border-box;
        }
        .ft-banner-copy {
          max-width: clamp(295px, 27vw, 370px);
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.44) 0%,
            rgba(250, 248, 245, 0.22) 100%
          );
          backdrop-filter: blur(20px) saturate(185%);
          -webkit-backdrop-filter: blur(20px) saturate(185%);
          border: 1px solid rgba(255, 255, 255, 0.58);
          border-radius: 16px;
          padding: clamp(13px, 1.5vh, 18px) clamp(14px, 1.5vw, 20px);
          box-shadow:
            0 12px 34px rgba(15, 32, 18, 0.16),
            inset 0 1px 0 rgba(255, 255, 255, 0.78);
        }
        .ft-banner-title {
          font-size: clamp(1.18rem, 1.65vw, 1.58rem);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.025em;
          color: #0D2010;
          text-shadow: 0 1px 10px rgba(255, 255, 255, 0.72);
          margin: 6px 0 5px;
        }
        .ft-banner-sub {
          font-size: clamp(0.75rem, 0.85vw, 0.83rem);
          line-height: 1.4;
          color: #1A2F1D;
          font-weight: 500;
          text-shadow: 0 1px 8px rgba(255, 255, 255, 0.65);
          margin: 0 0 9px;
        }
        .ft-banner-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 4;
          width: 38px;
          height: 38px;
          border-radius: 999px;
          border: 1px solid #DFD9CE;
          background: rgba(255, 255, 255, 0.94);
          color: #152B17;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(21, 43, 23, 0.12);
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .ft-banner-arrow:hover {
          background: #1B3B22;
          color: #FFFFFF;
          border-color: #1B3B22;
        }
        .ft-store-dock {
          width: 100%;
          flex: 0 0 auto;
          padding: 9px clamp(10px, 1.4vw, 20px) 0;
          box-sizing: border-box;
        }
        .ft-store-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 10px;
        }
        .ft-store-card {
          background-color: #FFFFFF;
          border: 1px solid #E5E0D8;
          border-radius: 12px;
          padding: 9px 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, box-shadow 0.22s ease;
        }
        .ft-store-card:hover {
          transform: translateY(-2px);
          border-color: #1B3B22;
          box-shadow: 0 8px 18px rgba(21, 43, 23, 0.08);
        }
        .ft-store-thumb {
          width: 56px;
          height: 56px;
          flex-shrink: 0;
          border-radius: 9px;
          overflow: hidden;
          border: 1px solid rgba(21, 43, 23, 0.07);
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
          padding: 6px 14px;
          background-color: #FFFFFF;
          border: 1px solid #E5E0D8;
          border-radius: 10px;
          font-size: 0.77rem;
          color: #364538;
          font-weight: 600;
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
            min-height: calc(100dvh - var(--ft-nav-h, 118px));
          }
          .ft-store-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .ft-full-banner {
            min-height: clamp(270px, 38dvh, 380px);
          }
        }
        @media (max-width: 720px) {
          .ft-hero-section {
            height: auto;
            min-height: calc(100dvh - var(--ft-nav-h, 82px));
            padding-bottom: 10px;
          }
          .ft-full-banner {
            height: auto;
            min-height: 0;
            flex: 1 1 auto;
            flex-direction: column;
            align-items: stretch;
          }
          .ft-banner-bg {
            position: relative;
            height: clamp(190px, 30dvh, 260px);
            flex: 1 1 auto;
            order: 1;
            object-position: 86% 18% !important;
          }
          .ft-banner-scrim {
            display: none;
          }
          .ft-banner-inner {
            order: 2;
            flex: 0 0 auto;
            padding: 12px 14px 36px;
            background-color: #FAF8F5;
          }
          .ft-banner-copy {
            max-width: 100%;
            background: transparent;
            backdrop-filter: none;
            -webkit-backdrop-filter: none;
            border: none;
            border-radius: 0;
            padding: 0;
            box-shadow: none;
          }
          .ft-banner-title {
            font-size: 1.32rem;
            margin: 6px 0 5px;
          }
          .ft-banner-sub {
            font-size: 0.81rem;
            margin-bottom: 9px;
          }
          .ft-banner-arrow {
            top: 95px;
            width: 32px;
            height: 32px;
          }
          .ft-store-dock {
            padding-top: 8px;
          }
          .ft-store-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }
          .ft-store-card {
            padding: 8px;
            gap: 8px;
          }
          .ft-store-thumb {
            width: 46px;
            height: 46px;
          }
          .ft-trust-bar {
            justify-content: flex-start;
            font-size: 0.72rem;
            padding: 7px 10px;
            margin-top: 8px;
          }
        }
      `}</style>

      {/* 1. Full-Bleed E-Commerce Hero Image Carousel */}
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
        {activeSlide.video && !reducedMotion ? (
          <video
            key={activeSlide.id}
            ref={videoRef}
            poster={activeSlide.image}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label={activeSlide.imageAlt}
            className="ft-banner-bg"
            style={{ objectPosition: activeSlide.imgPos }}
          >
            <source src={activeSlide.video} type={activeSlide.videoType || 'video/mp4'} />
          </video>
        ) : (
          <img
            key={activeSlide.id}
            src={activeSlide.image}
            alt={activeSlide.imageAlt}
            className="ft-banner-bg"
            style={{ objectPosition: activeSlide.imgPos }}
          />
        )}

        <div aria-hidden="true" className="ft-banner-scrim" />

        <div className="ft-banner-inner">
          <div className="ft-banner-copy">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                backgroundColor: activeSlide.badgeTone,
                color: '#FFFFFF',
                padding: '3px 9px',
                borderRadius: '999px',
                fontSize: '0.62rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
              }}
            >
              <Tag size={10} />
              {activeSlide.badge}
            </span>

            <h1 className="ft-banner-title">{activeSlide.title}</h1>
            <p className="ft-banner-sub">{activeSlide.subtitle}</p>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                backgroundColor: 'rgba(255, 255, 255, 0.72)',
                border: '1px solid rgba(255, 255, 255, 0.85)',
                borderRadius: '999px',
                padding: '3px 9px',
                marginBottom: '10px',
                fontSize: '0.7rem',
                fontWeight: 600,
                color: '#142D18',
              }}
            >
              <Sparkles size={11} color="#D9381E" />
              {activeSlide.highlight}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '7px',
                alignItems: 'center',
              }}
            >
              <Link
                to={activeSlide.primaryCta.to}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  backgroundColor: '#D9381E',
                  color: '#FFFFFF',
                  padding: '8px 14px',
                  borderRadius: '999px',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  textDecoration: 'none',
                  boxShadow: '0 6px 14px rgba(217, 56, 30, 0.25)',
                }}
              >
                {activeSlide.primaryCta.text}
                <ArrowRight size={13} />
              </Link>

              <Link
                to={activeSlide.secondaryCta.to}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  backgroundColor: 'rgba(255, 255, 255, 0.78)',
                  color: '#152B17',
                  border: '1px solid rgba(255, 255, 255, 0.9)',
                  padding: '7px 12px',
                  borderRadius: '999px',
                  fontWeight: 600,
                  fontSize: '0.76rem',
                  textDecoration: 'none',
                }}
              >
                {activeSlide.secondaryCta.text}
              </Link>
            </div>
          </div>
        </div>

        {/* Edge Prev / Next Buttons */}
        <button
          type="button"
          className="ft-banner-arrow"
          style={{ left: '10px' }}
          onClick={goPrev}
          aria-label="Previous hero banner"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          className="ft-banner-arrow"
          style={{ right: '10px' }}
          onClick={goNext}
          aria-label="Next hero banner"
        >
          <ChevronRight size={18} />
        </button>

        {/* Bottom Centered Slide Pills + Pause */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '8px',
            transform: 'translateX(-50%)',
            zIndex: 4,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: 'rgba(255,255,255,0.94)',
            border: '1px solid #E5E0D8',
            padding: '4px 10px',
            borderRadius: '999px',
            boxShadow: '0 4px 10px rgba(21, 43, 23, 0.08)',
          }}
        >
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
                  backgroundColor: isActive ? '#D9381E' : '#C7C0B4',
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
              color: '#364538',
              display: 'inline-flex',
              alignItems: 'center',
              padding: '0 2px 0 6px',
              cursor: 'pointer',
              borderLeft: '1px solid #E5E0D8',
              marginLeft: '3px',
            }}
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
          </button>
        </div>
      </div>

      {/* 2. Full-Width Storefront Deal Tiles + Trust Bar (Fits cleanly in first screen) */}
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
                    color: '#152B17',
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
                    color: '#5C695E',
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
                    color: '#1B3B22',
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
            <Truck size={14} color="#1B3B22" />
            Free pan-India delivery on supplies ₹999+
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ShieldCheck size={14} color="#1B3B22" />
            100% Vet-checked birds &amp; pet-safe gear
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Tag size={14} color="#D9381E" />
            Use code <strong style={{ color: '#152B17' }}>FEATHER10</strong> for extra 10% off
          </span>
        </div>
      </div>
    </section>
  );
}
