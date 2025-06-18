import React, { useState, useEffect } from 'react';
import './Slider.css';

// Import images from the src/assets directory
import slider1 from '../../Assets/slider1.jpg';
import slider2 from '../../Assets/slider2 .jpg';
import slider3 from '../../Assets/slider3.jpg';
import slider4 from '../../Assets/slider4.jpg';


const images = [slider1, slider2, slider3, slider4];

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeRunning = 3000;  // 3 seconds for each slide
  const timeAutoNext = 3000;

  // Reset animation and handle auto-slide
  useEffect(() => {
    const resetAnimation = () => {
      const runningTime = document.querySelector('.timeRunning');
      runningTime.style.animation = 'none';
      // Trigger reflow by assigning offsetHeight to a variable
      const reflow = runningTime.offsetHeight;

      runningTime.style.animation = 'runningTime 3s linear 1 forwards';
    };

    const autoSlide = setTimeout(() => {
      showSlider('next');
    }, timeAutoNext);

    resetAnimation();
    return () => clearTimeout(autoSlide);
  }, [currentIndex]);

  const showSlider = (type) => {
    if (type === 'next') {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    } else {
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? images.length - 1 : prevIndex - 1
      );
    }
  };

  return (
    <div className="carousel">
      <div className="list">
        {images.map((image, index) => (
          <div
            key={index}
            className={`item ${index === currentIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${image})` }}>
            <div className="caption"></div> {/* Optional caption */}
          </div>
        ))}
      </div>

      {/* Next & Previous Buttons */}
      <div className="arrows">
        <button className="prev" onClick={() => showSlider('prev')}>
          {'<'}
        </button>
        <button className="next" onClick={() => showSlider('next')}>
          {'>'}
        </button>
      </div>

      {/* Time Running */}
      <div className="timeRunning"></div>
    </div>
  );
};

export default Slider;
