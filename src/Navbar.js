// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

/* =========================================
   OUR INDUSTRIES dropdown
   ========================================= */
const industriesData = {
  "Agri Tech": [
    "Hydroponic Farming",
    "Organic Farming"
  ],
  "Artificial Intelligence": [],
  "Hydrogen Economy": [
    "Mukti Vehicle",
    "Bhakti Vehicle",
    "Rocket Engine",
    "Hydrogen Engine (UAV)",
    "Soham Plant"
  ],
  "Information Technology": [
    "Aaryans Search Engine - Lookup",
    "Entertainment App - Idiot Box",
    "Financial App - My Treasury"
  ],
  "Media & Entertainment": ['Aatharv Events', 'Agc Sports', 'Sumukh Production ( Marathi Film Production House)', 'Vishwavinayak Production (Film Production House)', 'News Uncut (Marathi News Channel)', 'OTT Apps: “Idiot box” And “Saltpix”', 'Praja Jagruti (Marathi Newspaper)', 'Sumukh Chitra (Theatre Company)', 'Swarang Infotainment Channel'],
   "Publication's": ['Chitran Magazine (Education In Arts And Drawing)', 'Onecut (Entertainment Magazine)', 'Masters Stroke (Business Magazine)', 'Swaroop Creation (Book Publishing And Printing House)']
};

/* =========================================
   R&D dropdown
   ========================================= */
const rndData = {
  "Semiconductor / Micro Electronics": [
    "Aaryans Fab Briefcase",
    "Moscon Product"
  ],
  "Electronics Manufacturing": [
    "PCB Boards",
    "Integrated Circuits (IC)",
    "LED Display"
  ],
  "Robotics and Automations": [
    "Robotic Dog",
    "Robotic Arm",
    "Humanoid Robot - Multifunctional",
    "Information Robots",
    "Robotic Kit - Education"
  ],
  "Space Technology": [
    "Space Debris",
    "Space Debris (Lab Demo)"
  ],
  "Satellites": [
    "Psudo Satellite",
    "LEO Satellite",
    "UEO / GEO satellite",
    "Satellite"
  ],
  "Launch vehicles": [
    "Solid Fuel Rockets 6 feet",
    "Solid Fuel Rockets 8 feet",
    "Solid Fuel Rockets 12 feet",
    "Solid Fuel Rockets 18 feet - 3 stage",
    "5 Stage Rocket Vehicle - Prototype",
    "Nuclear Fusion Rocket Engine - Prototype"
  ],
  "Aerospace": [
    "Agriculture Drone",
    "Surveillance Drone",
    "Artificial Intelligence Drone",
    "Mini Drone",
    "VTOL (2 meter)",
    "VTOL (4 meter)"
  ],
  "Defence Technology": [
    "Jet Fuel Fix Wing Plane",
    "Brush Less Motor Planes",
    "RC Plane",
    "Bullet Proof Jackets",
    "Interceptor Drones"
  ],
  "Electric 2 wheeler": [
    "E2W Chassis",
    "E2W Battery Management System",
    "E2W Power Trail"
  ],
  "Electric 4 wheeler": [
    "E4W Chassis",
    "E4W Battery Management System",
    "E4W Power Trail"
  ],
  "Quantum Technology": [
    "Quantum Navigation",
    "Quantum Clock",
    "Quantum Sensor Imaging",
    "Quantum Communication"
  ],
  "Renewable Energy": [
    "Quantum Solar Panel",
    "Topcon Solar Panel",
    "Bifacial Solar Panel",
    "Wind Turbines & Wave Energy"
  ],
  "Digital Infrastructure": [
    "Data Centre Set Up"
  ],
  "Health care tech": [
    "Injectables",
    "Active Pharmaceutical Ingredients",
    "Intravenous Fluids"
  ],
  "Graphene": [
    "Graphene Oxide Material",
    "Graphene Ink",
    "Graphene Thermal Material"
  ]
};

