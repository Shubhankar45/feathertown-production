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
    priceNote: 'Starting ₹449',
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
    title: 'Waterers & Steel Bowls',
    caption: 'No-drip clamp & cage feeders',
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
      : 'Shop hand-tamed companion birds, spacious cages, daily seed blends, java wood perches, and enrichment toys — curated in one trusted pet store.';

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
      imageAlt: 'Cockatiel and conure enjoying a wooden playstand and foraging toys',
      layout: 'banner',
      bg: '#FAF8F5',
    },
    {
      id: 'pet-birds',
      badge: 'VET-CHECKED PETS • SAFE DELIVERY',
      badgeTone: '#1B3B22',
      title: 'Hand-Tamed Pet Birds Starting ₹4,500',
      subtitle:
        'Socialized budgies, cockatiels, lovebirds, and conures raised on pellet & fresh greens diets with health documentation included.',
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
      layout: 'banner-strong-scrim',
      bg: '#F3EFE8',
    },
    {
      id: 'nutrition-deals',
      badge: 'FRESH HARVEST • FREE SHIPPING ₹999+',
      badgeTone: '#D9381E',
      title: 'Up to 28% Off Daily Seed Blends & Treats',
      subtitle:
        'Clean dust-free millet sprays, sprouted seeds, fortified pellets, and mineral blocks sealed fresh for vibrant plumage.',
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
      layout: 'banner',
      bg: '#F7F5F0',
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
      layout: 'product-stage',
      bg: '#EAF2EC',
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
        backgroundColor: '#FAF8F5',
        borderBottom: '1px solid #E5E0D8',
        paddingTop: '16px',
        paddingBottom: '28px',
      }}
    >
      <style>{`
        .ft-hero-wrap {
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .ft-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 2.15fr) minmax(300px, 1fr);
          gap: 16px;
          align-items: stretch;
        }
        .ft-hero-carousel {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #E5E0D8;
          background-color: #FFFFFF;
          min-height: 440px;
          display: flex;
          align-items: stretch;
        }
        .ft-hero-slide-content {
          position: relative;
          z-index: 3;
          max-width: 560px;
          padding: 40px 44px 56px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
        }
        .ft-hero-title {
          font-size: clamp(1.85rem, 3.2vw, 2.85rem);
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.025em;
          color: #152B17;
          margin: 14px 0 12px;
        }
        .ft-hero-subtitle {
          font-size: 0.98rem;
          line-height: 1.55;
          color: #364538;
          margin: 0 0 18px;
          max-width: 470px;
        }
        .ft-hero-side-col {
          display: grid;
          grid-template-rows: 1fr 1fr;
          gap: 16px;
        }
        .ft-hero-side-card {
          position: relative;
          border-radius: 16px;
          border: 1px solid #E5E0D8;
          padding: 20px;
          display: grid;
          grid-template-columns: 1fr 118px;
          gap: 14px;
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
          gap: 12px;
          margin-top: 16px;
        }
        .ft-hero-strip-card {
          background-color: #FFFFFF;
          border: 1px solid #E5E0D8;
          border-radius: 14px;
          padding: 12px 14px;
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, box-shadow 0.22s ease;
        }
        .ft-hero-strip-card:hover {
          transform: translateY(-2px);
          border-color: #1B3B22;
          box-shadow: 0 8px 20px rgba(21, 43, 23, 0.06);
        }
        .ft-nav-btn {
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
          transition: background-color 0.2s ease, transform 0.2s ease;
          box-shadow: 0 4px 12px rgba(21, 43, 23, 0.08);
        }
        .ft-nav-btn:hover {
          background: #1B3B22;
          color: #FFFFFF;
          border-color: #1B3B22;
        }
        @media (max-width: 1024px) {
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
        @media (max-width: 680px) {
          .ft-hero-wrap {
            padding: 0 14px;
          }
          .ft-hero-carousel {
            min-height: 410px;
            flex-direction: column;
          }
          .ft-hero-slide-content {
            padding: 24px 20px 64px;
            max-width: 100%;
          }
          .ft-hero-side-col {
            grid-template-columns: 1fr;
          }
          .ft-hero-side-card {
            grid-template-columns: 1fr 96px;
            padding: 16px;
          }
          .ft-hero-strip {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .ft-hero-stage-img-wrap {
            display: none !important;
          }
        }
      `}</style>

      <div className="ft-hero-wrap">
        {/* Main Deals Mosaic: Multi-Slide Carousel + 2 Side Promo Tiles */}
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
            {/* Background media */}
            {activeSlide.layout === 'product-stage' ? (
              <div
                className="ft-hero-stage-img-wrap"
                style={{
                  position: 'absolute',
                  right: '36px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '310px',
                  height: '310px',
                  borderRadius: '18px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #D6E3D9',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 14px 32px rgba(21, 43, 23, 0.08)',
                  zIndex: 2,
                }}
              >
                <img
                  src={activeSlide.image}
                  alt={activeSlide.imageAlt}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    borderRadius: '10px',
                  }}
                />
              </div>
            ) : (
              <>
                <img
                  key={activeSlide.id}
                  src={activeSlide.image}
                  alt={activeSlide.imageAlt}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition:
                      activeSlide.id === 'pet-birds' ? '72% center' : 'right center',
                    zIndex: 1,
                    transition: 'opacity 0.35s ease',
                  }}
                />
                {/* Readability scrim ensuring >=4.5:1 text contrast over any photography */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 2,
                    background:
                      activeSlide.layout === 'banner-strong-scrim'
                        ? 'linear-gradient(90deg, rgba(250,248,245,0.97) 0%, rgba(250,248,245,0.92) 48%, rgba(250,248,245,0.42) 76%, rgba(250,248,245,0.08) 100%)'
                        : 'linear-gradient(90deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.88) 46%, rgba(250,248,245,0.18) 74%, rgba(250,248,245,0.0) 100%)',
                  }}
                />
              </>
            )}

            {/* Foreground Copy & CTAs */}
            <div className="ft-hero-slide-content">
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: activeSlide.badgeTone,
                  color: '#FFFFFF',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  fontSize: '0.73rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                }}
              >
                <Tag size={13} />
                {activeSlide.badge}
              </span>

              <h1 className="ft-hero-title">{activeSlide.title}</h1>
              <p className="ft-hero-subtitle">{activeSlide.subtitle}</p>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #DFD9CE',
                  borderRadius: '999px',
                  padding: '6px 14px',
                  marginBottom: '20px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: '#1B3B22',
                }}
              >
                <Sparkles size={14} color="#D9381E" />
                {activeSlide.highlight}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px',
                  alignItems: 'center',
                }}
              >
                <Link
                  to={activeSlide.primaryCta.to}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: '#D9381E',
                    color: '#FFFFFF',
                    padding: '13px 22px',
                    borderRadius: '999px',
                    fontWeight: 700,
                    fontSize: '0.93rem',
                    textDecoration: 'none',
                    boxShadow: '0 8px 18px rgba(217, 56, 30, 0.25)',
                  }}
                >
                  {activeSlide.primaryCta.text}
                  <ArrowRight size={16} />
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
                    padding: '12px 18px',
                    borderRadius: '999px',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    textDecoration: 'none',
                  }}
                >
                  {activeSlide.secondaryCta.text}
                </Link>
              </div>
            </div>

            {/* Bottom Controls Row: Slide Pills + Pause + Prev/Next */}
            <div
              style={{
                position: 'absolute',
                left: '20px',
                right: '20px',
                bottom: '14px',
                zIndex: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  backgroundColor: 'rgba(255,255,255,0.9)',
                  border: '1px solid #E5E0D8',
                  padding: '6px 10px',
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
                        width: isActive ? '26px' : '9px',
                        height: '9px',
                        borderRadius: '999px',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        backgroundColor: isActive ? '#D9381E' : '#C7C0B4',
                        transition: 'width 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease',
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
                    marginLeft: '4px',
                  }}
                >
                  {isPaused ? <Play size={13} /> : <Pause size={13} />}
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  className="ft-nav-btn"
                  onClick={goPrev}
                  aria-label="Previous hero deal"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="ft-nav-btn"
                  onClick={goNext}
                  aria-label="Next hero deal"
                >
                  <ChevronRight size={18} />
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
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      marginBottom: '8px',
                    }}
                  >
                    {deal.badge}
                  </span>
                  <h2
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 800,
                      color: '#152B17',
                      lineHeight: 1.2,
                      margin: '0 0 6px',
                    }}
                  >
                    {deal.title}
                  </h2>
                  <p
                    style={{
                      fontSize: '0.82rem',
                      color: '#465448',
                      lineHeight: 1.4,
                      margin: '0 0 10px',
                    }}
                  >
                    {deal.subtitle}
                  </p>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: '#1B3B22',
                    }}
                  >
                    {deal.priceNote} • {deal.cta}
                    <ArrowRight size={14} />
                  </span>
                </div>

                <div
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    borderRadius: '12px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid rgba(21,43,23,0.08)',
                    padding: '8px',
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
                  width: '58px',
                  height: '58px',
                  flexShrink: 0,
                  borderRadius: '10px',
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
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    color: '#D9381E',
                    letterSpacing: '0.04em',
                    marginBottom: '2px',
                  }}
                >
                  {item.tag}
                </div>
                <div
                  style={{
                    fontSize: '0.9rem',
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
                    fontSize: '0.76rem',
                    color: '#5C695E',
                    lineHeight: 1.3,
                  }}
                >
                  {item.caption}
                </div>
              </div>
              <ArrowRight size={15} color="#1B3B22" style={{ flexShrink: 0 }} />
            </Link>
          ))}
        </div>

        {/* Compact Commerce Trust Strip */}
        <div
          style={{
            marginTop: '14px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 16px',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E0D8',
            borderRadius: '12px',
            fontSize: '0.82rem',
            color: '#364538',
            fontWeight: 600,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <Truck size={15} color="#1B3B22" />
            Free delivery on pet supply orders above ₹999
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <ShieldCheck size={15} color="#1B3B22" />
            100% Vet-checked birds &amp; bird-safe accessories
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <Tag size={15} color="#D9381E" />
            Use code <strong style={{ color: '#152B17' }}>FEATHER10</strong> at checkout for 10% off
          </span>
        </div>
      </div>
    </section>
  );
}
