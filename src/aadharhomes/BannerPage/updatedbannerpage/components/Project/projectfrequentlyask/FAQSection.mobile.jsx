import React, { useState } from 'react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import './FAQSection.mobile.css';

const FAQSectionMobile = ({ projectViewDetails = {}, onShowCallback = () => {} }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const formatDate = (dateString) => {
    if (!dateString) return 'To be announced';
    try {
      return format(new Date(dateString), 'MMMM yyyy');
    } catch {
      return 'To be announced';
    }
  };

  // Generate dynamic FAQ content based on project data
  const generateFAQs = () => {
    const faqs = [];

    if (projectViewDetails?.projectName) {
      faqs.push({
        title: `What is the exact Location of ${projectViewDetails.projectName}`,
        content: `${projectViewDetails.projectName} is strategically located in ${projectViewDetails?.projectAddress}, ${projectViewDetails?.city}. A well-connected and rapidly developing non hub.`
      });
    }

    if (projectViewDetails?.projectName && projectViewDetails?.possessionDate) {
      faqs.push({
        title: `What is the expected possession date for ${projectViewDetails.projectName} ${projectViewDetails.city}`,
        content: `${projectViewDetails.projectName} is a ${projectViewDetails?.project_Status || 'upcoming'} project with possession scheduled for ${formatDate(projectViewDetails.possessionDate)}.`
      });
    }

    if (projectViewDetails?.projectReraNo) {
      faqs.push({
        title: `How can I verify the RERA approval status of ${projectViewDetails.projectName}`,
        content: `You can verify the RERA registration status of ${projectViewDetails.projectName} by visiting the official state RERA website. The project is registered under RERA with the number ${projectViewDetails.projectReraNo}.`
      });
    }

    if (projectViewDetails?.builderName) {
      faqs.push({
        title: `Who is the developer of ${projectViewDetails.projectName} ${projectViewDetails.city}`,
        content: `${projectViewDetails.projectName} is developed by ${projectViewDetails.builderName}, a renowned real estate developer known for delivering premium residential and commercial projects across India.`
      });
    }

    if (projectViewDetails?.BhK_Details?.length > 0) {
      const bhkTypes = projectViewDetails.BhK_Details.map(data => data.bhk_type).join(', ');
      faqs.push({
        title: `What types of BHK units are available in ${projectViewDetails.projectName} ${projectViewDetails?.projectAddress}`,
        content: `${projectViewDetails.projectName} offers thoughtfully designed ${bhkTypes} ${projectViewDetails?.projectOverview !== "none" ? `${projectViewDetails.projectOverview} floors` : ""} units, catering to modern lifestyle needs.`
      });
    }

    return faqs;
  };

  const faqs = generateFAQs();

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Don't render if no FAQs are generated
  if (faqs.length === 0) {
    return null;
  }

  return (
    <section className="faq-section-mobile" style={{ paddingTop: '120px', zIndex: 1, position: 'relative' }}>
      {/* Animated Background Elements */}
      <div className="faq-section-mobile-background">
        <div className="faq-section-mobile-background-overlay">
          <div className="faq-section-mobile-float-1"></div>
          <div className="faq-section-mobile-float-2"></div>
        </div>
        <div className="faq-section-mobile-gradient-overlay"></div>
      </div>

      <div className="faq-section-mobile-content">
        {/* Mobile Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="faq-section-mobile-header"
        >
          {/* <motion.h2 
            className="footer-form-desktop-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ textAlign: 'center', width: '100%', marginBottom: '16px' }}
          >
            Enquire Now
          </motion.h2> */}

          {/* <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', marginBottom: '16px', gap: '12px' }}>
            <motion.a
              href="tel:+918527134491"
              className="footer-form-desktop-call-link"
              aria-label="Call +91 8527-134-491"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <svg className="footer-form-desktop-call-icon-svg" fill="currentColor" viewBox="0 0 24 24" style={{ width: '24px', height: '24px' }}>
                <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.55.57 1 1 0 011 1v3.61a1 1 0 01-.91 1A16 16 0 014 5.92 1 1 0 015 5h3.61a1 1 0 011 1 11.36 11.36 0 00.57 3.55 1 1 0 01-.24 1.01l-2.32 2.23z"/>
              </svg>
              <span className="footer-form-desktop-call-number">8527-134-491</span>
            </motion.a>
          </div> */}
          
          <h2 className="faq-section-mobile-subtitle">
            FREQUENTLY ASKED QUESTIONS
          </h2>

          {/* <h3 className="faq-section-mobile-title">
            Everything You Need to Know
          </h3> */}
          <div className="faq-section-mobile-accent-line"></div>
        </motion.div>

        {/* Mobile FAQ Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="faq-section-mobile-faq-content"
        >
          <div className="faq-section-mobile-faq-list">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="faq-section-mobile-faq-item"
              >
                <div className="faq-section-mobile-faq-item">
                  {/* Glow Effect */}
                  <div className="faq-section-mobile-faq-glow"></div>
                  
                  <div className="faq-section-mobile-faq-card">
                    
                    {/* Question */}
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="faq-section-mobile-question-button"
                    >
                      <h4 className="faq-section-mobile-question">
                        {faq.title}?
                      </h4>
                      <motion.div 
                        className={`faq-section-mobile-chevron ${openIndex === index ? 'open' : ''}`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </motion.div>
                    </button>

                    {/* Answer */}
                    <motion.div 
                      className="faq-section-mobile-answer"
                      initial={false}
                      animate={{ height: openIndex === index ? 'auto' : 0 }}
                    >
                      <div className={`faq-section-mobile-answer-inner ${openIndex === index ? 'open' : ''}`}>
                        <div className="faq-section-mobile-divider"></div>
                        <p className="faq-section-mobile-answer-text">
                          {faq.content}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mobile Contact CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="faq-section-mobile-cta"
        >
          <div className="faq-section-mobile-cta">
            {/* Glow Effect */}
            <div className="faq-section-mobile-cta-glow"></div>
            
            <motion.div 
              className="faq-section-mobile-cta-card"
              whileHover={{ scale: 1.02 }}
            >
              <div className="faq-section-mobile-cta-row">
                
                {/* Left Content */}
                <div className="faq-section-mobile-cta-left">
                  <motion.div 
                    className="faq-section-mobile-cta-icon"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </motion.div>
                  <div>
                    <h4 className="faq-section-mobile-cta-title">Still have questions?</h4>
                    <p className="faq-section-mobile-cta-subtitle">We're here to help you with any queries about this project.</p>
                  </div>
                </div>

                {/* Right Button */}
                <motion.button
                  onClick={onShowCallback}
                  className="faq-section-mobile-cta-button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>Contact Us</span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSectionMobile;
