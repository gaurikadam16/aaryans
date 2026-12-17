// src/pages/ProjectDetail.jsx

import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { sectorData } from '../data/projectData';
import './ProjectDetail.css';

// Import Icons
import { FaInstagram, FaYoutube, FaGoogle } from 'react-icons/fa';

// Helper to normalize keys
const cleanKey = (str = '') => {
  return decodeURIComponent(str)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]/g, '');
};

// Target project keys that need the modal
const COMING_SOON_KEYS = [
  // Initial keys
  'aaryansfabbriefcase',
  'mosconproduct',

  // Electronics Manufacturing
  'pcbboards',
  'integratedcircuits',
  'leddisplay',

  // Robotics and Automations
  'roboticdog',
  'roboticarm',
  'humanoidrobotmultifunctional',
  'informationrobots',
  'robotickiteducation',

  // Space Technology
  'spacedebris',
  'spacedebrislabdemo',

  // Satellites
  'psudosatellite',
  'leosatellite',
  'ueogeosatellite',
  'satellite',

  // Launch vehicles
  'solidfuelrockets6feet',
  'solidfuelrockets8feet',
  'solidfuelrockets12feet',
  'solidfuelrockets18feet3stage',
  '5stagerocketvehicleprototype',
  'nuclearfusionrocketengineprototype',

  // Aerospace
  'agriculturedrone',
  'surveillancedrone',
  'artificialintelligencedrone',
  'minidrone',
  'vtol2meter',
  'vtol4meter',

  // Defence Technology
  'jetfuelfixwingplane',
  'brushlessmotorplanes',
  'rcplane',
  'bulletproofjackets',
  'interceptordrones',

  // Electric 2 Wheeler
  'e2wchassis',
  'e2wbatterymanagementsystem',
  'e2wpowertrail',

  // Electric 4 Wheeler
  'e4wchassis',
  'e4wbatterymanagementsystem',
  'e4wpowertrail',

  // Hydrogen Economy
  'rocketenginehydrogen',
  'hydrogenengineuav',

  // Quantum Technology
  'quantumnavigation',
  'quantumclock',
  'quantumsensorimaging',
  'quantumcommunication',

  // Renewable Energy
  'quantumsolarpanel',
  'topconsolarpanel',
  'bifacialsolarpanel',
  'windturbineswaveenergy',

  // Digital Infrastructure
  'datacentresetup',

 

  // Graphene
  'grapheneoxidematerial',
  'grapheneink',
  'graphenethermalmaterial',

  // Healthcare Sector
  'injectables',
  'activepharmaceuticalingredients',
  'intravenousfluids',

  // Manufacturing Sector
 ,

  // Industry Sector
 

  // Mining Sector
  // Power Generation
  'cnggeneration',

  // Services Sector
 

  // Tech & Innovation
  
  
];

