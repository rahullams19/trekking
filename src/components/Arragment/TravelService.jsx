import React, { useEffect } from "react";
import "./TravelService.css";
import Aos from "aos";
import "aos/dist/aos.css";
import { FaWhatsapp } from "react-icons/fa"; // Import WhatsApp Icon

const services = [
  "Travel arrangement between Domestic sector by air.",
  "Hotel in Kathmandu, Chitwan, Lumbini and Pokhara as your demand.",
  "Trekking Documentation (Everest, Annapurna, Manaslu, Langtang, TIMS) and entrance fees.",
  "Three meals (Breakfast, Lunch, Dinner) in the trekking area.",
  "Accommodations at teahouse/lodge in the trekking area.",
  "An insured English-speaking local Trekking Guide.",
  "An insured Porter shared between two trekkers (max 18kg).",
  "First Aid Kits.",
  "Private vehicle for drop and pick-up (depends on group size).",
  "Travel arrangement between Kathmandu and Pokhara by air or surface.",
  "Kathmandu and Pokhara local activities.",
];

const TravelService = () => {
  useEffect(() => {
    Aos.init({ duration: 1500 });
  }, []);

  // Replace with your WhatsApp number & message
  const whatsappNumber = "+9779846296805"; // Change this to your actual WhatsApp number
  const whatsappMessage = encodeURIComponent(
    "Hello! I'm interested in your trekking and travel services. Can you provide more details?"
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section className="travel-container">
      {/* Section Title */}
      <div className="section-title">
        <h2 data-aos="fade-down">Our Arrangement</h2>
      </div>

      {/* Introduction */}
      <div className="header">
        <h3 data-aos="fade-right">Travel & Trekking Services</h3>
        <p data-aos="fade-up">
          Explore Nepal with our well-planned trekking and travel services, ensuring safety, comfort, and unforgettable experiences.
        </p>
      </div>

      {/* Service List */}
      <div className="service-list">
        {services.map((service, index) => (
          <div key={index} className="service-card" data-aos="fade-up">
            <span className="bullet">✔</span>
            <p>{service}</p>
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div className="contact-section" data-aos="zoom-in">
        <h3>Plan Your Trip Today!</h3>
        <p>Contact us to customize your travel package.</p>
        
        {/* WhatsApp Contact Button */}
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="whatsapp-btn">
          <FaWhatsapp className="whatsapp-icon" /> Chat on WhatsApp
        </a>
      </div>
    </section>
  );
};

export default TravelService;