// Explicit slug mapping to ensure 100% route-to-data fidelity
const slugOverrides = {
  // Direct category clicks
  "Artificial Intelligence": "artificial-intelligence",

  // Specific projects
  "Aaryans Fab Briefcase": "aaryans-fab-briefcase",
  "Moscon Product": "moscon-product",
  "PCB Boards": "pcb-boards",
  "Integrated Circuits (IC)": "integrated-circuits",
  "LED Display": "led-display",
  "Robotic Dog": "robotic-dog",
  "Robotic Arm": "robotic-arm",
  "Humanoid Robot - Multifunctional": "humanoid-robot-multifunctional",
  "Information Robots": "information-robots",
  "Robotic Kit - Education": "robotic-kit-education",
  "Space Debris": "space-debris",
  "Space Debris (Lab Demo)": "space-debris-lab-demo",
  "Psudo Satellite": "psudo-satellite",
  "LEO Satellite": "leo-satellite",
  "UEO / GEO satellite": "ueo-geo-satellite",
  "Satellite": "satellite",
  "Solid Fuel Rockets 6 feet": "solid-fuel-rockets-6-feet",
  "Solid Fuel Rockets 8 feet": "solid-fuel-rockets-8-feet",
  "Solid Fuel Rockets 12 feet": "solid-fuel-rockets-12-feet",
  "Solid Fuel Rockets 18 feet - 3 stage": "solid-fuel-rockets-18-feet-3-stage",
  "5 Stage Rocket Vehicle - Prototype": "5-stage-rocket-vehicle-prototype",
  "Nuclear Fusion Rocket Engine - Prototype": "nuclear-fusion-rocket-engine-prototype",
  "Agriculture Drone": "agriculture-drone",
  "Surveillance Drone": "surveillance-drone",
  "Artificial Intelligence Drone": "artificial-intelligence-drone",
  "Mini Drone": "mini-drone",
  "VTOL (2 meter)": "vtol-2-meter",
  "VTOL (4 meter)": "vtol-4-meter",
  "Jet Fuel Fix Wing Plane": "jet-fuel-fix-wing-plane",
  "Brush Less Motor Planes": "brush-less-motor-planes",
  "RC Plane": "rc-plane",
  "Bullet Proof Jackets": "bullet-proof-jackets",
  "Interceptor Drones": "interceptor-drones",
  "E2W Chassis": "e2w-chassis",
  "E2W Battery Management System": "e2w-battery-management-system",
  "E2W Power Trail": "e2w-power-trail",
  "E4W Chassis": "e4w-chassis",
  "E4W Battery Management System": "e4w-battery-management-system",
  "E4W Power Trail": "e4w-power-trail",
  "Mukti Vehicle": "mukti-vehicle",
  "Bhakti Vehicle": "bhakti-vehicle",
  "Rocket Engine": "rocket-engine-hydrogen",
  "Hydrogen Engine (UAV)": "hydrogen-engine-uav",
  "Soham Plant": "soham-plant",
  "Quantum Navigation": "quantum-navigation",
  "Quantum Clock": "quantum-clock",
  "Quantum Sensor Imaging": "quantum-sensor-imaging",
  "Quantum Communication": "quantum-communication",
  "Quantum Solar Panel": "quantum-solar-panel",
  "Topcon Solar Panel": "topcon-solar-panel",
  "Bifacial Solar Panel": "bifacial-solar-panel",
  "Wind Turbines & Wave Energy": "wind-turbines-wave-energy",
  "Data Centre Set Up": "data-centre-set-up",
  "Aaryans Search Engine - Lookup": "indian-search-engine",
  "Entertainment App - Idiot Box": "entertainment-app-idiot-box",
  "Financial App - My Treasury": "financial-app-my-treasury",
  "Hydroponic Farming": "hydroponic-farming",
  "Organic Farming": "organic-farming",
  "Injectables": "injectables",
  "Active Pharmaceutical Ingredients": "active-pharmaceutical-ingredients",
  "Intravenous Fluids": "intravenous-fluids",
  "Graphene Oxide Material": "graphene-oxide-material",
  "Graphene Ink": "graphene-ink",
  "Graphene Thermal Material": "graphene-thermal-material"
};

