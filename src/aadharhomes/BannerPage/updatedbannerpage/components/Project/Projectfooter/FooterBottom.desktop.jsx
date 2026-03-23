import React from 'react';
import './FooterBottom.desktop.css';

const FooterBottomDesktop = ({ projectViewDetails = {}, projectTitle = "" }) => {
  return (
    <div className="footer-bottom-wrapper">

      {/* Disclaimer Section */}
      <div className="footer-form-desktop-disclaimer-section">
        <div className="footer-form-desktop-disclaimer-container">
          <div className="footer-form-desktop-disclaimer-content">
            <h4 className="footer-form-desktop-disclaimer-title">Disclaimer</h4>
            <p className="footer-form-desktop-disclaimer-text">
              The information provided on this project page is shared only for general awareness and user understanding. It does not represent any offer, commitment, warranty, or endorsement. Project details are gathered from publicly available sources such as State RERA websites, official builder portals, and documents shared by authorized channel partners, including brochures, price lists, and payment plans. The platform presents this information in a simplified format to help users with research and comparison. It does not own or control the content. Buyers are strongly advised to verify all project details, approvals, pricing, and terms directly with the builder or promoter before making any purchase decision.
            </p>
          </div>
        </div>
      </div>

      {/* White Divider Line */}
      {/* <div className="footer-divider"></div> */}

      {/* Copyright Section */}
      <div className="footer-form-desktop-copyright-section">
        <div className="footer-form-desktop-copyright-content">
          <p className="footer-form-desktop-copyright-text">
            Copyright 2026. {projectViewDetails?.projectName || projectTitle || "100acress"}
            <span className="footer-form-desktop-copyright-separator">|</span>
            <a href="/" className="footer-form-desktop-copyright-link">Home</a>
            <span className="footer-form-desktop-copyright-separator">|</span>
            <a href="/privacy-policy/" className="footer-form-desktop-copyright-link">Privacy Policy</a>
            <span className="footer-form-desktop-copyright-separator">|</span>
            <a href="/terms-and-conditions/" className="footer-form-desktop-copyright-link">Terms & Conditions</a>
            <span className="footer-form-desktop-copyright-separator">|</span>
            <a href="/disclaimer/" className="footer-form-desktop-copyright-link">Disclaimer</a>
            <span className="footer-form-desktop-copyright-separator">|</span>
            <a href="/blog/" className="footer-form-desktop-copyright-link">Blog</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FooterBottomDesktop;
