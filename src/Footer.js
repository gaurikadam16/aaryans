import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

/* Small inline icons (no extra packages needed) */
const PinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9 6l6 6-6 6" />
  </svg>
);

const Footer = () => {
  // Google Maps search URL for the Head Office
  const address = 'Symphony IT Park, Nanded City, Pune, Maharashtra 411041';
  const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  // Industries shown as plain text (not clickable)
  const industries = [
    'Agriculture / Organic',
    'Food & Hospitality',
    'Environmental & Energy',
    'Infrastructure & Real Estate',
    'Information Technology',
    'Manufacturing',
    'Media & Entertainment',
    'Tourism',
  ];

  const quickLinks = [
    { to: '/about', label: 'About Us' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/career', label: 'Career' },
  ];

  return (
    <footer className="ft">
      <div className="ft-container">

        {/* COLUMN 1: BRANDING */}
        <div className="ft-brand">
          <img
            src="https://zxvv4tusqcw9wo0o.public.blob.vercel-storage.com/images/Aaryans_logo_new_01.jpg"
            alt="Aaryans Group"
            className="ft-logo"
          />
          <p className="ft-description">
            Aaryans Group is serving millions of customers across Agriculture &amp; Farming, Gold Refinery,
            Metal Production, Automobiles, Chemical, Bio-Fuel, Green Energy, Pharmaceuticals &amp; Healthcare,
            Sugar Production, Waste Management, Import and Export, Education Sector, Marketing and Advertising,
            Aviation Industry, Business Analysis Service, Tourism, Petroleum Industry, Space Vehicles, Satellite
            Channel, Power, Infrastructure, Steel, Media &amp; Entertainment, Hospitality and IT sectors.
          </p>
        </div>

        {/* COLUMN 2: INDUSTRIES (text only) */}
        <div className="ft-col">
          <h4 className="ft-heading">Industries</h4>
          <ul className="ft-list">
            {industries.map((name) => (
              <li key={name} className="ft-industry">
                <span className="ft-bullet" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        </div>

        {/* COLUMN 3: QUICK LINKS */}
        <div className="ft-col">
          <h4 className="ft-heading">Quick Links</h4>
          <ul className="ft-list">
            {quickLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="ft-link">
                  <span className="ft-link-arrow"><ArrowIcon /></span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* COLUMN 4: CONTACT US */}
        <div className="ft-col">
          <h4 className="ft-heading">Contact Us</h4>

          <a
            href={mapSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ft-contact"
          >
            <span className="ft-icon"><PinIcon /></span>
            <span>
             
              Symphony IT Park, Nanded City,<br />
              Pune, Maharashtra 411041
            </span>
          </a>

          <a href="tel:+917744038427" className="ft-contact">
            <span className="ft-icon"><PhoneIcon /></span>
            <span>
             
              +91 774 403 8427
            </span>
          </a>

          <a href="mailto:contact@aaryansgroup.org" className="ft-contact">
            <span className="ft-icon"><MailIcon /></span>
            <span>
             
              contact@aaryansgroup.org
            </span>
          </a>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="ft-bottom">
        <p>© {new Date().getFullYear()} Aaryans Group of Companies. All Rights Reserved.</p>
        <p className="ft-bottom-tag">Keep in Touch</p>
      </div>
    </footer>
  );
};

export default Footer;