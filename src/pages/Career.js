import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Career.css';

const HubspotFormInit = ({ portalId, formId, region }) => {
  // Use a ref to track if the form is already initialized
  const isLoaded = React.useRef(false);

  useEffect(() => {
    // Prevent double execution
    if (isLoaded.current) return;

    const script = document.createElement('script');
    script.src = 'https://js.hsforms.net/forms/v2.js';
    script.async = true;
    script.defer = true;

    script.onload = () => {
      if (window.hbspt && !isLoaded.current) {
        // Clear container completely before creating
        const container = document.getElementById('hubspot-form-container');
        if (container) container.innerHTML = '';

        window.hbspt.forms.create({
          region: region,
          portalId: portalId,
          formId: formId,
          target: "#hubspot-form-container"
        });

        isLoaded.current = true; // Mark as loaded
      }
    };

    document.body.appendChild(script);

    return () => {
      // Clean up when modal closes
      isLoaded.current = false;
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [portalId, formId, region]);

  return (
    <div
      id="hubspot-form-container"
      style={{ width: '100%', minHeight: '300px' }}
    ></div>
  );
};

const Career = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeModal, setActiveModal] = useState(null); // 'apply' or 'internship'
  const [selectedJob, setSelectedJob] = useState(null);
  const jobsRef = useRef(null);

  const jobs = [
    { id: 1, dept: 'Swarang', role: 'Video Editor', date: 'April 25, 2025' },
    { id: 2, dept: 'NewsUncut', role: 'Cameraman & Video Editor', date: '23 May - 15 June, 2025' }
  ];

  const internships = [
    { id: 101, role: 'Web Development Intern', duration: '3 Months', type: 'Remote/Office' },
    { id: 102, role: 'video editor Intern', duration: '2 Months', type: 'Office' },
    { id: 103, role: 'cameraman intern', duration: '3 Months', type: 'Hybrid' },
    { id: 104, role: 'cameraman and video editor Intern', duration: '6 Months', type: 'Office' }
  ];

  const filteredJobs = jobs.filter(job =>
    job.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.dept.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openApplyModal = (job) => {
    setSelectedJob(job);
    setActiveModal('apply');
  };

  const closeModals = () => {
    setActiveModal(null);
    setSelectedJob(null);
  };

  // Close popups with Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
        setSelectedJob(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const scrollToJobs = () => {
    if (jobsRef.current) {
      jobsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const cardVariants = ['maroon', 'dark'];

  const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.6, ease: 'easeOut' }
  };

  return (
    <div className="cr-page">
      {/* SECTION 1: HERO + SEARCH */}
      <section className="cr-hero">
        <div className="cr-hero-bg" aria-hidden="true">
          <img
            src="https://zxvv4tusqcw9wo0o.public.blob.vercel-storage.com/images/career.jpg"
            alt="Career"
          />
          <div className="cr-hero-shade" />
        </div>

        <div className="cr-container cr-hero-inner">
          <motion.div
            className="cr-hero-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p className="cr-hero-subtitle">Global Impact • Your Future</p>
            <h1 className="cr-hero-title">Career</h1>
            <div className="cr-hero-line"></div>
          </motion.div>

          <motion.aside
            className="cr-search-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          >
            <h2>Find Your Job In Aaryan's</h2>
            <div className="cr-search-input">
              <input
                type="text"
                placeholder="Enter Job Role"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') scrollToJobs(); }}
              />
              <button type="button" onClick={scrollToJobs}>Search</button>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* SECTION 2: ALL AVAILABLE JOBS */}
      <section className="cr-jobs" ref={jobsRef}>
        <div className="cr-container">
          <div className="cr-jobs-head">
            <h2 className="cr-section-title">All Available Jobs <span>In Aaryan's</span></h2>
          </div>

          <div className="cr-jobs-grid">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job, i) => (
                <motion.div
                  className={`cr-job-card cr-card-${cardVariants[i % cardVariants.length]}`}
                  key={job.id}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                >
                  <div className="cr-job-card-header">
                    <span className="cr-dept-tag">{job.dept}</span>
                    <span className="cr-date-text">{job.date}</span>
                  </div>
                  <h3 className="cr-job-role-title">{job.role}</h3>
                  <div className="cr-job-card-footer">
                    <button className="cr-apply-btn" onClick={() => openApplyModal(job)}>
                      Apply Now <span>→</span>
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="cr-no-results">No jobs found for "{searchQuery}"</div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3: STUDENT OPPORTUNITIES */}
      <section className="cr-students">
        <div className="cr-container cr-students-row">
          <motion.div className="cr-students-card" {...fadeUp}>
            <h2>Student <br /><span>Opportunities</span></h2>
            {/* TRIGGER FOR MODAL 2 */}
            <button
              className="cr-internship-btn"
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setActiveModal('internship');
              }}
            >
              View Internships →
            </button>
          </motion.div>

          <motion.div className="cr-students-desc" {...fadeUp}>
            <p>
              Interns tackle hands-on projects and design challenges, constantly upending
              conventions and pushing boundaries. Students may also apply for
              <strong> Aaryan's START</strong>, an immersive 12-week capstone program.
            </p>
          </motion.div>
        </div>
      </section>

      {/* MODAL 1: JOB APPLICATION (HubSpot) */}
      <AnimatePresence>
        {activeModal === 'apply' && (
          <motion.div
            className="cr-modal-overlay"
            onClick={closeModals}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="cr-modal-card"
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
            >
              <button className="cr-close-modal" onClick={closeModals} aria-label="Close">&times;</button>
              <h3 className="cr-modal-title">Apply for {selectedJob?.role}</h3>
              <p className="cr-modal-sub">Department: {selectedJob?.dept}</p>

              {/* Passing the Form ID from your most recent HubSpot settings */}
              <HubspotFormInit
                region="na2"
                portalId="246152593"
                formId="918068ea-4393-4ae9-9530-106913109fe7"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 2: INTERNSHIP OPPORTUNITIES */}
      <AnimatePresence>
        {activeModal === 'internship' && (
          <motion.div
            className="cr-modal-overlay"
            onClick={closeModals}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="cr-modal-card cr-internship-modal"
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
            >
              <button className="cr-close-modal" onClick={closeModals} aria-label="Close">&times;</button>
              <h3 className="cr-modal-title">Student <span>Internships</span></h3>
              <div className="cr-internship-list">
                {internships.map(intern => (
                  <div className="cr-intern-item" key={intern.id}>
                    <div className="cr-intern-info">
                      <h4>{intern.role}</h4>
                      <span>{intern.duration} • {intern.type}</span>
                    </div>
                    {/* Clicking Apply inside Internship opens the Apply Modal */}
                    <button
                      className="cr-intern-apply"
                      onClick={() => openApplyModal({ role: intern.role, dept: 'Internship Program' })}
                    >
                      Apply
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Career;