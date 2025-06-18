import React, { useState, useEffect } from 'react';
import './ToursNepal.css';
import { HiOutlineClipboardCheck } from 'react-icons/hi';
import Aos from 'aos';
import 'aos/dist/aos.css';

import wildlife from '../../Assets/wildlife.jpeg';
import bird from '../../Assets/bird.png';
import tour from '../../Assets/tour.jpeg';

const ToursNepal = () => {
  const tours = [
    {
      id: 1,
      title: 'Wildlife Adventure',
      imgSrc: wildlife,
      description:
        'Experience Nepal’s stunning wildlife with thrilling safaris and nature walks in its rich biodiversity hotspots.',
      overview: 'An amazing wildlife experience...',
      ourArrangement: [
        { icon: '🦁', text: 'Safari tour' },
        { icon: '🌿', text: 'Nature walk' }
      ],
      routePlan: ['Day 1: Arrival', 'Day 2: Safari', 'Day 3: Departure'],
      highlights: ['Wildlife encounters', 'Birdwatching'],
      price: ['$500 per person']
    },
    {
      id: 2,
      title: 'Bird Watch',
      imgSrc: bird,
      description:
        'Explore Nepal’s diverse birdlife in serene natural environments. Ideal for nature and bird enthusiasts.',
      overview: 'A peaceful birdwatching experience...',
      ourArrangement: [
        { icon: '🐦', text: 'Birdwatching tour' },
        { icon: '🌲', text: 'Nature walk' }
      ],
      routePlan: ['Day 1: Arrival', 'Day 2: Birdwatching', 'Day 3: Departure'],
      highlights: ['Bird species', 'Nature walks'],
      price: ['$400 per person']
    },
    {
      id: 3,
      title: 'Heritage Site Tours',
      imgSrc: tour,
      description:
        'Dive into Nepal’s cultural richness with tours of ancient temples, monuments, and UNESCO heritage sites.',

      overview: 'A cultural journey through Nepal...',
      ourArrangement: [
        { icon: '🏯', text: 'Visit to temples' },
        { icon: '🏛️', text: 'Monument tour' }
      ],
      routePlan: ['Day 1: Arrival', 'Day 2: Temple visits', 'Day 3: Departure'],
      highlights: ['Heritage sites', 'Cultural immersion'],
      price: ['$600 per person']
    }
  ];

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [currentTab, setCurrentTab] = useState('overview');

  const openModal = (destination) => {
    setModalData(destination);
    setModalIsOpen(true);
    setCurrentTab('overview'); // Default to Overview tab
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setModalData(null);
    setCurrentTab('overview'); // Reset to Overview tab on close
  };

  useEffect(() => {
    Aos.init({ duration: 2000 });
  }, []);

  return (
    <section className="main container section">
      <div className="secTitle">
        <h3 data-aos="fade-right" className="title">Tours in Nepal</h3>
      </div>
      <div className="secContent grid">
        {tours.map(({ id, imgSrc, title, grade, fees, description }) => (
          <div key={id} data-aos="fade-up" className="singleDestination">
            <div className="imageDiv">
              <img src={imgSrc} alt={title} />
            </div>
            <div className="cardInfo">
              <h4 className="destTitle">{title}</h4>
              <div className="fees flex">
                <span>{grade}</span>
                <h5>{fees}</h5>
              </div>
              <p>{description}</p>
              <button
                className="btn flex"
                onClick={() => openModal(tours.find((tour) => tour.id === id))}
              >
                DETAILS <HiOutlineClipboardCheck className="icon" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Popup */}
      {modalIsOpen && modalData && (
        <div className="modal" onClick={closeModal}>
          <div className="modalContent" onClick={(e) => e.stopPropagation()}>
            <img src={modalData.imgSrc} alt={modalData.title} className="modalImage" />
            <h4 className="modalTitle">{modalData.title}</h4>

            {/* Tabs to navigate between Overview, Arrangement, Route Plan, Highlights, Price */}
            <div className="modalTabs">
              <button onClick={() => setCurrentTab('overview')}>Overview</button>
              <button onClick={() => setCurrentTab('routePlan')}>Route Plan</button>
              <button onClick={() => setCurrentTab('highlights')}>Highlights</button>
            </div>

            {/* Modal Content Display Based on Tab */}
            <div className="modalContentSection">
              {currentTab === 'overview' && <p>{modalData.overview}</p>}
              {currentTab === 'ourArrangement' && (
                <ul>
                  {modalData.ourArrangement.map((item, index) => (
                    <li key={index}>
                      <span>{item.icon}</span> {item.text}
                    </li>
                  ))}
                </ul>
              )}
              {currentTab === 'routePlan' && (
                <div className="routePlanList">
                  <ul>
                    {modalData.routePlan.map((item, index) => (
                      <li key={index} className="routePlanItem">
                        <span className="routeIcon">📍</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {currentTab === 'highlights' && (
                <ul>
                  {modalData.highlights.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              )}

              {currentTab === 'price' && (
                <ul>
                  {modalData.price.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              )}
            </div>

            <button className="modalClose" onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ToursNepal;
