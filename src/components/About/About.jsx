import React, { useState } from 'react';
import './About.css'; // Make sure to create and import the CSS for styling
import trkingImage from '../../Assets/trking.jpg'; // Correctly import the image

const About = () => {
  // State to manage the text visibility
  const [showFullText, setShowFullText] = useState(false);

  // Function to toggle text visibility
  const toggleText = () => {
    setShowFullText(!showFullText);
  };

  return (
    <div className="about-container">
      <div className="about-content">
        <div className="about-image">
          <img src={trkingImage} alt="Trekking Image" />
        </div>
        <div className="about-text">
          <h2>About Us</h2>
          <p>
          "Nepal for Treks P.LTD. - Embark on Unforgettable Adventures" </p>
          <p>
          At Nepal for Treks, we believe in the power of teamwork when it comes to creating extraordinary adventures. 
          With over 18 years of experience and being a legally authorized business, we offer you the perfect blend of 
          professionalism and personal touch.
          Based in Pokhara, we operate treks and tours throughout Nepal, showcasing the real essence of this magnificent country. Our experienced teams, who have spent years trekking in the Nepal Himalayas, are passionate about letting you explore the authentic Nepal, where every moment resonates with true authenticity.
          We are here to assist you every step of the way, providing you with:
          Your local expert guide to lead you through the wonders of Nepal.
         </p>

          {/* Display the shortened or full text based on state */}
          <p>
            {showFullText ? (
              <>
                 Tailor-made itinerary design to cater to your specific preferences.A balance between making the most of your valuable time and creating memorable experiences.
                 Responsible tourism activities that preserve the rich social and environmental values of Nepal..
                <br />
                <br />
                Our team of experts is committed to ensuring that you have a safe, enjoyable, and
                enriching experience. Come explore Nepal with us!
              </>
            ) : (
              <>
                Join us for a life-changing adventure in the heart of the Himalayas!
              </>
            )}
          </p>

          {/* Read More Button */}
          <button className="read-more-btn" onClick={toggleText}>
            {showFullText ? 'Read Less' : 'Read More'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
