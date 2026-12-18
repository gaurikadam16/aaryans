import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
  useReducedMotion,
  AnimatePresence
} from 'framer-motion';

// Style Imports
import './Home.css';

/* ===================================================
   STATIC DATA (kept outside the component so it is not
   re-created on every render)
   =================================================== */
const BLOB = 'https://zxvv4tusqcw9wo0o.public.blob.vercel-storage.com/images';
// New images (uploaded with upload-new-images.mjs) are at the root of the Blob store
const BLOB_NEW = 'https://zxvv4tusqcw9wo0o.public.blob.vercel-storage.com';
const HERO_DURATION = 6000;

const createSlug = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, '')
    .replace(/\s+/g, '-')
    .replace(/[()]/g, '')
    .replace(/[:“”'"]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');

const SUB_ITEMS = {
  'Agriculture Sector': ['Hydroponic Farming', 'Organic Farming', 'Seeds & Fertilisers', 'Sugar Production', 'Jaggery Production'],
  'Manufacturing Sector': ['Automobiles & EV', 'Cell Phone', 'Drone Mfg', 'Electrolyzers For Hydrogen Fuel', 'Solar Panels', 'Space Vehicles', 'Steel & Metal'],
  'Mining And Refineries': ['Crypto Mining', 'Heavy Metal', 'Precious Elements', 'Refinery'],
  'Power Generation': ['Biofuel Generation', 'CNG Generation', 'Biogas Generation', 'Biomass Generation', 'Hydrogen Fuel (Green Hydrogen)', 'Solar Energy', 'Thermal Solar Power', 'Waste Management For Power Generation'],
  'Infrastructure & RE': ['Hydrogen Systems', 'Infrastructure Dept', 'Real Estate'],
  'Tourism Sector': ['Amusement Park And Water Park', 'Local Tourism', 'Museums', 'Science Park', 'Space Tourism', 'Underwater Tourism', 'Tourism Industry And Services'],
  'Education Sector': ['Aviation Education And Administration University', 'Broadcasting Engineering Education', 'Education Sector (Practical Knowledge-Based)', 'Robotics Education', 'Sport University'],
  'Healthcare Sector': ['Health Services Multi-Speciality Hospital', 'Medicine Industry', 'Specialist Cancer Hospital'],
  'Service Sector': ['Aadya Sanrachna (Business Analysis)', 'Air Cab Services', 'Aviation Sector', 'Cruise Shipping And Program Business', 'Food And Beverage', 'Hospitality', 'Hovercraft Services', 'Import And Export Services', 'Marketing And Advertising Services', 'Shipping Business', 'Sea And River Aviation'],
  'Media & Entertainment': ['Aatharv Events', 'Agc Sports', 'Sumukh Production ( Marathi Film Production House)', 'Vishwavinayak Production (Film Production House)', 'News Uncut (Marathi News Channel)', 'OTT Apps: “Idiot box” And “Saltpix”', 'Praja Jagruti (Marathi Newspaper)', 'Sumukh Chitra (Theatre Company)', 'Swarang Infotainment Channel'],
  "Publication's": ['Chitran Magazine (Education In Arts And Drawing)', 'Onecut (Entertainment Magazine)', 'Masters Stroke (Business Magazine)', 'Swaroop Creation (Book Publishing And Printing House)'],
  'Cutting-Edge Tech': ['Artificial Intelligence', 'Aeronautical And Astronautical Engineering', 'Financial Services', 'Organic Semiconductor', 'Integrated Device Manufacturer', 'Indian Search Engine', 'Information Technology Services And Business', 'Optical Semiconductor Manufacturing', 'Robotics', 'Shunya Awkasa - Space Debris Management', 'Semiconductor Fab', 'Space Services', 'Wave Energy Generation']
};

// Popup items for the CURRENT Strategic Sectors section.
// An item can be a plain string (link = /project/<slug of the name>)
// or { label, slug } when the shown name differs from the existing page.
const SECTOR_SUB_ITEMS = {
  'Agriculture Sector': ['Hydroponic Farming', 'Organic Farming', 'Seeds & Fertilisers', 'Sugar Production', 'Jaggery Production'],
  'Power Generation': ['Solar Energy'],
  'Healthcare Sector': [{ label: 'Pharmaceuticals', slug: 'medicine-industry' }],
  'Hydrogen Economy': ['Mukti Vehicle', 'Bhakti Vehicle','Soham Plant'],
  'Defence Technologies': ['Drone Mfg']
};

const HERO_SLIDES = [
  {
    image: `${BLOB}/hydrogen.jpg`,
    overline: 'Hydrogen Power',
    title: 'Clean Energy, Powering Tomorrow.',
    subtext: "Harnessing the universe's most abundant element for a zero-emission future."
  },
  {
    image: `${BLOB}/hero2.jpg`,
    overline: 'Aaryans Group',
    title: 'Forging Strength and adding value to the economy.',
    subtext: 'Pioneering sustainable ventures across multiple industries.'
  }
];

/* ===== OLD STRATEGIC SECTORS DATA (commented out for now, kept as it is) =====
const INDUSTRY_CATEGORIES = [
  {
    name: 'Core Industries',
    items: [
      { title: 'Agriculture Sector', img: `${BLOB}/agrii.jpg` },
      { title: 'Manufacturing Sector', img: `${BLOB}/Manufacturing.jpg` },
      { title: 'Mining And Refineries', img: `${BLOB}/mining.jpg` },
      { title: 'Power Generation', img: `${BLOB}/powerr.jpg` }
    ]
  },
  {
    name: 'Development',
    items: [
      { title: 'Infrastructure & RE', img: `${BLOB}/infra.jpg` },
      { title: 'Tourism Sector', img: `${BLOB}/tour.jpg` },
      { title: 'Education Sector', img: `${BLOB}/education.jpg` },
      { title: 'Healthcare Sector', img: `${BLOB}/health.jpg` }
    ]
  },
  {
    name: 'Service & Tech',
    items: [
      { title: 'Service Sector', img: `${BLOB}/service.jpg` },
      { title: 'Media & Entertainment', img: `${BLOB}/media.jpg` },
      { title: "Publication's", img: `${BLOB}/book.jpg` },
      { title: 'Cutting-Edge Tech', img: `${BLOB}/cutting.jpg` }
    ]
  }
];
===== END OLD STRATEGIC SECTORS DATA ===== */

// Current Strategic Sectors (only these five are shown for now)
const STRATEGIC_SECTORS = [
  { title: 'Agriculture Sector', img: `${BLOB}/agrii.jpg` },
  { title: 'Power Generation', img: `${BLOB}/powerr.jpg` },
  { title: 'Healthcare Sector', img: `${BLOB}/health.jpg` },
  { title: 'Hydrogen Economy', img: `${BLOB}/hydrogen.jpg` },
  { title: 'Defence Technologies', img: `${BLOB}/drone.jpg` }
];

const UNIQUENESS = [
  {
    icon: 'innovation',
    title: 'Integrated Innovation',
    desc: 'We pride ourselves on being at the forefront of innovation, seamlessly integrating cutting-edge technologies and strategies across industries to drive continuous improvement and growth.'
  },
  {
    icon: 'partners',
    title: 'Strategic Partnerships',
    desc: 'We build lasting partnerships with our clients, functioning not just as service providers but as strategic collaborators invested in the long-term success of their businesses across diverse industries.'
  },
  {
    icon: 'layers',
    title: 'Cross-Industry Expertise',
    desc: 'Our unparalleled advantage lies in our ability to navigate and excel across diverse industries, leveraging cross-industry insights to bring a unique perspective to every project.'
  },
  {
    icon: 'vision',
    title: 'Future-Forward Vision',
    desc: 'Anticipating future trends, we are not just content creators; we are visionaries, shaping the future of media and entertainment through groundbreaking ideas, technologies, and experiences.'
  }
];

const VENTURES = [
  { name: 'Praja Jagruti', logo: `${BLOB_NEW}/PP_page.jpg` },
  { name: 'Sumukh Chitra', logo: `${BLOB}/sumukhchitra.jpg` },
  { name: 'AGC Sports', logo: `${BLOB_NEW}/AGC_sports.png` },
  { name: 'Aadya Sanrachana', logo: `${BLOB_NEW}/aadya_sanrachana.png` },
  { name: 'Aaryans Power', logo: `${BLOB_NEW}/Aaryans%20Power.jpg` },
  { name: 'Axon Hospitals', logo: `${BLOB_NEW}/Axon%20Hospitals.png` },
  { name: 'Dhanvantri', logo: `${BLOB_NEW}/dhanvantri.png` },
  { name: 'Idit box', logo: `${BLOB_NEW}/idit_box.jpg` },
  { name: 'My Treasury', logo: `${BLOB_NEW}/My%20Treasury.png` },
  { name: 'Oma Foundation', logo: `${BLOB_NEW}/oma_foundation.png` },
  { name: 'News Uncut', logo: `${BLOB}/uncutlogo.jpg` },
  { name: 'Swarang TV', logo: `${BLOB}/SWARANGTvLogo.jpg` },
  { name: 'Aadya Aviations', logo: `${BLOB}/AADYAAVIATIONS.jpg` },
  { name: 'Sumukh Production', logo: `${BLOB}/sumuklogo.jpg` }
];

const STATS = [
  { num: '3.5K', label: 'Skilled Talent' },
  { num: '150+', label: 'Global Projects' },
  { num: '12+', label: 'Years of Legacy' }
];

const pad = (n) => String(n).padStart(2, '0');

/* ===================================================
   SMALL COMPONENTS
   =================================================== */

// Counts up once when scrolled into view. Handles "3.5K", "150+", "12+".
const Counter = ({ value, duration = 2 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });
  const reduceMotion = useReducedMotion();

  const [, numText = '0', suffix = ''] = String(value).match(/^([\d.]+)(.*)$/) || [];
  const target = parseFloat(numText) || 0;
  const decimals = numText.includes('.') ? numText.split('.')[1].length : 0;

  const count = useMotionValue(0);
  const display = useTransform(count, (v) => (decimals ? v.toFixed(decimals) : Math.round(v)) + suffix);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduceMotion) {
      count.set(target);
      return undefined;
    }
    const controls = animate(count, target, { duration, ease: 'easeOut' });
    return () => controls.stop();
  }, [inView, reduceMotion, target, count, duration]);

  return (
    <span ref={ref}>
      <motion.span>{display}</motion.span>
    </span>
  );
};

