import React, { useState, useEffect, useRef } from 'react';
import { IoLogoWhatsapp } from "react-icons/io";

const FloatingWhatsApp = () => {
  const [show, setShow] = useState(true);
  const lastScrollY = useRef(window.scrollY);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const scrollDifference = window.scrollY - lastScrollY.current;

          // Only toggle visibility if the scroll difference exceeds a threshold
          if (scrollDifference > 1000) {
            setShow(false); // Hide on significant scroll down
          } else if (scrollDifference < -1000) {
            setShow(true); // Show on significant scroll up
          }

          lastScrollY.current = window.scrollY;
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <a
      href="https://wa.me/9779846296805"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 1000,
        display: show ? 'block' : 'none',
        transition: 'opacity 0.3s ease-in-out',
      }}
    >
      <IoLogoWhatsapp size={100} color="#25D366" />
    </a>
  );
};

export default FloatingWhatsApp;
