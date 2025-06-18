import React, { useEffect } from 'react';
import './main.css';
import { HiOutlineClipboardCheck } from 'react-icons/hi';
import Aos from 'aos';
import 'aos/dist/aos.css';
import img5 from '../../Assets/img (5).jpg';
import img6 from '../../Assets/img (6).jpg';

const EverestData = [
  {
    id: 7,
    imgSrc: img5,
    destTitle: 'Rajasthan',
    grade: 'CULTURAL RELAX',
    fees: '$1100',
    description: 'A city in central Mexico. Guanajuato is known for its history of silver mining and colonial architecture.',
  },
  {
    id: 8,
    imgSrc: img6,
    destTitle: 'Bhutan',
    grade: 'CULTURAL RELAX',
    fees: '$1240',
    description: 'The vibrant hues of the houses are its benchmark and explain the beauty of this place.',
  },
  {
    id: 9,
    imgSrc: img6,
    destTitle: 'Bhutan',
    grade: 'CULTURAL RELAX',
    fees: '$1240',
    description: 'The vibrant hues of the houses are its benchmark and explain the beauty of this place.',
  },
];

const EverestBaseCamp = () => {
  useEffect(() => {
    Aos.init({ duration: 2000 });
  }, []);

  return (
    <section className="main container section">
      <div className="secTitle">
        <h3 data-aos="fade-right" className="title">Everest Base Camp Trek</h3>
      </div>
      <div className="secContent grid">
        {EverestData.map(({ id, imgSrc, destTitle, grade, fees, description }) => (
          <div key={id} data-aos="fade-up" className="singleDestination">
            <div className="imageDiv">
              <img src={imgSrc} alt={destTitle} />
            </div>
            <div className="cardInfo">
              <h4 className="destTitle">{destTitle}</h4>
              <div className="fees flex">
                <span>{grade}</span>
                <h5>{fees}</h5>
              </div>
              <p>{description}</p>
              <button className="btn flex">
                DETAILS <HiOutlineClipboardCheck className="icon" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EverestBaseCamp;