const resolveSlug = (text) => {
  if (slugOverrides[text]) return slugOverrides[text];
  return text
    .toLowerCase()
    .replace(/&/g, '')
    .replace(/[/\\#,+()$~%.'":*?<>{}]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
};

// every slug a dropdown links to (projects + categories without projects),
// used to highlight the right menu label on a project page
const collectSlugs = (data) => {
  const slugs = new Set();
  Object.entries(data).forEach(([category, items]) => {
    if (items && items.length > 0) items.forEach((item) => slugs.add(resolveSlug(item)));
    else slugs.add(resolveSlug(category));
  });
  return slugs;
};

// Both mega menus share the same UI; only label + data differ.
// Both keep the existing /project/:slug routes.
const megaMenus = {
  industries: {
    label: 'OUR INDUSTRIES',
    eyebrow: 'Our Industries',
    data: industriesData,
    slugs: collectSlugs(industriesData)
  },
  rnd: {
    label: 'R&D',
    eyebrow: 'Research & Development',
    data: rndData,
    slugs: collectSlugs(rndData)
  }
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const hoverTimer = useRef(null);
  const { pathname } = useLocation();

  // highlights the link of the page that is currently open
  const isCurrent = (path) => (path === '/' ? pathname === '/' : pathname.startsWith(path));
  const aboutCurrent = ['/about', '/our-team', '/chairman-desk', '/md-desk', '/ceo-desk'].some((p) => pathname.startsWith(p));

  // which mega menu owns the project page that is open
  const projectSlug = pathname.startsWith('/project/') ? decodeURIComponent(pathname.split('/')[2] || '') : null;
  const isMegaCurrent = (menuKey) => !!projectSlug && megaMenus[menuKey].slugs.has(projectSlug);

  // Hover intent: switching category waits a moment, so sweeping the mouse
  // diagonally across the category list toward the project links does not
  // swap the panel before the cursor gets there.
  const cancelHover = () => {
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };
  const queueCategory = (category) => {
    cancelHover();
    hoverTimer.current = setTimeout(() => setActiveCategory(category), 140);
  };
  const selectCategory = (category) => {
    cancelHover();
    setActiveCategory(category);
  };

  useEffect(() => cancelHover, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    const handleResize = () => setIsMobile(window.innerWidth <= 1100);

    handleResize();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const closeMenu = () => {
    cancelHover();
    setMenuOpen(false);
    setActiveDropdown(null);
    setActiveCategory(null);
    window.scrollTo(0, 0);
  };

  const openDropdown = (name) => {
    if (activeDropdown !== name) {
      cancelHover();
      setActiveCategory(null);
    }
    setActiveDropdown(name);
  };

  const closeDropdown = () => {
    cancelHover();
    setActiveDropdown(null);
    setActiveCategory(null);
  };

  const toggleDropdown = (name) => {
    if (isMobile) {
      if (activeDropdown === name) closeDropdown();
      else openDropdown(name);
    } else {
      // desktop: a click (or tap) also opens the menu, for touch screens
      openDropdown(name);
    }
  };

  const toggleCategory = (catKey) => {
    setActiveCategory(activeCategory === catKey ? null : catKey);
  };

  // Renders OUR INDUSTRIES and R&D with the exact same mega menu UI
  const renderMegaDropdown = (menuKey) => {
    const { label, eyebrow, data } = megaMenus[menuKey];
    const categoryKeys = Object.keys(data);

    // Desktop: the right-hand panel shows the hovered category
    // (the first one until the visitor hovers another).
    const shownCategory =
      activeCategory && Object.prototype.hasOwnProperty.call(data, activeCategory)
        ? activeCategory
        : categoryKeys[0];
    const shownItems = data[shownCategory] || [];

    return (
      <div
        key={menuKey}
        className={`dropdown-wrapper is-mega ${activeDropdown === menuKey ? 'is-open' : ''}`}
        onMouseEnter={() => !isMobile && openDropdown(menuKey)}
        onMouseLeave={() => !isMobile && closeDropdown()}
        onClick={() => toggleDropdown(menuKey)}
      >
        <span className={`nav-link-item ${isMegaCurrent(menuKey) ? 'is-current' : ''}`}>
          {label} <small className="drop-icon">▼</small>
        </span>

        {activeDropdown === menuKey && (
          <div className="project-simple-dropdown" onClick={(e) => e.stopPropagation()}>
            <div className="mega-inner">
              {isMobile ? (
                /* MOBILE: accordion */
                <div className="mega-grid">
                  {Object.entries(data).map(([category, items]) => {
                    const hasSubItems = items && items.length > 0;
                    const isOpen = activeCategory === category;

                    return (
                      <div key={category} className="mega-col item-group">
                        {hasSubItems ? (
                          <>
                            <div
                              className={`item-label ${isOpen ? 'active-label' : ''}`}
                              onClick={() => toggleCategory(category)}
                            >
                              <span>{category.toUpperCase()}</span>
                              <span className="arrow-small">{isOpen ? '▲' : '▼'}</span>
                            </div>

                            {isOpen && (
                              <div className="sub-menu-list">
                                {items.map((item, i) => (
                                  <Link
                                    key={i}
                                    to={`/project/${resolveSlug(item)}`}
                                    onClick={closeMenu}
                                  >
                                    {item.replace(/^E[24]W\s+/, '')}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </>
                        ) : (
                          <Link
                            to={`/project/${resolveSlug(category)}`}
                            className="item-label single-link"
                            onClick={closeMenu}
                          >
                            {category.toUpperCase()}
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* DESKTOP: categories on the left, projects on the right */
                <div className="mega-shell">
                  <ul className="mega-cats">
                    {Object.entries(data).map(([category, items]) => {
                      const hasSubItems = items && items.length > 0;
                      const isShown = shownCategory === category;

                      return (
                        <li key={category}>
                          {hasSubItems ? (
                            <button
                              type="button"
                              className={`mega-cat ${isShown ? 'is-active' : ''}`}
                              onMouseEnter={() => queueCategory(category)}
                              onMouseLeave={cancelHover}
                              onFocus={() => selectCategory(category)}
                              onClick={() => selectCategory(category)}
                            >
                              <span>{category}</span>
                              <span className="mega-cat-arrow" aria-hidden="true">→</span>
                            </button>
                          ) : (
                            <Link
                              to={`/project/${resolveSlug(category)}`}
                              className={`mega-cat ${isShown ? 'is-active' : ''}`}
                              onMouseEnter={() => queueCategory(category)}
                              onMouseLeave={cancelHover}
                              onFocus={() => selectCategory(category)}
                              onClick={closeMenu}
                            >
                              <span>{category}</span>
                              <span className="mega-cat-arrow" aria-hidden="true">→</span>
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mega-panel" key={shownCategory} onMouseEnter={cancelHover}>
                    <span className="mega-eyebrow">{eyebrow}</span>
                    <h3 className="mega-panel-title">{shownCategory}</h3>

                    {shownItems.length > 0 ? (
                      <ul className="mega-links">
                        {shownItems.map((item, i) => (
                          <li key={i}>
                            <Link to={`/project/${resolveSlug(item)}`} onClick={closeMenu}>
                              <span>{item.replace(/^E[24]W\s+/, '')}</span>
                              <span className="mega-link-arrow" aria-hidden="true">→</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <Link
                        to={`/project/${resolveSlug(shownCategory)}`}
                        className="mega-explore"
                        onClick={closeMenu}
                      >
                        Explore <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <div className={`nav-overlay ${menuOpen ? 'show' : ''}`} onClick={closeMenu}></div>
      <nav className={`nav-container ${scrolled ? 'nav-scrolled' : 'nav-initial'}`}>
        <div className="nav-wrapper">
          <Link to="/" className="nav-logo" onClick={closeMenu}>
            <img src="https://zxvv4tusqcw9wo0o.public.blob.vercel-storage.com/images/Aaryans_logo_new_01.jpg" alt="Aaryans Group" />
          </Link>

          <div
            className={`menu-toggle ${menuOpen ? 'is-active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            role="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>

          <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <Link to="/" className={`nav-link-item ${isCurrent('/') ? 'is-current' : ''}`} onClick={closeMenu}>HOME</Link>

            {/* OUR INDUSTRIES MEGA DROPDOWN */}
            {renderMegaDropdown('industries')}

            {/* R&D MEGA DROPDOWN */}
            {renderMegaDropdown('rnd')}

            <Link to="/career" className={`nav-link-item ${isCurrent('/career') ? 'is-current' : ''}`} onClick={closeMenu}>CAREER</Link>
            <Link to="/gallery" className={`nav-link-item ${isCurrent('/gallery') ? 'is-current' : ''}`} onClick={closeMenu}>GALLERY</Link>

            {/* ABOUT US DROPDOWN */}
            <div
              className={`dropdown-wrapper ${activeDropdown === 'about' ? 'is-open' : ''}`}
              onMouseEnter={() => !isMobile && openDropdown('about')}
              onMouseLeave={() => !isMobile && closeDropdown()}
              onClick={() => toggleDropdown('about')}
            >
              <span className={`nav-link-item ${aboutCurrent ? 'is-current' : ''}`}>ABOUT US <small className="drop-icon">▼</small></span>

              {activeDropdown === 'about' && (
                <div className="standard-dropdown" onClick={(e) => e.stopPropagation()}>
                  <Link to="/about" onClick={closeMenu}>About Us</Link>
                  <Link to="/our-team" onClick={closeMenu}>Our Team</Link>
                  <Link to="/chairman-desk" onClick={closeMenu}>Chairman Desk</Link>
                  <Link to="/md-desk" onClick={closeMenu}>Managing Director (MD) Desk</Link>
                  <Link to="/ceo-desk" onClick={closeMenu}>CEO Desk</Link>
                </div>
              )}
            </div>

            <Link to="/contact" className="nav-cta-btn" onClick={closeMenu}>GLOBAL INQUIRY</Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;