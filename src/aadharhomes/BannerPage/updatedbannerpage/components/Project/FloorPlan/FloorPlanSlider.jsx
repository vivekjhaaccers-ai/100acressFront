'use client';

import React, { useState, useRef, useEffect } from 'react';
import CallbackModal from '../../CallbackModal';

const FloorPlanSlider = ({ floorPlans = [], projectTitle = "", projectViewDetails = {}, bhkDetails = [] }) => {
  const [unlockedIndices, setUnlockedIndices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const sliderRef = useRef(null);

  // Initialize with empty array - don't load from localStorage
  useEffect(() => {
    setUnlockedIndices([]);
  }, [projectViewDetails?.id, projectViewDetails?.projectName]);

  const getSlidesToShow = () => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const [slidesToShow, setSlidesToShow] = useState(getSlidesToShow());

  useEffect(() => {
    const handleResize = () => {
      setSlidesToShow(getSlidesToShow());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showModal]);

  const handleViewFloorPlan = (index) => {
    setSelectedIndex(index);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handlePrev = () => {
    const totalPages = Math.ceil(floorPlans.length / slidesToShow);
    setCurrentPage(prev => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    const totalPages = Math.ceil(floorPlans.length / slidesToShow);
    setCurrentPage(prev => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  if (!floorPlans || floorPlans.length === 0) {
    return (
      <section style={{ padding: '64px 16px', background: '#2d94b3' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#e0e7ff' }}>No floor plans available</p>
        </div>
      </section>
    );
  }

  const totalPages = Math.ceil(floorPlans.length / slidesToShow);
  const visibleFloorPlans = floorPlans.slice(
    currentPage * slidesToShow,
    currentPage * slidesToShow + slidesToShow
  );

  return (
    <section style={{ padding: '64px 16px', background: '#2d94b3' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#ffffff', marginBottom: '16px', lineHeight: '1.2' }}>
            Floor Plans
          </h2>
          <div style={{ width: '96px', height: '4px', background: 'linear-gradient(to right, #d97706, #fbbf24)', borderRadius: '9999px', margin: '0 auto 16px' }}></div>
          <p style={{ color: '#e0e7ff', fontSize: '18px' }}>
            Explore our premium floor plan configurations
          </p>
        </div>

        {/* Slider Container */}
        <div style={{ position: 'relative', marginBottom: '32px' }}>
          {/* Slider */}
          <div
            ref={sliderRef}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ display: 'flex', gap: '24px' }}>
              {visibleFloorPlans.map((plan, idx) => {
                const actualIndex = currentPage * slidesToShow + idx;
                const isUnlocked = unlockedIndices.includes(actualIndex);

                return (
                  <div
                    key={actualIndex}
                    style={{ flex: '1', minWidth: 0 }}
                  >
                    {/* Floor Plan Card */}
                    <div style={{
                      background: 'white',
                      border: '1px solid #f3f4f6',
                      padding: '24px',
                      borderRadius: '24px',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column'
                    }}>
                      {/* Image Container */}
                      <div style={{
                        position: 'relative',
                        aspectRatio: '1',
                        overflow: 'hidden',
                        borderRadius: '16px',
                        marginBottom: '16px',
                        background: '#f8f8f8',
                        cursor: 'pointer'
                      }}
                      onMouseEnter={(e) => {
                        const overlay = e.currentTarget.querySelector('[data-overlay]');
                        if (overlay) {
                          overlay.style.opacity = '1';
                          overlay.style.background = 'rgba(0, 0, 0, 0.4)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        const overlay = e.currentTarget.querySelector('[data-overlay]');
                        if (overlay) {
                          overlay.style.opacity = '0';
                          overlay.style.background = 'rgba(0, 0, 0, 0)';
                        }
                      }}>
                        {/* Image */}
                        <img
                          src={plan.url}
                          alt={`Floor plan ${actualIndex + 1}`}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            padding: '32px',
                            transition: 'all 500ms ease-in-out',
                            filter: isUnlocked ? 'blur(0px)' : 'blur(10px)',
                            opacity: isUnlocked ? '1' : '0.6',
                            mixBlendMode: 'multiply'
                          }}
                        />

                        {/* Hover Overlay */}
                        <div
                          data-overlay
                          style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'rgba(0, 0, 0, 0)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          opacity: '0',
                          transition: 'all 300ms ease-in-out',
                          backdropFilter: 'blur(4px)',
                          pointerEvents: isUnlocked ? 'none' : 'auto'
                        }}>
                          <button
                            onClick={() => handleViewFloorPlan(actualIndex)}
                            style={{
                              width: '56px',
                              height: '56px',
                              background: 'white',
                              borderRadius: '50%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              border: 'none',
                              cursor: 'pointer',
                              transition: 'all 300ms',
                              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = 'scale(1.1)';
                              e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = 'scale(1)';
                              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
                            }}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'black' }}>
                              <path d="M15 3h6v6"></path>
                              <path d="m21 3-7 7"></path>
                              <path d="m3 21 7-7"></path>
                              <path d="M9 21H3v-6"></path>
                            </svg>
                          </button>
                        </div>

                      </div>

                      {/* Floor Plan Title */}
                      <h5 style={{
                        textAlign: 'center',
                        fontWeight: 'bold',
                        color: '#1f2937',
                        textTransform: 'uppercase',
                        fontSize: '12px',
                        letterSpacing: '0.08em'
                      }}>
                        {projectViewDetails?.BhK_Details?.[actualIndex]?.bhk_type || `Floor Plan ${actualIndex + 1}`}
                      </h5>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Rounded Buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '32px' }}>
            <button
              onClick={handlePrev}
              style={{
                background: '#d97706',
                border: 'none',
                borderRadius: '50%',
                padding: '14px',
                cursor: 'pointer',
                transition: 'all 300ms',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '48px',
                height: '48px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#b45309';
                e.target.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#d97706';
                e.target.style.transform = 'scale(1)';
              }}
              aria-label="Previous floor plan"
            >
              <svg
                style={{ width: '24px', height: '24px', color: 'white' }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={handleNext}
              style={{
                background: '#d97706',
                border: 'none',
                borderRadius: '50%',
                padding: '14px',
                cursor: 'pointer',
                transition: 'all 300ms',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '48px',
                height: '48px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#b45309';
                e.target.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#d97706';
                e.target.style.transform = 'scale(1)';
              }}
              aria-label="Next floor plan"
            >
              <svg
                style={{ width: '24px', height: '24px', color: 'white' }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* CallbackModal for Floor Plan Inquiry */}
      <CallbackModal
        isOpen={showModal}
        onClose={handleCloseModal}
        projectViewDetails={projectViewDetails}
        projectTitle={projectTitle}
        onSuccess={() => {
          if (selectedIndex !== null) {
            setUnlockedIndices(prev => {
              if (!prev.includes(selectedIndex)) {
                return [...prev, selectedIndex];
              }
              return prev;
            });
          }

          setTimeout(() => {
            setShowModal(false);
            setSelectedIndex(null);
          }, 1500);
        }}
      />
    </section>
  );
};

export default FloorPlanSlider;
