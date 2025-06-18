import React from 'react';
import './ToursNepal.css';
import { HiOutlineClipboardCheck } from 'react-icons/hi';

import wildlife from '../../Assets/wildlife.jpeg';
import bird from '../../Assets/bird.png';
import tour from '../../Assets/tour.jpeg';

const ToursNepal = () => {
  const tours = [
    {
      title: 'Wildlife Adventure',
      imgSrc: wildlife,
      description:
        'Experience Nepal’s stunning wildlife with thrilling safaris and nature walks in its rich biodiversity hotspots.',
    },
    {
      title: 'Bird Watch',
      imgSrc: bird,
      description:
        'Explore Nepal’s diverse birdlife in serene natural environments. Ideal for nature and bird enthusiasts.',
    },
    {
      title: 'Heritage Site Tours',
      imgSrc: tour,
      description:
        'Dive into Nepal’s cultural richness with tours of ancient temples, monuments, and UNESCO heritage sites.',
    },
  ];

  return (
    <div className="tours-container">
      <h1 className="main-title">Tours in Nepal</h1>
      <div className="tours-grid">
        {tours.map((tour, index) => (
          <div className="tour-card" key={index}>
            <img src={tour.imgSrc} alt={tour.title} className="tour-image" />
            <div className="tour-content">
              <h2 className="tour-title">{tour.title}</h2>
              <p className="tour-description">{tour.description}</p>
              <div className="button-group">
                <button className="details-button">
                  DETAILS <HiOutlineClipboardCheck className="icon" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToursNepal;