const UniqueIcon = ({ name }) => {
  const paths = {
    innovation: (
      <>
        <path d="M9 18h6M10 21h4" />
        <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
      </>
    ),
    partners: (
      <>
        <circle cx="9" cy="12" r="5" />
        <circle cx="15" cy="12" r="5" />
      </>
    ),
    layers: (
      <>
        <path d="M12 3l9 5-9 5-9-5 9-5z" />
        <path d="M3 12.5l9 5 9-5" />
        <path d="M3 17l9 5 9-5" />
      </>
    ),
    vision: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" />
      </>
    )
  };
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
};

// One endlessly looping rail. The list is rendered as two identical halves
// (each repeated so it is wider than any screen), and CSS slides by -50%.
const VentureRow = ({ items, duration = 60, reverse = false }) => {
  const half = [...items, ...items];
  return (
    <div className="ag-marquee" style={{ '--ag-dur': `${duration}s` }}>
      <ul className={`ag-marquee-track ${reverse ? 'ag-reverse' : ''}`}>
        {[0, 1].map((copy) =>
          half.map((v, i) => (
            <li
              key={`${copy}-${i}`}
              className="ag-venture-card"
              title={v.name}
              aria-hidden={copy === 1 || i >= items.length ? true : undefined}
            >
              <img
                src={v.logo}
                alt={v.name}
                decoding="async"
                draggable="false"
                onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
              />
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

/* ===================================================
   PAGE
   =================================================== */
const Home = () => {
  const [modalData, setModalData] = useState(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  // const [activeCategory, setActiveCategory] = useState(0); // old Strategic Sectors tabs
  const [activeItem, setActiveItem] = useState(0);
  const [showTop, setShowTop] = useState(false);

  const closeBtnRef = useRef(null);
  const lastFocusRef = useRef(null);

  const slide = HERO_SLIDES[heroIndex];
  const nextIndex = (heroIndex + 1) % HERO_SLIDES.length;
  const nextSlide = HERO_SLIDES[nextIndex];
  // Old Strategic Sectors (commented out for now)
  // const category = INDUSTRY_CATEGORIES[activeCategory];
  // const activeIndustry = category.items[activeItem] || category.items[0];
  const activeSector = STRATEGIC_SECTORS[activeItem] || STRATEGIC_SECTORS[0];

  const goNextHero = useCallback(() => setHeroIndex((i) => (i + 1) % HERO_SLIDES.length), []);
  const goPrevHero = useCallback(
    () => setHeroIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length),
    []
  );

  // Current sectors use SECTOR_SUB_ITEMS; SUB_ITEMS is kept for the old (commented) section
  const handleOpenModal = (title) => {
    const raw = SECTOR_SUB_ITEMS[title] || SUB_ITEMS[title] || [];
    const links = raw.map((item) =>
      typeof item === 'string'
        ? { label: item, slug: createSlug(item) }
        : { label: item.label, slug: item.slug || createSlug(item.label) }
    );
    setModalData({ title, links });
  };

  // Preload every hero + industry image so slide / hover changes never flash
  useEffect(() => {
    const urls = [
      ...HERO_SLIDES.map((s) => s.image),
      // ...INDUSTRY_CATEGORIES.flatMap((c) => c.items.map((i) => i.img)), // old sectors
      ...STRATEGIC_SECTORS.map((s) => s.img)
    ];
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Scroll-to-top visibility
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Popup: Escape key, scroll lock (without layout jump), focus in / focus back
  useEffect(() => {
    if (!modalData) return undefined;

    lastFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const focusTimer = setTimeout(() => closeBtnRef.current?.focus(), 30);
    const onKey = (e) => {
      if (e.key === 'Escape') setModalData(null);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
      lastFocusRef.current?.focus?.();
    };
  }, [modalData]);

  const trapTab = (e) => {
    if (e.key !== 'Tab') return;
    const focusable = Array.from(e.currentTarget.querySelectorAll('a[href], button:not([disabled])'));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="ag-home">
      {/* SECTION 1: HERO */}
      <section className="ag-hero">
        <div className="ag-hero-bg" aria-hidden="true">
          <AnimatePresence initial={false}>
            <motion.div
              key={heroIndex}
              className="ag-hero-bg-slide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
            >
              <motion.img
                src={slide.image}
                alt=""
                fetchPriority="high"
                decoding="async"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 7, ease: 'easeOut' }}
              />
            </motion.div>
          </AnimatePresence>
          <div className="ag-hero-shade" />
        </div>

        <div className="ag-container ag-hero-inner">
          <AnimatePresence mode="wait">
            <motion.div
              key={heroIndex}
              className="ag-hero-text"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <span className="ag-eyebrow ag-eyebrow-gold">{slide.overline}</span>
              <h1 className="ag-hero-title">{slide.title}</h1>
              {slide.subtext && <p className="ag-hero-desc">{slide.subtext}</p>}
            </motion.div>
          </AnimatePresence>

          <div className="ag-hero-bottom">
            <div className="ag-hero-tabs">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.overline}
                  type="button"
                  className={`ag-hero-tab ${i === heroIndex ? 'ag-is-active' : ''}`}
                  aria-label={`Show slide ${i + 1}: ${s.overline}`}
                  aria-current={i === heroIndex}
                  onClick={() => setHeroIndex(i)}
                >
                  <span className="ag-hero-tab-bar">
                    {i === heroIndex && (
                      <span
                        className="ag-hero-tab-progress"
                        style={{
                          animationDuration: `${HERO_DURATION}ms`,
                          animationPlayState: heroPaused ? 'paused' : 'running'
                        }}
                        onAnimationEnd={(e) => {
                          if (e.animationName === 'agHeroProgress') goNextHero();
                        }}
                      />
                    )}
                  </span>
                  <span className="ag-hero-tab-meta">
                    <span className="ag-hero-tab-num">{pad(i + 1)}</span>
                    <span className="ag-hero-tab-name">{s.overline}</span>
                  </span>
                </button>
              ))}
              <button
                type="button"
                className="ag-hero-pause"
                onClick={() => setHeroPaused((p) => !p)}
                aria-label={heroPaused ? 'Play slideshow' : 'Pause slideshow'}
              >
                {heroPaused ? '▶' : '❚❚'}
              </button>
            </div>

            {/* Next slide preview */}
            <aside className="ag-side-card" aria-label="Next slide">
              <AnimatePresence mode="wait">
                <motion.div
                  key={nextIndex}
                  className="ag-side-body"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="ag-side-media">
                    <img src={nextSlide.image} alt="" />
                  </div>
                  <div className="ag-side-text">
                    <span className="ag-side-label">
                      Up next · {pad(nextIndex + 1)} / {pad(HERO_SLIDES.length)}
                    </span>
                    <h3>{nextSlide.overline}</h3>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="ag-side-nav">
                <button type="button" className="ag-side-btn" aria-label="Previous slide" onClick={goPrevHero}>←</button>
                <button type="button" className="ag-side-btn" aria-label="Next slide" onClick={goNextHero}>→</button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 2: STATS */}
      <section className="ag-stats">
        <div className="ag-container ag-stats-row">
          <motion.div
            className="ag-quote-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="ag-quote-watermark" aria-hidden="true">AARYANS</div>
            <span className="ag-stat-line" />
            <h2 className="ag-quote-text">Industrial excellence and global strategic operations.</h2>
          </motion.div>

          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="ag-stat-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i + 1) * 0.08 }}
            >
              <div className="ag-stat-number"><Counter value={stat.num} /></div>
              <p className="ag-stat-label">{stat.label}</p>
              <div className="ag-stat-track">
                <motion.div
                  className="ag-stat-bar"
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== OLD SECTION 3: INDUSTRIES (commented out for now, kept as it is) =====
      <section className="ag-industries">
        <div className="ag-container">
          <div className="ag-industries-head">
            <div className="ag-industries-intro">
              <span className="ag-eyebrow ag-eyebrow-maroon">Strategic Sectors</span>
              <h2 className="ag-section-title">
                Industries drive innovation, <span>shape economies</span>
              </h2>
              <p className="ag-section-desc">
                At Aaryans Group, we are fostering innovation and diverse ventures to create growth.
              </p>
            </div>
            <div className="ag-industry-tabs" role="tablist" aria-label="Industry groups">
              {INDUSTRY_CATEGORIES.map((cat, i) => (
                <button
                  key={cat.name}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === i}
                  className={`ag-industry-tab ${activeCategory === i ? 'ag-is-active' : ''}`}
                  onClick={() => {
                    setActiveCategory(i);
                    setActiveItem(0);
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="ag-biz"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <ul className="ag-biz-list">
                {category.items.map((item, idx) => (
                  <li key={item.title}>
                    <button
                      type="button"
                      className={`ag-biz-item ${idx === activeItem ? 'ag-is-active' : ''}`}
                      onMouseEnter={() => setActiveItem(idx)}
                      onFocus={() => setActiveItem(idx)}
                      onClick={() => handleOpenModal(item.title)}
                    >
                      <span className="ag-biz-title">{item.title}</span>
                      <span className="ag-biz-arrow" aria-hidden="true">→</span>
                    </button>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="ag-biz-visual"
                tabIndex={-1}
                aria-label={`Explore ${activeIndustry.title}`}
                onClick={() => handleOpenModal(activeIndustry.title)}
              >
                <AnimatePresence initial={false}>
                  <motion.img
                    key={activeIndustry.img}
                    src={activeIndustry.img}
                    alt=""
                    className="ag-biz-img"
                    decoding="async"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  />
                </AnimatePresence>
                <span className="ag-biz-shade" />
                <span className="ag-biz-caption">
                  <span className="ag-biz-caption-title">{activeIndustry.title}</span>
                  <span className="ag-industry-explore">
                    Explore <span className="ag-industry-arrow">→</span>
                  </span>
                </span>
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      ===== END OLD SECTION 3 ===== */}

      {/* SECTION 3: STRATEGIC SECTORS (current: 5 sectors only) */}
      <section className="ag-industries">
        <div className="ag-container">
          <div className="ag-industries-head">
            <div className="ag-industries-intro">
              <span className="ag-eyebrow ag-eyebrow-maroon">Strategic Sectors</span>
              <h2 className="ag-section-title">
                Industries drive innovation, <span>shape economies</span>
              </h2>
              <p className="ag-section-desc">
                At Aaryans Group, we are fostering innovation and diverse ventures to create growth.
              </p>
            </div>
          </div>

          <div className="ag-biz">
            <ul className="ag-biz-list">
              {STRATEGIC_SECTORS.map((item, idx) => (
                <li key={item.title}>
                  <button
                    type="button"
                    className={`ag-biz-item ${idx === activeItem ? 'ag-is-active' : ''}`}
                    onMouseEnter={() => setActiveItem(idx)}
                    onFocus={() => setActiveItem(idx)}
                    onClick={() => handleOpenModal(item.title)}
                  >
                    <span className="ag-biz-title">{item.title}</span>
                    <span className="ag-biz-arrow" aria-hidden="true">→</span>
                  </button>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="ag-biz-visual"
              tabIndex={-1}
              aria-label={`Explore ${activeSector.title}`}
              onClick={() => handleOpenModal(activeSector.title)}
            >
              <AnimatePresence initial={false}>
                <motion.img
                  key={activeSector.img}
                  src={activeSector.img}
                  alt=""
                  className="ag-biz-img"
                  decoding="async"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </AnimatePresence>
              <span className="ag-biz-shade" />
              <span className="ag-biz-caption">
                <span className="ag-biz-caption-title">{activeSector.title}</span>
                <span className="ag-industry-explore">
                  Explore <span className="ag-industry-arrow">→</span>
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4: UNIQUENESS (four principles meeting at one core) */}
      <section className="ag-unique">
        <div className="ag-container">
          <div className="ag-unique-head">
            <div>
              <span className="ag-eyebrow ag-eyebrow-maroon">Our Uniqueness</span>
              <h2 className="ag-section-title">Why we are different</h2>
            </div>
            <p className="ag-unique-lead">
              Four principles guide every venture in the group, from agriculture to aerospace.
            </p>
          </div>

          <motion.div
            className="ag-unique-board"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {UNIQUENESS.map((item) => (
              <article key={item.title} className="ag-unique-cell">
                <span className="ag-unique-icon"><UniqueIcon name={item.icon} /></span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
            <div className="ag-unique-core" aria-hidden="true">AGC</div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 5: VENTURES (continuous logo rails) */}
      <section className="ag-ventures">
        <div className="ag-container">
          <div className="ag-ventures-head">
            <div>
              <span className="ag-eyebrow ag-eyebrow-maroon">Our Ventures</span>
              <h2 className="ag-section-title">
                We are pleased to have many <span>trusted Ventures</span>
              </h2>
            </div>
            <p className="ag-ventures-lead">
              From news and film to aviation and sport, each venture brings its own expertise to the group.
            </p>
          </div>
        </div>

        <div className="ag-venture-rail" role="group" aria-label="Our ventures">
          <VentureRow items={VENTURES} duration={55} />
        </div>
      </section>

      {/* SCROLL TO TOP */}
      <button
        type="button"
        className={`ag-to-top ${showTop ? 'ag-is-visible' : ''}`}
        aria-label="Scroll to top"
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>

      {/* POPUP MODAL */}
      <AnimatePresence>
        {modalData && (
          <motion.div
            className="ag-popup-overlay"
            onClick={() => setModalData(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="ag-popup-content"
              role="dialog"
              aria-modal="true"
              aria-label={modalData.title}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={trapTab}
            >
              <button ref={closeBtnRef} type="button" className="ag-popup-close" onClick={() => setModalData(null)} aria-label="Close">&times;</button>
              <h3 className="ag-popup-title">{modalData.title}</h3>
              <div className="ag-popup-list">
                {modalData.links.length > 0 ? (
                  modalData.links.map((link) => (
                    <Link
                      key={link.label}
                      to={`/project/${link.slug}`}
                      className="ag-popup-link"
                      onClick={() => setModalData(null)}
                    >
                      {link.label} <span className="ag-popup-arrow">→</span>
                    </Link>
                  ))
                ) : (
                  <p>Content coming soon...</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;