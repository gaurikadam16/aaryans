import React, { useEffect, useRef } from 'react';
import './ContactForm.css';

/*
 * New HubSpot embed (forms/embed + hs-form-frame).
 * The script scans the page for `.hs-form-frame` divs when it loads.
 * In a React app the div may mount after the script has already run,
 * so we (re)insert the script every time this component mounts.
 */
const HubspotFormFrame = ({ portalId, formId, region }) => {
  const frameRef = useRef(null);

  useEffect(() => {
    const scriptSrc = `https://js-${region}.hsforms.net/forms/embed/${portalId}.js`;
    const frame = frameRef.current;

    // Remove any old copy of the script so it scans the page again
    document
      .querySelectorAll(`script[src="${scriptSrc}"]`)
      .forEach((s) => s.parentNode.removeChild(s));

    const script = document.createElement('script');
    script.src = scriptSrc;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      // Clear the rendered form so only ONE form exists if the page is revisited
      if (frame) frame.innerHTML = '';
    };
  }, [portalId, formId, region]);

  return (
    <div
      ref={frameRef}
      className="hs-form-frame"
      data-region={region}
      data-form-id={formId}
      data-portal-id={portalId}
    ></div>
  );
};

const ContactForm = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="unique-contact-wrapper">
      <div className="glass-container">
        {/* Left Section: Visual/Info */}
        <div className="contact-info-panel">
          <h3>Connect with Aaryans Group</h3>
          <p>Join us in driving innovation and building success across global industries.</p>

          <div className="info-item">
            <span>📍</span>
            <div>
              <strong>Head Office</strong><br />
              Nanded City, Pune, Maharashtra, India
            </div>
          </div>

          <div className="info-item">
            <span>✉️</span>
            <div>
              <strong>Email Us</strong><br />
              contact@aaryansgroup.org
            </div>
          </div>
        </div>

        {/* Right Section: HubSpot Form */}
        <div className="contact-form-panel">
          <h2 className="panel-title">Global Inquiry</h2>
          <div className="form-scroll-area">
            <HubspotFormFrame
              region="na2"
              portalId="248359790"
              formId="36acf96c-a411-4986-9b5e-95572238d4ce"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;