const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [protectedVideoUrl, setProtectedVideoUrl] = useState('');
  const [showComingSoonModal, setShowComingSoonModal] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!projectId) {
      setData(null);
      return;
    }

    const currentKeyClean = cleanKey(projectId);

    // Trigger popup if current route matches target coming soon items
    if (COMING_SOON_KEYS.includes(currentKeyClean)) {
      setShowComingSoonModal(true);
    } else {
      setShowComingSoonModal(false);
    }

    // 1. Direct key match
    let found = sectorData[projectId];

    // 2. Normalized key fallback
    if (!found) {
      const matchedKey = Object.keys(sectorData).find(
        (key) => cleanKey(key) === currentKeyClean
      );
      if (matchedKey) {
        found = sectorData[matchedKey];
      }
    }

    if (found) {
      setData(found);
      setIsPlaying(false);

      let isMounted = true;
      if (found.video) {
        fetch(process.env.PUBLIC_URL + found.video)
          .then((res) => {
            if (!res.ok) throw new Error('Video asset not found');
            return res.blob();
          })
          .then((blob) => {
            if (isMounted) {
              setProtectedVideoUrl(URL.createObjectURL(blob));
            }
          })
          .catch(() => {
            if (isMounted) {
              setProtectedVideoUrl(process.env.PUBLIC_URL + found.video);
            }
          });
      } else {
        setProtectedVideoUrl('');
      }

      return () => {
        isMounted = false;
      };
    } else {
      setData(null);
    }
  }, [projectId]);

  // Highlight the current section in the sticky section bar
  useEffect(() => {
    if (!data || typeof IntersectionObserver === 'undefined') return undefined;
    const ids = ['pj-overview', 'pj-video', 'pj-different', 'pj-future'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [data]);

  const handleTogglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.muted = false;
        videoRef.current
          .play()
          .catch((err) => console.error('Video playback error:', err));
        setIsPlaying(true);
      }
    }
  };

  const handleGoBack = () => {
    setShowComingSoonModal(false);
    navigate(-1);
  };

  const scrollToSection = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!data) {
    return (
      <div className="pd-v4-notfound">
        <h1>COMING SOON</h1>
        <p style={{ color: '#888', marginTop: '12px', fontSize: '0.9rem' }}>
          Requested Route: <code>{projectId}</code>
        </p>
      </div>
    );
  }

  // Normalize highlight cards or points into a single array
  const highlightsList =
    data.introCards ||
    (data.introPoints ? data.introPoints.map((pt) => ({ text: pt })) : []);

  const hasIntro = Boolean(data.introText || highlightsList.length > 0);
  const hasVideo = Boolean(data.video || data.description);
  const hasDifferent = Boolean(data.differentText && data.differentText.length > 0);
  const hasFuture = Boolean(data.futureProspects && data.futureProspects.length > 0);

  const sectionLinks = [
    hasIntro && { id: 'pj-overview', label: 'Overview' },
    hasVideo && { id: 'pj-video', label: data.video ? 'Video' : 'Solutions' },
    hasDifferent && { id: 'pj-different', label: data.differentTitle || 'Why we are different?' },
    hasFuture && { id: 'pj-future', label: data.futureTitle || 'FUTURE PROSPECTS' },
  ].filter(Boolean);

  return (
    <div className="pj-wrapper">
      {/* --- COMING SOON MODAL POPUP --- */}
      {showComingSoonModal && (
        <div className="cs-modal-overlay">
          <div className="cs-modal-card">
            <div className="cs-modal-badge">COMING SOON</div>
            <h2>{data.title}</h2>
            <h3>{data.subtitle}</h3>
            <p>
              Information for this enterprise sector is currently under development. Stay tuned for updates!
            </p>
            <div className="cs-modal-actions">
              <button className="cs-btn-back" onClick={handleGoBack}>
                Go Back
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 1. HERO: text panel + framed photo */}
      <section className="pj-hero">
        <div className="pj-hero-inner">
          <div className="pj-hero-text">
            {data.tag && <span className="pj-eyebrow">{data.tag}</span>}
            <h1 className="pj-hero-title">{data.title}</h1>
            <div className="pj-hero-sub">
              <span className="pj-hero-rule"></span>
              <h2>{data.subtitle}</h2>
            </div>
          </div>

          <div className="pj-hero-media">
            <div className="pj-hero-frame"></div>
            <div
              className="pj-hero-photo"
              style={{
                backgroundImage: `url(${
                  process.env.PUBLIC_URL + (data.image || '/images/default-hero.jpg')
                })`,
              }}
              role="img"
              aria-label={data.title}
            ></div>
            <div className="pj-hero-caption">Aaryans Global Projects</div>
          </div>
        </div>
      </section>

      {/* 2. Sticky section bar */}
      {sectionLinks.length > 1 && (
        <nav className="pj-subnav" aria-label="Page sections">
          <div className="pj-container pj-subnav-inner">
            {sectionLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`pj-subnav-link ${activeSection === link.id ? 'is-active' : ''}`}
                onClick={scrollToSection(link.id)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}

      {/* 3. OVERVIEW */}
      {hasIntro && (
        <section className="pj-overview" id="pj-overview">
          <div className="pj-container">
            <div className="pj-overview-grid">
              <div className="pj-overview-text">
                <span className="pj-eyebrow pj-eyebrow-maroon">
                  {data.tag || 'Enterprise Initiative'}
                </span>
                <h2 className="pj-heading">{data.introTitle || data.title}</h2>

                <p className="pj-lead">
                  Strategic modernization and sustainable technology deployment engineered for scale and community empowerment.
                </p>

                {data.introText && <p className="pj-body">{data.introText}</p>}
              </div>

              {data.introImage && (
                <div className="pj-overview-media">
                  <div className="pj-media-frame"></div>
                  <div className="pj-media-img">
                    <img
                      src={process.env.PUBLIC_URL + data.introImage}
                      alt={data.introTitle || data.title || 'Strategic Overview'}
                      loading="lazy"
                    />
                  </div>
                  <div className="pj-media-tab">
                    <strong>Strategic Venture</strong>
                    <span>High Precision &amp; Scalability</span>
                  </div>
                </div>
              )}
            </div>

            {highlightsList.length > 0 && (
              <ol className={`pj-points pj-points-${Math.min(highlightsList.length, 4)}`}>
                {highlightsList.map((card, i) => (
                  <li key={i} className="pj-point">
                    <span className="pj-point-num">{String(i + 1).padStart(2, '0')}</span>
                    <p>{card.text}</p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>
      )}

      {/* 4. VIDEO / SOLUTIONS */}
      {hasVideo && (
        <section
          className={`pj-video ${isPlaying ? 'is-playing' : ''}`}
          id="pj-video"
        >
          <div className="pj-container">
            <div className={`pj-video-grid ${data.video ? '' : 'no-video'}`}>
              {data.video && (
                <div className="pj-video-stage">
                  <div
                    className={`pj-video-card ${isPlaying ? 'is-active' : ''}`}
                    onClick={handleTogglePlay}
                  >
                    <video
                      ref={videoRef}
                      key={protectedVideoUrl}
                      loop
                      playsInline
                      className="pj-video-el"
                      muted
                      controlsList="nodownload noRemotePlayback"
                      disablePictureInPicture
                    >
                      {protectedVideoUrl && <source src={protectedVideoUrl} type="video/mp4" />}
                    </video>

                    {/* transparent shield keeps native controls / context menu away */}
                    <div className="pj-video-shield"></div>

                    {!isPlaying && (
                      <div className="pj-video-play">
                        <span className="pj-play-circle">▶</span>
                        <span className="pj-play-text">WATCH VIDEO</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="pj-video-copy">
                <h2 className="pj-heading">
                  {data.title} <br />
                  <span className="pj-accent">{data.subtitle || 'Solutions'}</span>
                </h2>
                <p className="pj-body">{data.description}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. SOCIAL BAND */}
      {data.socialLinks && data.socialLinks.length > 0 && (
        <section className="pj-social">
          <div className="pj-container pj-social-inner">
            <h3 className="pj-social-text">
              Connect and stay updated through our official channels
            </h3>
            <div className="pj-social-icons">
              {data.socialLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pj-social-link"
                  aria-label={link.platform}
                >
                  {link.platform === 'instagram' && <FaInstagram />}
                  {link.platform === 'youtube' && <FaYoutube />}
                  {link.platform === 'google' && <FaGoogle />}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. WHY WE ARE DIFFERENT */}
      {hasDifferent && (
        <section className="pj-different" id="pj-different">
          <div className="pj-container pj-different-grid">
            <div className="pj-different-head">
              <span className="pj-eyebrow pj-eyebrow-maroon">Aaryans</span>
              <h2 className="pj-heading">{data.differentTitle || 'Why we are different?'}</h2>
            </div>
            <div className="pj-different-copy">
              {data.differentText.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. FUTURE PROSPECTS */}
      {hasFuture && (
        <section className="pj-future" id="pj-future">
          <div className="pj-container">
            <h3 className="pj-future-title">{data.futureTitle || 'FUTURE PROSPECTS'}</h3>
            <div className="pj-future-list">
              {data.futureProspects.map((item, index) => (
                <article
                  key={index}
                  className={`pj-future-row ${index % 2 !== 0 ? 'reverse' : ''} ${item.image ? '' : 'no-image'}`}
                >
                  <div className="pj-future-copy">
                    <span className="pj-future-num">{String(index + 1).padStart(2, '0')}</span>
                    <p>{item.text}</p>
                  </div>
                  {item.image && (
                    <div className="pj-future-media">
                      <img
                        src={process.env.PUBLIC_URL + item.image}
                        alt={`Future Prospect ${index + 1}`}
                        loading="lazy"
                      />
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProjectDetail;