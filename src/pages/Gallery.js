import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Gallery.css';

/* ---------------------------------------------------------------
   VERCEL BLOB IMAGES
   New photos are stored at the root of the Blob store.
   Blob links are case-sensitive (delhi1.JPG is not delhi1.jpg), so
   every file name is matched here without caring about case, and the
   exact Blob link is used.
   --------------------------------------------------------------- */
const BLOB_ROOT = 'https://zxvv4tusqcw9wo0o.public.blob.vercel-storage.com';

const BLOB_FILES = [
  'artist1.JPG', 'artist2.JPG', 'artist4.JPG',
  'awtis1.JPG', 'awtis2.JPG', 'awtis3.JPG',
  'b_ebike1.JPG', 'b_ebike2.JPG', 'b_ebike3.JPG',
  'cmfund1.jpg', 'cmfund2.jpg', 'cmfund3.jpg',
  'd&m1.JPG', 'd&m2.jpg', 'd&m3.JPG',
  'delhi1.JPG', 'delhi2.JPG', 'delhi3.JPG',
  'g1.jpeg', 'g2.jpeg', 'g3.jpeg',
  'landon1.JPG', 'landon2.JPG', 'landon3.JPG',
  'm&s1.jpg', 'm&s2.jpg',
  'm&u1.jpg', 'm&u2.jpg', 'm&u3.jpg',
  'navdurga.JPG', 'navdurga2026.JPG', 'navdurga26.JPG', 'navdurga_26.JPG',
  'newsuncutopening1.JPG', 'newsuncutopening2.JPG', 'newsuncutopening3.JPG',
  'padwa.JPG', 'padwa1.JPG', 'padwa2.JPG', 'padwa3.JPG',
  'solapurpujan1.JPG', 'solapurpujan3.JPG', 'solapurpujan4.JPG'
];

// "delhi1.jpg" -> "https://.../delhi1.JPG"
const BLOB_URLS = BLOB_FILES.reduce((acc, name) => {
  acc[name.toLowerCase()] = `${BLOB_ROOT}/${encodeURIComponent(name)}`;
  return acc;
}, {});

// Full links are used as they are; plain file names are turned into Blob links
const getMediaSrc = (fileName) => {
  if (/^https?:\/\//.test(fileName)) return fileName;
  return BLOB_URLS[fileName.toLowerCase()] || `${BLOB_ROOT}/${encodeURIComponent(fileName)}`;
};


const Gallery = () => {
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [expanded, setExpanded] = useState({});
  const [lightbox, setLightbox] = useState(null); // { title, images, index }
  const pageRef = useRef(null);
  const resultsRef = useRef(null);

  const galleryData = [
    /* ---------------- EVENTS (add photos inside each images: [ ] list) ---------------- */
    { id: 101, year: '2025', type: 'Event', title: 'Delhi',
      images: [
        'delhi1.jpg',
        'delhi2.jpg',
        'delhi3.jpg'
      ] },
    { id: 102, year: '2025', type: 'Event', title: 'Manohar Sir London Lokmat Event', images: ['landon1.jpg','landon2.jpg','landon3.jpg'] },
    { id: 103, year: '2024', type: 'Event', title: 'Baramati E-Bike',
      images: [
        'b_ebike1.jpg',
        'b_ebike2.jpg',
        'b_ebike3.jpg'
      ] },
    { id: 104, year: '2023', type: 'Event', title: 'CM Welfare Fund',
      images: [
        'cmfund1.jpg',
        'cmfund2.jpg',
        'cmfund3.jpg'
      ] },
    { id: 105, year: '2023', type: 'Event', title: 'Manohar Sir & Deepak Kesarkar', images: ['d&m1.jpg','d&m2.jpg','d&m3.jpg'] },
    { id: 106, year: '2023', type: 'Event', title: 'Manohar Sir & Sharad Pawar', images: ['m&s1.jpg','m&s2.jpg'] },
    { id: 107, year: '2023', type: 'Event', title: 'Manohar Sir & Uday Samant', images: ['m&u1.jpg','m&u2.jpg','m&u3.jpg'] },
    { id: 108, year: '2023', type: 'Event', title: 'Navdurga Sanman', images: ['navdurga.jpg'] },
    { id: 109, year: '2023', type: 'Event', title: 'Padwa Pahat', images: ['padwa1.jpg','padwa.jpg','padwa3.jpg'] },
    { id: 110, year: '2023', type: 'Event', title: 'Solapur Bhoomi Pujan', images: ['solapurpujan1.jpg','solapurpujan3.jpg','solapurpujan4.jpg'] },
    { id: 111, year: '2022', type: 'Event', title: 'News Uncut Opening', images: ['newsuncutopening1.jpg','newsuncutopening2.jpg','newsuncutopening3.jpg'] },
    { id: 112, year: '2019', type: 'Event', title: 'Artist',
      images: [
        'artist1.jpg',
        'artist2.jpg',
       
        'artist4.jpg'
      ] },
      { id: 113, year: '2026', type: 'Event', title: 'AWTIS', images: ['awtis1.jpg','awtis2.jpg','awtis3.jpg'] },
      { id: 114, year: '2026', type: 'Event', title: 'Navdurga Sanman', images: ['navdurga26.jpg','navdurga_26.jpg','navdurga2026.jpg'] },
     
    /* ---------------- EXISTING ITEMS (unchanged) ---------------- */
    {
      id: 7,
      year: '2023',
      type: 'Information',
      title: 'Solapur First IT Park Inauguration',
      source: 'TABHA News Service',
      content: `Solapur's first IT park to be inaugurated tomorrow by Sharad Pawar Mahesh Kothe: In the first phase, employment opportunities will be created for 4,000 people. TABHA News Service, Solapur, August 11 – The groundbreaking ceremony for Solapur’s first IT park—being constructed on 65 acres in Salgarwadi on Donagaon Road through an investment of ₹800 crore by the Aryan Group—will take place on Sunday, August 13. This information was shared by former Mayor Mahesh Kothe in a press conference. The event will be held on Sunday, August 13 at 11 a.m. in the presence of Nationalist Congress Party (NCP) President and Member of Parliament Sharad Pawar, who will perform the ceremony. NCP State President Jayant Patil will also be present at the event. Key attendees will include Atul Chordia from Panchshil Group, Satish Magar, Aryan Group Chairman Mukund Jagtap, and Aryan Group Executive Director Smita Jagtap. In addition, CEOs of various companies associated with this IT park will also attend. This IT park is expected to significantly boost the IT industry in Solapur. It will attract major IT companies, IT startups, entrepreneurs, and associated businesses. Through this, a favorable environment for the information and technology sector will be created in Solapur, Kothe stated. After the groundbreaking ceremony of Solapur’s first IT park, skilled and unskilled youth from Solapur will begin receiving job opportunities within a month. By the end of March, the first phase will be completed over an area of 1.5 lakh square meters. Former Mayor Mahesh Kothe appealed that everyone should contribute to the development of the city. The press conference was attended by NCP city president Bharat Jadhav, former Mayor Manohar Sapate, Pramod Gaikwad, Sanjay Shedge, Mahesh Chilveri, and Shekhar Shahane. Boost to Economic Development The Aryans Group of Companies is setting up an IT park in the city, which is a matter of great joy for us. This has been made possible due to the guidance and inspiration of NCP President Sharad Pawar. This state-of-the-art IT park will not only accelerate economic growth in the region but also create numerous employment opportunities. People from the ITI (Industrial Training Institute) sector, including turners and fitters, will find job opportunities here. Additionally, this will boost trade and contribute to the economic development of Solapur, Kothe stated. Building Inspired by Singapore The IT park building will be constructed based on the Singapore model and will be eco-friendly. Robots to be developed here will be used in various sectors such as jewelry markets, kitchens, mines, and hazardous manufacturing units of large companies. Director Sanjay Shendge informed that these robots will be produced at affordable prices ranging from ₹80,000 to ₹50 lakh.`
    },
    {
      id: 8,
      year: '2021',
      type: 'Information',
      title: 'Shri Suvarnasiddheshwar Project & Social Contribution',
      source: 'Sanchar Representative',
      content: `Shri Suvarnasiddheshwar Project ₹1.5 crore donation from 'Aryans' Sanchar Representative Solapur, 6th – Aryans Group of Companies, through Chairman Mukund Jagtap, has donated ₹1.5 crore towards the Shri Suvarnasiddheshwar Project of the village deity Shri Siddheshwar Devasthan (Temple Trust). This donation was made at the hands of NCP President Sharad Pawar, and the amount has been successfully deposited into the bank account of Shri Siddheshwar Temple Trust. The project is being developed on Donagaon Road in Solapur under the guidance of former Mayor Mahesh Kothe. The groundbreaking ceremony of Solapur’s first IT Park was conducted at the hands of Nationalist Congress Party (NCP) President Sharad Pawar. At the event, Mukund Jagtap, Chairman of Aryans Group of Companies, donated ₹1.5 crore to Shri Siddheshwar Devasthan on the occasion of his granddaughter’s birthday. This amount was deposited into the temple trust's bank account on Friday. On behalf of the temple trust, President Dharmajyot Kadadi and the Shri Siddheshwar devotees expressed their heartfelt gratitude to Mukund Jagtap and the Aryans Group of Companies. Former Mayor was also present at the event. A contribution of ₹76 crore from the Aryan Group to the Chief Minister's Care Fund and the Police Relief Fund. Mumbai (Representative): The police play an important role in keeping lawlessness and disorder in society under control. Additionally, the Chief Minister's Care Fund provides assistance to individuals in the state who are facing any kind of hardship. With a strong sense of social responsibility, the Aryan Group contributed ₹76 crore as a symbolic yet significant gesture to both these funds. Chief Minister Eknath Shinde and Deputy Chief Minister Devendra Fadnavis appreciated the Aryan Group’s social contribution and expressed that if entrepreneurs maintain such social awareness, the progress of society will not be delayed. On behalf of the Aryan Group, its CEO Manohar Jagtap donated ₹25 crore to the Police Relief Fund and ₹51 crore to the Chief Minister’s Care Fund. On this occasion, Chief Minister Eknath Shinde, Deputy Chief Minister Devendra Fadnavis, State Education Minister Deepak Kesarkar, Shambhuraje Desai, and others were present. The Aryan Group believes that we owe something to society and that we should strive to repay our social debt. In alignment with this ideology, we are making our contribution. Both of these funds serve the welfare of society, and being aware of this, we are offering our support. Chief Minister Eknath Shinde said, Being grateful toward society is a teaching passed down by our saints. The Jagtap family and the Aryan Group are practicing this teaching. I appreciate and commend this group for their social awareness and commitment.`
    },
    { id: 1, year: '2023', type: 'Image', title: 'IT Park Site View', fileName: 'https://zxvv4tusqcw9wo0o.public.blob.vercel-storage.com/images/gallery1.jpg' },
    { id: 2, year: '2023', type: 'Image', title: 'Groundbreaking Event', fileName: 'https://zxvv4tusqcw9wo0o.public.blob.vercel-storage.com/images/gallery2.jpg' },
    { id: 3, year: '2022', type: 'Image', title: 'Project Planning', fileName: [
      'https://zxvv4tusqcw9wo0o.public.blob.vercel-storage.com/images/gallery3.jpg',
      'https://zxvv4tusqcw9wo0o.public.blob.vercel-storage.com/images/gallery4.jpg'
    ] },

    { id: 5, year: '2021', type: 'Image', title: 'Donation Ceremony', fileName: 'https://zxvv4tusqcw9wo0o.public.blob.vercel-storage.com/images/gallery5.jpg' },
    { id: 6, year: '2021', type: 'Image', title: 'Core Team Meeting', fileName: 'https://zxvv4tusqcw9wo0o.public.blob.vercel-storage.com/images/gallery6.jpg' }
  ];

  // Events are photo collections, so they belong to the "Image" category too
  const getCategory = (item) => (item.type === 'Event' ? 'Image' : item.type);

  const filteredItems = galleryData.filter(item => {
    const yearMatch = selectedYear === 'All' || item.year === selectedYear;
    const typeMatch = selectedType === 'All' || getCategory(item) === selectedType;
    return yearMatch && typeMatch;
  });

  // After a filter click, bring the results into view (the filters sit in the hero)
  const scrollToResults = () => {
    const el = resultsRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    const navOffset =
      parseInt(getComputedStyle(pageRef.current).getPropertyValue('--nav-offset'), 10) || 84;
    if (top > navOffset + 40) {
      window.scrollTo({ top: window.scrollY + top - navOffset, behavior: 'smooth' });
    }
  };

  const handleYearSelect = (year) => {
    setSelectedYear(year);
    scrollToResults();
  };

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    scrollToResults();
  };

  const resetFilters = () => {
    setSelectedYear('All');
    setSelectedType('All');
  };

  // Group the filtered items year wise (newest year first)
  const groupedItems = Object.entries(
    filteredItems.reduce((acc, item) => {
      (acc[item.year] = acc[item.year] || []).push(item);
      return acc;
    }, {})
  )
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([year, items]) => ({ year, items }));

  const toggleExpanded = (id) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const infoVariants = ['maroon', 'dark'];
  const EVENT_PREVIEW_COUNT = 9;

  /* ---------- Lightbox controls ---------- */
  const openLightbox = (item, index) =>
    setLightbox({ title: item.title, year: item.year, kind: item.type, images: item.images, index });

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const stepLightbox = useCallback((dir) => {
    setLightbox((prev) => {
      if (!prev) return prev;
      const total = prev.images.length;
      return { ...prev, index: (prev.index + dir + total) % total };
    });
  }, []);

  // Keyboard (Esc, arrows) and page-scroll lock while the viewer is open
  useEffect(() => {
    if (!lightbox) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightbox, closeLightbox, stepLightbox]);

  return (
    <div className="gl-page" ref={pageRef}>
      {/* SECTION 1: HERO + FILTERS */}
      <section className="gl-hero">
        <div className="gl-hero-bg" aria-hidden="true">
          <img
            src={getMediaSrc('g3.jpeg')}
            alt="Gallery"
          />
          <div className="gl-hero-shade" />
        </div>

        <div className="gl-container gl-hero-inner">
          <motion.header
            className="gl-hero-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p className="gl-hero-subtitle">Innovation and Excellence in Focus</p>
            <h1 className="gl-hero-title">Visual Gallery</h1>
            <div className="gl-hero-line"></div>
          </motion.header>

          {/* FILTER NAVIGATION */}
          <motion.aside
            className="gl-filter-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          >
            {/* Group 1: Year */}
            <div className="gl-filter-group">
              <span className="gl-filter-label">Filter by Year</span>
              <div className="gl-filter-row">
                {['All', '2026', '2025', '2024', '2023', '2022', '2021', '2019'].map((year) => (
                  <button
                    key={year}
                    type="button"
                    className={`gl-chip ${selectedYear === year ? 'gl-is-active' : ''}`}
                    aria-pressed={selectedYear === year}
                    onClick={() => handleYearSelect(year)}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>

            {/* Group 2: Category */}
            <div className="gl-filter-group">
              <span className="gl-filter-label">Filter by Category</span>
              <div className="gl-filter-row">
                {['All', 'Image', 'Information', 'Video'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`gl-chip ${selectedType === type ? 'gl-is-active' : ''}`}
                    aria-pressed={selectedType === type}
                    onClick={() => handleTypeSelect(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* SECTION 2: RESULTS GRID */}
      <main className="gl-results" ref={resultsRef}>
        <div className="gl-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedYear}-${selectedType}`}
              className="gl-year-list"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              {groupedItems.length > 0 ? (
                groupedItems.map((group) => (
                  <section key={group.year} className="gl-year-block">
                    <header className="gl-year-head">
                      <h2 className="gl-year-num">{group.year}</h2>
                      <span className="gl-year-line" aria-hidden="true"></span>
                    </header>
                    <div className="gl-items-grid">
                {group.items.map((item, i) => {
                  /* ----- EVENT: heading + its images ----- */
                  if (item.type === 'Event') {
                    const images = item.images || [];
                    const isAll = expanded[`ev-${item.id}`];
                    const visible = isAll ? images : images.slice(0, EVENT_PREVIEW_COUNT);
                    return (
                      <section key={item.id} className="gl-event-card">
                        <div className="gl-meta-group">
                          <span className="gl-meta-pill">{item.year}</span>
                          <span className="gl-meta-type">{item.type}</span>
                        </div>
                        <div className="gl-event-head">
                          <h3 className="gl-event-title">{item.title}</h3>
                          {images.length > 0 && (
                            <span className="gl-event-count">
                              {images.length} {images.length === 1 ? 'Photo' : 'Photos'}
                            </span>
                          )}
                        </div>

                        {images.length === 0 && (
                          <div className="gl-event-empty">Photos will be added soon</div>
                        )}

                        {images.length > 0 && (
                        <div className="gl-event-grid">
                          {visible.map((img, idx) => (
                            <button
                              key={`${item.id}-${idx}`}
                              type="button"
                              className="gl-event-thumb"
                              onClick={() => openLightbox(item, idx)}
                              aria-label={`Open photo ${idx + 1} of ${item.title}`}
                            >
                              <img
                                src={getMediaSrc(img)}
                                alt={`${item.title} - photo ${idx + 1}`}
                                loading="lazy"
                              />
                              <span className="gl-event-zoom" aria-hidden="true">+</span>
                            </button>
                          ))}
                        </div>
                        )}

                        {images.length > EVENT_PREVIEW_COUNT && (
                          <div className="gl-event-footer">
                            <button
                              type="button"
                              className="gl-read-btn"
                              onClick={() => toggleExpanded(`ev-${item.id}`)}
                            >
                              {isAll ? 'Show fewer photos ↑' : `View all ${images.length} photos ↓`}
                            </button>
                          </div>
                        )}
                      </section>
                    );
                  }

                  /* ----- INFORMATION ----- */
                  if (item.type === 'Information') {
                    return (
                      <article
                        key={item.id}
                        className={`gl-info-card gl-card-${infoVariants[i % infoVariants.length]}`}
                      >
                        <div className="gl-meta-group">
                          <span className="gl-meta-pill">{item.year}</span>
                          <span className="gl-meta-type">{item.type}</span>
                        </div>
                        <h3 className="gl-info-title">{item.title}</h3>
                        <p className={`gl-info-text ${expanded[item.id] ? 'gl-is-open' : ''}`}>
                          {item.content}
                        </p>
                        <div className="gl-info-footer">
                          {item.source && <span className="gl-info-source">— {item.source}</span>}
                          <button
                            type="button"
                            className="gl-read-btn"
                            onClick={() => toggleExpanded(item.id)}
                          >
                            {expanded[item.id] ? 'Show less ↑' : 'Read full story ↓'}
                          </button>
                        </div>
                      </article>
                    );
                  }

                  /* ----- IMAGE: shown like an event (heading + photo/photos) ----- */
                  if (item.type === 'Image') {
                    // fileName can be one file name or a list of file names
                    const files = Array.isArray(item.fileName) ? item.fileName : [item.fileName];
                    return (
                      <section key={item.id} className="gl-event-card">
                        <div className="gl-meta-group">
                          <span className="gl-meta-pill">{item.year}</span>
                          <span className="gl-meta-type">{item.type}</span>
                        </div>
                        <div className="gl-event-head">
                          <h3 className="gl-event-title">{item.title}</h3>
                          {files.length > 1 && (
                            <span className="gl-event-count">{files.length} Photos</span>
                          )}
                        </div>
                        <div className="gl-event-grid">
                          {files.map((file, idx) => (
                            <button
                              key={`${item.id}-${idx}`}
                              type="button"
                              className="gl-event-thumb"
                              onClick={() => openLightbox({ ...item, images: files }, idx)}
                              aria-label={`Open photo ${idx + 1} of ${item.title}`}
                            >
                              <img
                                src={getMediaSrc(file)}
                                alt={files.length > 1 ? `${item.title} - photo ${idx + 1}` : item.title}
                                loading="lazy"
                              />
                              <span className="gl-event-zoom" aria-hidden="true">+</span>
                            </button>
                          ))}
                        </div>
                      </section>
                    );
                  }

                  /* ----- VIDEO ----- */
                  return (
                    <div key={item.id} className="gl-media-card">
                      <video controls><source src={getMediaSrc(item.fileName)} /></video>
                      <div className="gl-media-tags">
                        <span className="gl-tag-year">{item.year}</span>
                        <span className="gl-tag-type">{item.type}</span>
                      </div>
                      <div className="gl-media-label">
                        <h4>{item.title}</h4>
                      </div>
                    </div>
                  );
                })}
                    </div>
                  </section>
                ))
              ) : (
                <div className="gl-no-results">
                  <p>No gallery records match your selected criteria.</p>
                  <button type="button" className="gl-read-btn" onClick={resetFilters}>
                    Show all
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* PHOTO VIEWER */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="gl-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
          >
            <div className="gl-lightbox-bar" onClick={(e) => e.stopPropagation()}>
              <div className="gl-lightbox-heading">
                <span className="gl-lightbox-eyebrow">{lightbox.kind} · {lightbox.year}</span>
                <h3>{lightbox.title}</h3>
              </div>
              <div className="gl-lightbox-right">
                <span className="gl-lightbox-counter">
                  {lightbox.index + 1} / {lightbox.images.length}
                </span>
                <button
                  type="button"
                  className="gl-lightbox-close"
                  onClick={closeLightbox}
                  aria-label="Close viewer"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="gl-lightbox-stage" onClick={(e) => e.stopPropagation()}>
              {lightbox.images.length > 1 && (
                <button
                  type="button"
                  className="gl-lightbox-nav gl-prev"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous photo"
                >
                  ‹
                </button>
              )}
              <img
                key={lightbox.index}
                className="gl-lightbox-img"
                src={getMediaSrc(lightbox.images[lightbox.index])}
                alt={`${lightbox.title} - photo ${lightbox.index + 1}`}
              />
              {lightbox.images.length > 1 && (
                <button
                  type="button"
                  className="gl-lightbox-nav gl-next"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next photo"
                >
                  ›
                </button>
              )}
            </div>

            {lightbox.images.length > 1 && (
              <div className="gl-lightbox-thumbs" onClick={(e) => e.stopPropagation()}>
                {lightbox.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`gl-lightbox-thumb ${idx === lightbox.index ? 'gl-is-current' : ''}`}
                    onClick={() => setLightbox((prev) => ({ ...prev, index: idx }))}
                    aria-label={`Show photo ${idx + 1}`}
                  >
                    <img src={getMediaSrc(img)} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;