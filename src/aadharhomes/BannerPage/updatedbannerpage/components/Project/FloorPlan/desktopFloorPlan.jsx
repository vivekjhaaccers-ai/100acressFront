import React, { useState, useRef, useEffect } from 'react';
import './desktopFloorPlan.css';

const DesktopFloorPlan = ({ floorPlans = [], bhkDetails = [], onShowCallback = () => {}, projectName = '' }) => {
  const [isImageUnlocked, setIsImageUnlocked] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const scrollContainerRef = useRef(null);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCurrentIndex((prev) => (prev === 0 ? floorPlans.length - 1 : prev - 1));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setCurrentIndex((prev) => (prev === floorPlans.length - 1 ? 0 : prev + 1));
    }
  };

  const scrollToSelectedCard = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const selectedCard = container.children[currentIndex + 1];
      if (selectedCard) {
        const containerHeight = container.clientHeight;
        const cardHeight = selectedCard.offsetHeight;
        const cardTop = selectedCard.offsetTop;
        const scrollTo = cardTop - (containerHeight / 2) + (cardHeight / 2);
        container.scrollTo({ top: scrollTo, behavior: 'smooth' });
      }
    }
  };

  React.useEffect(() => {
    scrollToSelectedCard();
  }, [currentIndex]);

  const handleFormSuccess = () => {
    const unlockKey = `floorplan_unlocked_${bhkDetails[0]?.bhk_type || 'default'}`;
    localStorage.setItem(unlockKey, 'true');
    setIsImageUnlocked(true);
  };

  const handleGetDetails = () => {
    onShowCallback(handleFormSuccess);
  };

  const goToPrevious = () => {
    setIsTransitioning(true);
    setTimeout(() => setIsTransitioning(false), 400);
    setCurrentIndex((prev) => (prev === 0 ? floorPlans.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setIsTransitioning(true);
    setTimeout(() => setIsTransitioning(false), 400);
    setCurrentIndex((prev) => (prev === floorPlans.length - 1 ? 0 : prev + 1));
  };

  if (!floorPlans || floorPlans.length === 0 || !floorPlans.some(plan => plan && plan.url)) {
    return null;
  }

  return (
    <section className="desktop-floorplan-section" style={{ paddingTop: '120px', zIndex: 1, position: 'relative' }}>
      {/* Background decorative lines */}
      <div className="desktop-floorplan-bg-decoration">
        <svg width="800" height="600" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M800 0C700 150 600 200 400 200S100 250 0 400V600h800V0z" fill="url(#grad)"/>
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: '#373737', stopOpacity: 0.5}} />
              <stop offset="100%" style={{stopColor: '#000000', stopOpacity: 0}} />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="desktop-floorplan-container">
        <div className="desktop-floorplan-header">
          <h3 className="desktop-floorplan-title">
            Floor Plan{projectName ? ` of ${projectName}` : ''}
          </h3>
          <div className="desktop-floorplan-accent-line"></div>
          <p className="desktop-floorplan-subtitle">
            Choose your ideal home configuration & explore detailed layouts
          </p>
        </div>

        <div className="desktop-floorplan-content-wrapper">
          <div className="desktop-floorplan-grid">
            {/* Left Side: Immersive Floor Plan Preview (70% width) */}
            <div className="desktop-floorplan-preview">
              <div className="desktop-floorplan-preview-container">
                {/* Floor Plan Image */}
                <div className="desktop-floorplan-image-container">
                  <img 
                    src={floorPlans[currentIndex]?.url} 
                    alt={`Floor plan ${currentIndex + 1} for ${bhkDetails[currentIndex]?.bhk_type || 'Project'}`}
                    loading="lazy"
                    decoding="async"
                    className={`desktop-floorplan-image ${
                      isImageUnlocked ? '' : 'blurred'
                    }`}
                    crossOrigin="anonymous"
                    performance="high"
                  />
                  
                  {/* Premium Glassmorphism Overlay with Vignette */}
                  {!isImageUnlocked && (
                    <div className="desktop-floorplan-overlay">
                      <div className="desktop-floorplan-overlay-vignette-1"></div>
                      <div className="desktop-floorplan-overlay-vignette-2"></div>
                      <div className="desktop-floorplan-overlay-vignette-3"></div>
                      
                      <div className="desktop-floorplan-overlay-content">
                        <div>
                          <h4 className="desktop-floorplan-overlay-title">
                            Unlock Detailed Floor Plans
                          </h4>
                          <p className="desktop-floorplan-overlay-description">
                            Get exclusive access to detailed layouts, dimensions & specifications
                          </p>
                        </div>
                        
                        <button
                          onClick={handleGetDetails}
                          className="desktop-floorplan-unlock-button"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          Get Instant Access
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Navigation Controls */}
                <div className="desktop-floorplan-navigation">
                  <button
                    onClick={goToPrevious}
                    className="desktop-floorplan-nav-button"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <span className="desktop-floorplan-nav-counter">
                    {currentIndex + 1} / {floorPlans.length}
                  </span>
                  <button
                    onClick={goToNext}
                    className="desktop-floorplan-nav-button"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side: BHK Configuration Cards (30% width) */}
            <div className="desktop-floorplan-configurations">
              <div>
                <h4 className="desktop-floorplan-configurations-title">Available Configurations</h4>
                
                <div 
                  ref={scrollContainerRef}
                  className="desktop-floorplan-cards-container"
                  onKeyDown={handleKeyDown}
                  tabIndex={0}
                >
                  {bhkDetails.map((bhk, index) => (
                    <div
                      key={index}
                      onClick={() => { setCurrentIndex(index); setIsTransitioning(true); setTimeout(() => setIsTransitioning(false), 400); }}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className={`desktop-floorplan-bhk-card ${
                        index === currentIndex ? 'selected' : ''
                      }`}
                    >
                      <div className="desktop-floorplan-bhk-card-content">
                        <div className="desktop-floorplan-bhk-type">
                          {bhk.bhk_type}
                        </div>
                        <div className="desktop-floorplan-bhk-area">
                          {bhk.bhk_Area && (
                            <span>
                              {bhk.bhk_Area}
                            </span>
                          )}
                        </div>
                        <div className={`desktop-floorplan-bhk-status ${
                          index === currentIndex ? 'selected' : ''
                        }`}>
                          {index === currentIndex ? 'SELECTED' : 'SELECT'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesktopFloorPlan;



// second code 
// "use client";

// import React, { useEffect, useState } from "react";
// import Slider from "react-slick";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const FloorPlanSlider = () => {
//   const [images, setImages] = useState([]);

//   useEffect(() => {
//     fetch(
//       "https://api.100acress.com/project/projectsearch?builderName=Smartworld&limit=0"
//     )
//       .then((res) => res.json())
//       .then((data) => {
//         const projects = data?.data || [];

//         // ✅ Extract ONLY floorplan images
//         const floorImages = projects.flatMap((project) =>
//           (project.project_floorplan_Image || []).map(
//             (img) => img.cdn_url
//           )
//         );

//         setImages(floorImages);
//       })
//       .catch((err) => console.error(err));
//   }, []);

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: true,
//     arrows: true,
//     responsive: [
//       { breakpoint: 1024, settings: { slidesToShow: 2 } },
//       { breakpoint: 600, settings: { slidesToShow: 1 } },
//     ],
//   };

//   return (
//     <div style={{ padding: "40px" }}>
//       <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
//         Floor Plan Images
//       </h2>

//       <Slider {...settings}>
//         {images.map((img, index) => (
//           <div key={index} style={{ padding: "10px" }}>
//             <img
//               src={img}
//               alt="floorplan"
//               style={{
//                 width: "100%",
//                 height: "320px",
//                 objectFit: "cover",
//                 borderRadius: "12px",
//               }}
//             />
//           </div>
//         ))}
//       </Slider>
//     </div>
//   );
// };

// export default FloorPlanSlider;
// secode code ending 


// third code starting 

// "use client";

// import React, { useEffect, useState } from "react";
// import Slider from "react-slick";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const FloorPlanSlider = () => {
//   const [images, setImages] = useState([]);
//   const [activeImage, setActiveImage] = useState(null);

//   useEffect(() => {
//     fetch(
//       "https://api.100acress.com/project/projectsearch?builderName=Smartworld&limit=0"
//     )
//       .then((res) => res.json())
//       .then((data) => {
//         const projects = data?.data || [];

//         const floorImages = projects.flatMap((project) =>
//           (project.project_floorplan_Image || []).map(
//             (img) => img.cdn_url
//           )
//         );

//         setImages(floorImages);
//       })
//       .catch((err) => console.error(err));
//   }, []);

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: true,
//     arrows: true,
//     responsive: [
//       { breakpoint: 1024, settings: { slidesToShow: 2 } },
//       { breakpoint: 600, settings: { slidesToShow: 1 } },
//     ],
//   };

//   return (
//     <div style={{ padding: "40px" }}>
//       <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
//         Architecture & Plans
//       </h2>

//       {/* ✅ Slider */}
//       <Slider {...settings}>
//         {images.map((img, index) => (
//           <div key={index} style={{ padding: "10px" }}>
            
//             {/* CARD */}
//             <div
//               style={{
//                 position: "relative",
//                 borderRadius: "12px",
//                 overflow: "hidden",
//                 cursor: "pointer",
//               }}
//               onClick={() => setActiveImage(img)}
//             >
//               {/* BLUR IMAGE */}
//               <img
//                 src={img}
//                 alt="floorplan"
//                 style={{
//                   width: "100%",
//                   height: "320px",
//                   objectFit: "cover",
//                   filter: "blur(6px)",
//                   transition: "0.3s",
//                 }}
//               />

//               {/* OVERLAY */}
//               <div
//                 style={{
//                   position: "absolute",
//                   top: 0,
//                   left: 0,
//                   width: "100%",
//                   height: "100%",
//                   background: "rgba(0,0,0,0.4)",
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   color: "#fff",
//                   fontSize: "18px",
//                   fontWeight: "600",
//                   letterSpacing: "1px",
//                 }}
//               >
//                 VIEW PLAN
//               </div>
//             </div>
//           </div>
//         ))}
//       </Slider>

//       {/* ✅ MODAL POPUP */}
//       {activeImage && (
//         <div
//           onClick={() => setActiveImage(null)}
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100%",
//             height: "100%",
//             background: "rgba(0,0,0,0.8)",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             zIndex: 999,
//           }}
//         >
//           <img
//             src={activeImage}
//             alt="Full View"
//             style={{
//               maxWidth: "90%",
//               maxHeight: "90%",
//               borderRadius: "10px",
//             }}
//           />
//         </div>
//       )}
//     </div>
//   );
// };

// export default FloorPlanSlider;
// third code ending 
// fouth code starting 
// "use client";

// import React, { useEffect, useState } from "react";
// import Slider from "react-slick";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const FloorPlanSlider = () => {
//   const [images, setImages] = useState([]);
//   const [activeImage, setActiveImage] = useState(null);

//   useEffect(() => {
//     fetch(
//       "https://api.100acress.com/project/projectsearch?builderName=Smartworld&limit=0"
//     )
//       .then((res) => res.json())
//       .then((data) => {
//         const projects = data?.data || [];

//         const floorImages = projects.flatMap((project) =>
//           (project.project_floorplan_Image || []).map(
//             (img) => img.cdn_url
//           )
//         );

//         setImages(floorImages);
//       })
//       .catch((err) => console.error(err));
//   }, []);

//   // ✅ UPDATED SLIDER SETTINGS
//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 800,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     arrows: false,
//     pauseOnHover: true,
//     cssEase: "ease-in-out",
//     responsive: [
//       { breakpoint: 1200, settings: { slidesToShow: 3 } },
//       { breakpoint: 768, settings: { slidesToShow: 2 } },
//       { breakpoint: 500, settings: { slidesToShow: 1 } },
//     ],
//   };

//   return (
//     <div style={{ padding: "40px",  }}>
//       <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
//         Floor Plan of SmartWorld Elie Saab Residences
//       </h2>
//      {/* <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-400 rounded-full mx-auto mt-4 animate-pulse"></div> */}

//       <Slider {...settings}>
//         {images.map((img, index) => (
//           <div key={index} style={{ padding: "10px" }}>
            
//             {/* ✅ VERTICAL CARD */}
//             <div
//               onClick={() => setActiveImage(img)}
//               style={{
//                 position: "relative",
//                 borderRadius: "16px",
//                 overflow: "hidden",
//                 cursor: "pointer",
//                 height: "420px", // 🔥 vertical height
//                 background: "#000",
//               }}
//             >
//               {/* IMAGE */}
//               <img
//                 src={img}
//                 alt="floorplan"
//                 style={{
//                   width: "100%",
//                   height: "100%",
//                   objectFit: "cover",
//                   filter: "blur(6px)",
//                   transition: "0.4s",
//                 }}
//               />

//               {/* OVERLAY */}
//               <div
//                 style={{
//                   position: "absolute",
//                   inset: 0,
//                   background: "rgba(0,0,0,0.45)",
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   flexDirection: "column",
//                   color: "#fff",
//                 }}
//               >
//                 <p style={{ fontSize: "18px", fontWeight: "600" }}>
//                   View Floor Plan
//                 </p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </Slider>

//       {/* ✅ MODAL */}
//       {activeImage && (
//         <div
//           onClick={() => setActiveImage(null)}
//           style={{
//             position: "fixed",
//             inset: 0,
//             background: "rgba(0,0,0,0.85)",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             zIndex: 999,
//           }}
//         >
//           <img
//             src={activeImage}
//             alt="Full View"
//             style={{
//               maxWidth: "90%",
//               maxHeight: "90%",
//               borderRadius: "12px",
//             }}
//           />
//         </div>
//       )}
//     </div>
//   );
// };

// export default FloorPlanSlider;



// new code 
// "use client";

// import React, { useEffect, useState } from "react";
// import Slider from "react-slick";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const FloorPlanSlider = ({ floorPlans = [], bhkDetails = [], onShowCallback = () => {}, projectName = ''})=>{
//   const [images, setImages] = useState([]);
//   const [isUnlocked, setIsUnlocked] = useState(false);
//   const [showForm, setShowForm] = useState(false);

//   // ✅ Load unlock state from localStorage
//   useEffect(() => {
//     const unlocked = localStorage.getItem("floorplan_unlocked");
//     if (unlocked === "true") {
//       setIsUnlocked(true);
//     }
//   }, []);

//   useEffect(() => {
//     fetch(
//       "https://api.100acress.com/project/projectsearch?builderName=Smartworld&limit=0"
//     )
//       .then((res) => res.json())
//       .then((data) => {
//         const projects = data?.data || [];

//         const floorImages = projects.flatMap((project) =>
//           (project.project_floorplan_Image || []).map(
//             (img) => img.cdn_url
//           )
//         );

//         setImages(floorImages);
//       })
//       .catch((err) => console.error(err));
//   }, []);

//   // ✅ Slider Settings
//   const settings = {
//     infinite: true,
//     speed: 800,
//     slidesToShow: 4,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     arrows: false,
//     responsive: [
//       { breakpoint: 1200, settings: { slidesToShow: 3 } },
//       { breakpoint: 768, settings: { slidesToShow: 2 } },
//       { breakpoint: 500, settings: { slidesToShow: 1 } },
//     ],
//   };

//   // ✅ Handle Form Submit
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // 👉 here you can call API
//     localStorage.setItem("floorplan_unlocked", "true");

//     setIsUnlocked(true);
//     setShowForm(false);
//   };

//   return (
//     <div className="p-10 bg-gray-50">
//       <h2 className="text-center text-2xl font-semibold mb-2">
//         Floor Plan of SmartWorld Elie Saab Residences
//       </h2>

//       <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-400 rounded-full mx-auto mt-4 animate-pulse"></div>

//       {/* ✅ SLIDER */}
//       <Slider {...settings}>
//         {images.map((img, index) => (
//           <div key={index} className="p-3">
//             <div
//               onClick={() => {
//                 if (!isUnlocked) setShowForm(true);
//               }}
//               className="relative rounded-2xl overflow-hidden cursor-pointer h-[420px]"
//             >
//               {/* IMAGE */}
//               <img
//                 src={img}
//                 alt="floorplan"
//                 className={`w-full h-full object-cover transition duration-300 ${
//                   isUnlocked ? "" : "blur-md"
//                 }`}
//               />

//               {/* OVERLAY LOCK */}
//               {!isUnlocked && (
//                 <button  onClick={handleGetDetails}>

                
//                 <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-lg font-semibold">
//                   View Floor Plan
//                 </div>
//                 </button>
//               )}
//             </div>
//           </div>
//         ))}
//       </Slider>

//       {/* ✅ FORM MODAL */}
//        {showForm && (
//         <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999]">
//           <div className="bg-white p-6 rounded-xl w-[90%] max-w-md relative">
            
//             {/* CLOSE BUTTON */}
//             <button
//               onClick={() => setShowForm(false)}
//               className="absolute top-2 right-3 text-xl"
//             >
//               ✕
//             </button>

//             <h3 className="text-xl font-semibold mb-4 text-center">
//               Get Floor Plan Details
//             </h3>

//             <form onSubmit={handleSubmit} className="space-y-4">
              
//               <input
//                 type="text"
//                 placeholder="Your Name"
//                 required
//                 className="w-full border p-2 rounded"
//               />

//               <input
//                 type="tel"
//                 placeholder="Mobile Number"
//                 required
//                 className="w-full border p-2 rounded"
//               />

//               <button
//                 type="submit"
//                 className="w-full bg-amber-500 text-white py-2 rounded hover:bg-amber-600 transition"
//               >
//                 Submit & View
//               </button>
//             </form>
//           </div>
//         </div>
//       )} 
//     </div>
//   );
// };

// export default FloorPlanSlider;
