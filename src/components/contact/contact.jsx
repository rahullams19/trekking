import React from 'react';
import './Contact.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import wa from '../../Assets/wa.jpeg';

export default function Contact() {
  return (
    <div className="contact-page">
      <div className="form-container">
        <h2>Contact Us</h2>
        <p>For quick support, scan the QR code below to chat with us on WhatsApp:</p>

        {/* WhatsApp QR Code */}
        <div className="whatsapp-qr-container">
          <img
            src={wa}  // Corrected the syntax
            alt="WhatsApp QR Code"
            className="whatsapp-qr"
          />
        </div>
      </div>

      <div className="details-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3515.9444751694546!2d83.95718347618686!3d28.208999503186444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39959500431f3c57%3A0x20898f37ad94199a!2sNepal%20For%20Treks%20Pvt.Ltd.!5e0!3m2!1sen!2snp!4v1733669200700!5m2!1sen!2snp"
          width="100%"
          height="400"
          style={{ border: 'none' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

        <div className="contact-details">
          <h3>Contact Information</h3>
          <p>
            <i className="fas fa-map-marker-alt"></i> &nbsp; Lakeside, Gaurighat 06, Pokhara
          </p>
          <p>
            <i className="fas fa-phone-alt"></i> &nbsp; +977 9846296805
          </p>
          <p>
            <i className="fas fa-envelope"></i> &nbsp; info@nepalfortreks.com
          </p>
        </div>
      </div>
    </div>
  );
}
