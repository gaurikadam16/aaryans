import React, { useEffect, useRef } from 'react';
import './ContactForm.css';

const HUBSPOT_SCRIPT_SRC = 'https://js.hsforms.net/forms/v2.js';

const HubspotFormInit = ({ portalId, formId, region }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;

    const createForm = () => {
      if (cancelled || !window.hbspt || !container) return;
      // Always start from an empty container so only ONE form can exist
      container.innerHTML = '';
      window.hbspt.forms.create({
        region: region,
        portalId: portalId,
        formId: formId,
        target: '#hubspot-contact-form-container',
      });
    };

    if (window.hbspt) {
      // HubSpot script already loaded earlier
      createForm();
    } else {
      // Re-use the script tag if it was already added (prevents loading it twice)
      let script = document.querySelector(`script[src="${HUBSPOT_SCRIPT_SRC}"]`);
      if (!script) {
        script = document.createElement('script');
        script.src = HUBSPOT_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);
      }
      script.addEventListener('load', createForm);

      return () => {
        cancelled = true;
        script.removeEventListener('load', createForm);
        if (container) container.innerHTML = '';
      };
    }

    return () => {
      cancelled = true;
      if (container) container.innerHTML = '';
    };
  }, [portalId, formId, region]);

  return <div id="hubspot-contact-form-container" ref={containerRef}></div>;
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
              <strong>Head Office</strong><br/>
              Nanded City, Pune, Maharashtra, India
            </div>
          </div>
          
          <div className="info-item">
            <span>✉️</span> 
            <div>
              <strong>Email Us</strong><br/>
              contact@aaryansgroup.org
            </div>
          </div>
        </div>

        {/* Right Section: HubSpot Form */}
        <div className="contact-form-panel">
          <h2 className="panel-title">Global Inquiry</h2>
          <div className="form-scroll-area">
             <HubspotFormInit 
                region="na2" 
                portalId="246152593" 
                formId="f4be5507-cf44-48d4-9604-420cda054a29" 
             />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;