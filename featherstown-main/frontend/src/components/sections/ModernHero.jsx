import React, { useEffect, useState, useCallback } from 'react';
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
import sunCrop from '../../assets/birds/crop-sun-conure.jpg';

const LEGACY_TITLES = [
  'companion birds raised for peaceful homes',
  'hand-raised companion birds for thoughtful homes',
  'gentle companion birds, raised with care',
];

const SIDE_DEALS = [
  {
    id: 'cages',
    badge: 'FLAT 30% OFF',
    badgeTone: '#D9381E',
    title: 'Playtop Flight Cages',
    subtitle: 'Heavy-duty powder-coated starter & upgrade homes',
    priceNote: 'Save up to ₹1,500',
    cta: 'Shop Cages',
    to: '/accessories?category=Cages',
    image: '/assets/products/flight-cage.jpg',
    bg: '#EDF3EE',
  },
  {
    id: 'toys',
    badge: 'NEW ARRIVALS',
    badgeTone: '#1B3B22',
    title: 'Foraging Toys & Swings',
    subtitle: 'Safe chewing blocks, bells & cotton perches',
    priceNote: 'From ₹449',
    cta: 'Shop Toys',
    to: '/accessories?category=Toys',
    image: '/assets/products/foraging-toy.jpg',
    bg: '#F7EFE9',
  },
];

