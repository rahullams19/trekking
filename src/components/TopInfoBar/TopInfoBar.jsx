import React from "react";
import { FaWhatsapp, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const TopInfoBar = () => {
  const containerStyle = {
    backgroundColor: "white",
    color: "black",
    padding: "10px 50px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    fontSize: "14px",
  };

  const infoSectionStyle = {
    display: "flex",
    alignItems: "center",
    margin: "5px 0",
  };

  const iconStyle = {
    marginRight: "8px",
  };

  const linkStyle = {
    textDecoration: "none",
    color: "black",
  };

  return (
    <div style={containerStyle}>
        <div style={infoSectionStyle}>
        <FaWhatsapp style={iconStyle} />
        <span>
          <a
            href="https://wa.me/9779846296805"
            target="_blank"
            rel="noopener noreferrer"
            style={linkStyle}
          >
            +977 9846296805
          </a>
        </span>
      </div>
      <div style={infoSectionStyle}>
        <FaMapMarkerAlt style={iconStyle} />
        <span>Lakeside, Gaurighat 06, Pokhara</span>
      </div>
      <div style={infoSectionStyle}>
        <FaEnvelope style={iconStyle} />
        <span>
          <a href="mailto:info@nepalfortreks.com" style={linkStyle}>
            info@nepalfortreks.com
          </a>
        </span>
      </div>
      <div style={infoSectionStyle}>
        <FaPhoneAlt style={iconStyle} />
        <span>+977 9846296805</span>
      </div>
    </div>
  );
};

export default TopInfoBar;