const QUICK_DEAL_STRIP = [
  {
    id: 'food',
    tag: 'UP TO 28% OFF',
    title: 'Food & Seed Blends',
    caption: 'Daily pellet & millet nutrition',
    to: '/accessories?category=Food',
    image: '/assets/products/seed-blend.jpg',
  },
  {
    id: 'perches',
    tag: '33% OFF',
    title: 'Java Wood Perches',
    caption: 'Natural grip & claw trim',
    to: '/accessories?category=Perches',
    image: '/assets/products/java-perch.jpg',
  },
  {
    id: 'waterers',
    tag: 'FROM ₹399',
    title: 'Waterers & Bowls',
    caption: 'No-drip clamp & steel cups',
    to: '/accessories?category=Waterers',
    image: '/assets/products/waterer.jpg',
  },
  {
    id: 'quiz',
    tag: 'FREE 60S MATCH',
    title: 'Pet Bird Finder Quiz',
    caption: 'Find your ideal bird breed',
    to: '/quiz',
    image: sunCrop,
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
      : 'Shop hand-tamed birds, spacious cages, daily seed blends, java wood perches, and toys — curated in one pet store.';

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
      highlight: 'Extra 10% OFF sitewide + Free shipping ₹999+',
      primaryCta: {
        text: settings?.heroCtaText || 'Shop All Deals',
        to: settings?.heroCtaLink || '/accessories',
      },
      secondaryCta: {
        text: settings?.heroSecondaryCtaText || 'Shop Pet Birds',
        to: settings?.heroSecondaryCtaLink || '/birds',
      },
      image: slideOneImage,
      imageAlt: 'Cockatiel and conure enjoying a wooden playstand and foraging toys',
      fitMode: 'cover',
      bg: '#FAF8F5',
      stageBg: '#F3ECE2',
    },
    {
      id: 'pet-birds',
      badge: 'VET-CHECKED PETS • SAFE DELIVERY',
      badgeTone: '#1B3B22',
      title: 'Hand-Tamed Pet Birds Starting ₹4,500',
      subtitle:
        'Socialized budgies, cockatiels, lovebirds, and conures raised on pellet & fresh greens diets with health records.',
      highlight: '100% Vet-checked • 7-day post-arrival support',
      primaryCta: {
        text: 'Shop Pet Birds',
        to: '/birds',
      },
      secondaryCta: {
        text: 'Take Finder Quiz',
        to: '/quiz',
      },
      image: heroBirdsCompanion,
      imageAlt: 'Sun conure and cockatiel perched together',
      fitMode: 'cover',
      bg: '#F4F0E8',
      stageBg: '#EAE3D6',
    },
    {
      id: 'nutrition-deals',
      badge: 'FRESH HARVEST • FREE SHIPPING ₹999+',
      badgeTone: '#D9381E',
      title: 'Up to 28% Off Daily Seed Blends & Treats',
      subtitle:
        'Clean dust-free millet sprays, sprouted seeds, fortified pellets, and mineral blocks sealed fresh for bright plumage.',
      highlight: 'Bundle 2+ nutrition packs for extra savings',
      primaryCta: {
        text: 'Shop Food & Treats',
        to: '/accessories?category=Food',
      },
      secondaryCta: {
        text: 'Shop Bowls & Waterers',
        to: '/accessories?category=Waterers',
      },
      image: '/assets/hero/hero-nutrition.jpg',
      imageAlt: 'Bright green parrot beside natural fruity seed blend and wooden perch toys',
      fitMode: 'cover',
      bg: '#F7F5F0',
      stageBg: '#EFEAE0',
    },
    {
      id: 'flight-cages',
      badge: 'FLAT 30% OFF • LIMITED DEAL',
      badgeTone: '#D9381E',
      title: 'Spacious Playtop Flight Cages — Save ₹1,500',
      subtitle:
        'Heavy-duty matte wrought-iron cages with slide-out cleaning trays, stainless feeder cups, and wide bar doors.',
      highlight: 'Includes 2 wooden perches & 4 steel bowls',
      primaryCta: {
        text: 'Shop Cages & Homes',
        to: '/accessories?category=Cages',
      },
      secondaryCta: {
        text: 'Shop All Accessories',
        to: '/accessories',
      },
      image: '/assets/products/flight-cage.jpg',
      imageAlt: 'Deluxe playtop flight cage for pet birds',
      fitMode: 'contain',
      bg: '#EAF2EC',
      stageBg: '#FFFFFF',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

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

  const activeSlide = slides[activeIndex];

  return (
    <section
      aria-label="Featured pet shop deals and categories"
      style={{
        width: '100%',
        backgroundColor: '#FAF8F5',
        borderBottom: '1px solid #E5E0D8',
        paddingTop: '10px',
        paddingBottom: '14px',
      }}
    >
      <style>{`
        .ft-hero-wrap {
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
          padding: 0 clamp(10px, 1.4vw, 22px);
          box-sizing: border-box;
        }
        .ft-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 2.2fr) minmax(290px, 0.95fr);
          gap: 12px;
          align-items: stretch;
        }
        .ft-hero-carousel {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #E5E0D8;
          display: grid;
          grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
          min-height: clamp(290px, 39vh, 355px);
          align-items: stretch;
        }
        .ft-hero-slide-content {
          position: relative;
          z-index: 3;
          padding: 24px 24px 52px 28px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
        }
        .ft-hero-visual-panel {
          position: relative;
          min-height: 240px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 12px;
        }
        .ft-hero-title {
          font-size: clamp(1.45rem, 2.5vw, 2.35rem);
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.025em;
          color: #152B17;
          margin: 10px 0 8px;
        }
        .ft-hero-subtitle {
          font-size: clamp(0.84rem, 1vw, 0.94rem);
          line-height: 1.45;
          color: #364538;
          margin: 0 0 12px;
          max-width: 520px;
        }
        .ft-hero-side-col {
          display: grid;
          grid-template-rows: 1fr 1fr;
          gap: 12px;
        }
        .ft-hero-side-card {
          position: relative;
          border-radius: 16px;
          border: 1px solid #E5E0D8;
          padding: 14px 16px;
          display: grid;
          grid-template-columns: 1fr 94px;
          gap: 12px;
          align-items: center;
          text-decoration: none;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, box-shadow 0.25s ease;
        }
        .ft-hero-side-card:hover {
          transform: translateY(-2px);
          border-color: #C7D4C9;
          box-shadow: 0 10px 24px rgba(21, 43, 23, 0.08);
        }
        .ft-hero-strip {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
          margin-top: 10px;
        }
        .ft-hero-strip-card {
          background-color: #FFFFFF;
          border: 1px solid #E5E0D8;
          border-radius: 12px;
          padding: 9px 12px;
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, box-shadow 0.22s ease;
        }
        .ft-hero-strip-card:hover {
          transform: translateY(-2px);
          border-color: #1B3B22;
          box-shadow: 0 8px 20px rgba(21, 43, 23, 0.06);
        }
        .ft-nav-btn {
          width: 34px;
          height: 34px;
          border-radius: 999px;
          border: 1px solid #DFD9CE;
          background: rgba(255, 255, 255, 0.96);
          color: #152B17;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.2s ease, color 0.2s ease;
          box-shadow: 0 4px 10px rgba(21, 43, 23, 0.08);
        }
        .ft-nav-btn:hover {
          background: #1B3B22;
          color: #FFFFFF;
          border-color: #1B3B22;
        }
        .ft-trust-bar {
          margin-top: 10px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 10px 18px;
          padding: 8px 16px;
          background-color: #FFFFFF;
          border: 1px solid #E5E0D8;
          border-radius: 12px;
          font-size: 0.78rem;
          color: #364538;
          font-weight: 600;
        }
        @media (max-width: 1080px) {
          .ft-hero-grid {
            grid-template-columns: 1fr;
          }
          .ft-hero-side-col {
            grid-template-rows: auto;
            grid-template-columns: 1fr 1fr;
          }
          .ft-hero-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 720px) {
          .ft-hero-wrap {
            padding: 0 10px;
          }
          .ft-hero-carousel {
            grid-template-columns: 1fr;
            min-height: auto;
          }
          .ft-hero-slide-content {
            padding: 16px 16px 12px;
          }
          .ft-hero-visual-panel {
            min-height: 170px;
            max-height: 195px;
            padding: 8px 12px 52px;
          }
          .ft-hero-side-col {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .ft-hero-side-card {
            grid-template-columns: 1fr 78px;
            padding: 12px 14px;
          }
          .ft-hero-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }
          .ft-hero-strip-card {
            padding: 8px 9px;
            gap: 8px;
          }
          .ft-trust-bar {
            justify-content: flex-start;
            font-size: 0.74rem;
            padding: 8px 12px;
          }
        }
      `}</style>

      <div className="ft-hero-wrap">
        {/* Main Full-Width Deals Mosaic: Multi-Slide Carousel + 2 Side Promo Tiles */}
        <div className="ft-hero-grid">
          {/* Main Carousel */}
          <div
            className="ft-hero-carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="Pet shop seasonal deals"
            style={{ backgroundColor: activeSlide.bg }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            {/* Left Copy Column - Never covers the visual */}
            <div className="ft-hero-slide-content">
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: activeSlide.badgeTone,
                  color: '#FFFFFF',
                  padding: '5px 11px',
                  borderRadius: '999px',
                  fontSize: '0.69rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                }}
              >
                <Tag size={12} />
                {activeSlide.badge}
              </span>

              <h1 className="ft-hero-title">{activeSlide.title}</h1>
              <p className="ft-hero-subtitle">{activeSlide.subtitle}</p>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #DFD9CE',
                  borderRadius: '999px',
                  padding: '5px 12px',
                  marginBottom: '14px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: '#1B3B22',
                }}
              >
                <Sparkles size={13} color="#D9381E" />
                {activeSlide.highlight}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  alignItems: 'center',
                }}
              >
                <Link
                  to={activeSlide.primaryCta.to}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    backgroundColor: '#D9381E',
                    color: '#FFFFFF',
                    padding: '10px 18px',
                    borderRadius: '999px',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    textDecoration: 'none',
                    boxShadow: '0 6px 14px rgba(217, 56, 30, 0.22)',
                  }}
                >
                  {activeSlide.primaryCta.text}
                  <ArrowRight size={15} />
                </Link>

                <Link
                  to={activeSlide.secondaryCta.to}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: '#FFFFFF',
                    color: '#152B17',
                    border: '1px solid #C9C2B6',
                    padding: '9px 15px',
                    borderRadius: '999px',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    textDecoration: 'none',
                  }}
                >
                  {activeSlide.secondaryCta.text}
                </Link>
              </div>
            </div>

            {/* Right Visual Frame - Full visible image, uncropped & unobscured */}
            <div
              className="ft-hero-visual-panel"
              style={{ backgroundColor: activeSlide.stageBg }}
            >
              <img
                key={activeSlide.id}
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                style={{
                  width: '100%',
                  height: '100%',
                  maxHeight: '320px',
                  objectFit: activeSlide.fitMode === 'contain' ? 'contain' : 'cover',
                  objectPosition:
                    activeSlide.id === 'pet-birds' ? 'center 35%' : 'right center',
                  borderRadius: '12px',
                  display: 'block',
                }}
              />
            </div>

            {/* Bottom Controls Row: Slide Pills + Pause + Prev/Next */}
            <div
              style={{
                position: 'absolute',
                left: '16px',
                right: '16px',
                bottom: '10px',
                zIndex: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'rgba(255,255,255,0.94)',
                  border: '1px solid #E5E0D8',
                  padding: '5px 9px',
                  borderRadius: '999px',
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

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <button
                  type="button"
                  className="ft-nav-btn"
                  onClick={goPrev}
                  aria-label="Previous hero deal"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="ft-nav-btn"
                  onClick={goNext}
                  aria-label="Next hero deal"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: 2 Stacked Featured Deal Tiles */}
          <div className="ft-hero-side-col">
            {SIDE_DEALS.map((deal) => (
              <Link
                key={deal.id}
                to={deal.to}
                className="ft-hero-side-card"
                style={{ backgroundColor: deal.bg }}
              >
                <div style={{ minWidth: 0 }}>
                  <span
                    style={{
                      display: 'inline-block',
                      backgroundColor: deal.badgeTone,
                      color: '#FFFFFF',
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                      padding: '3px 8px',
                      borderRadius: '999px',
                      marginBottom: '6px',
                    }}
                  >
                    {deal.badge}
                  </span>
                  <h2
                    style={{
                      fontSize: '1.05rem',
                      fontWeight: 800,
                      color: '#152B17',
                      lineHeight: 1.2,
                      margin: '0 0 4px',
                    }}
                  >
                    {deal.title}
                  </h2>
                  <p
                    style={{
                      fontSize: '0.78rem',
                      color: '#465448',
                      lineHeight: 1.35,
                      margin: '0 0 8px',
                    }}
                  >
                    {deal.subtitle}
                  </p>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: '#1B3B22',
                    }}
                  >
                    {deal.priceNote} • {deal.cta}
                    <ArrowRight size={13} />
                  </span>
                </div>

                <div
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    borderRadius: '10px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid rgba(21,43,23,0.08)',
                    padding: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={deal.image}
                    alt={deal.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                    }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Quick-Deal Strip (4 Pet Shop Offer Cards) */}
        <div className="ft-hero-strip">
          {QUICK_DEAL_STRIP.map((item) => (
            <Link key={item.id} to={item.to} className="ft-hero-strip-card">
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  flexShrink: 0,
                  borderRadius: '9px',
                  backgroundColor: '#FAF8F5',
                  border: '1px solid #ECE7DF',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>

              <div style={{ minWidth: 0, flex: 1 }}>
                <div
                  style={{
                    fontSize: '0.64rem',
                    fontWeight: 800,
                    color: '#D9381E',
                    letterSpacing: '0.04em',
                    marginBottom: '1px',
                  }}
                >
                  {item.tag}
                </div>
                <div
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    color: '#152B17',
                    lineHeight: 1.25,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: '0.72rem',
                    color: '#5C695E',
                    lineHeight: 1.25,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.caption}
                </div>
              </div>
              <ArrowRight size={14} color="#1B3B22" style={{ flexShrink: 0 }} />
            </Link>
          ))}
        </div>

        {/* Compact Commerce Trust Strip */}
        <div className="ft-trust-bar">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Truck size={14} color="#1B3B22" />
            Free delivery on pet supply orders above ₹999
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ShieldCheck size={14} color="#1B3B22" />
            100% Vet-checked birds &amp; bird-safe accessories
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Tag size={14} color="#D9381E" />
            Use code <strong style={{ color: '#152B17' }}>FEATHER10</strong> at checkout for 10% off
          </span>
        </div>
      </div>
    </section>
  );
}
