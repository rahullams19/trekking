import React, { useEffect } from 'react';
import './main.css';
import { HiOutlineClipboardCheck } from 'react-icons/hi';
import img2 from '../../Assets/img (2).jpg';
import img5 from '../../Assets/img (5).jpg';
import img6 from '../../Assets/img (6).jpg';
import Aos from 'aos';
import 'aos/dist/aos.css';

const Data = [
  {
    id: 1,
    imgSrc: img2,
    destTitle: 'Kerala',
    grade: 'Natural, Culture',
    fees: '$2600',
    description:
      " Kerala, a state on India's tropical Malabar Coast, has nearly 600km of Arabian Sea shoreline. ",
  },
  {
    id: 2,
    imgSrc: img2,
    destTitle: 'Kerala',
    grade: 'Natural, Culture',
    fees: '$2600',
    description:
      " Kerala, a state on India's tropical Malabar Coast, has nearly 600km of Arabian Sea shoreline. ",
  },
  {
    id: 3,
    imgSrc: img2,
    destTitle: 'Kerala',
    grade: 'Natural, Culture',
    fees: '$2600',
    description:
      " Kerala, a state on India's tropical Malabar Coast, has nearly 600km of Arabian Sea shoreline. ",
  },
 
  {
    id: 4,
    imgSrc: img5,
    destTitle: 'Rajasthan',
    grade: 'CULTURAL RELAX',
    fees: '$1100',
    description:
      'A city in central Mexico. Guanajuato is known for its history of silver mining and colonial architecture. The house in the city are very attractively painted with the most bright color available. Always Welcome. ',
  },
  {
    id: 5,
    imgSrc: img6,
    destTitle: 'Bhutan',
    grade: 'CULTURAL RELAX',
    fees: '$1240',
    description:
      'The vibrant hues of the houses are its benchmark and explain the beauty of this place. Also, if you are a foodie and love seafood, you will be exhilarated with the choice you are about to get here. Happy exploring great food. ',
  },

  {
    id: 6,
    imgSrc: img6,
    destTitle: 'Bhutan',
    grade: 'CULTURAL RELAX',
    fees: '$1240',
    description:
      'The vibrant hues of the houses are its benchmark and explain the beauty of this place. Also, if you are a foodie and love seafood, you will be exhilarated with the choice you are about to get here. Happy exploring great food. ',
  },
  
];

export const Main = () => {
  // use react hooks to add a scroll animation
  useEffect(() => {
    Aos.init({ duration: 2000 });
  }, []);

  return (
    <section className='main container section'>
      <div className='secTitle'>
        <h3 data-aos='fade-right' className='title'>
          Popular Destinations
        </h3>
      </div>

      <div className='secContent'>
        {/* Annapurna Trek Title */}
        <div className='rowTitle'>
          <h4>Annapurna Trek</h4>
        </div>
        <div className='grid'>
          {Data.slice(0, 6).map(({ id, imgSrc, destTitle, grade, fees, description }) => (
            <div key={id} data-aos='fade-up' className='singleDestination'>
              <div className='imageDiv'>
                <img src={imgSrc} alt={destTitle} />
              </div>

              <div className='cardInfo'>
                <h4 className='destTitle'>{destTitle}</h4>

                <div className='fees flex'>
                  <div className='grade'>
                    <span>{grade}</span>
                  </div>
                  <div className='price'>
                    <h5>{fees}</h5>
                  </div>
                </div>

                <div className='desc'>
                  <p>{description}</p>
                </div>

                <button className='btn flex'>
                  DETAILS <HiOutlineClipboardCheck className='icon' />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Everest Trek Title */}
        <div className='rowTitle'>
          <h4>Everest Trek</h4>
        </div>
        <div className='grid'>
          {Data.slice(3, 6).map(({ id, imgSrc, destTitle, grade, fees, description }) => (
            <div key={id} data-aos='fade-up' className='singleDestination'>
              <div className='imageDiv'>
                <img src={imgSrc} alt={destTitle} />
              </div>

              <div className='cardInfo'>
                <h4 className='destTitle'>{destTitle}</h4>

                <div className='fees flex'>
                  <div className='grade'>
                    <span>{grade}</span>
                  </div>
                  <div className='price'>
                    <h5>{fees}</h5>
                  </div>
                </div>

                <div className='desc'>
                  <p>{description}</p>
                </div>

                <button className='btn flex'>
                  DETAILS <HiOutlineClipboardCheck className='icon' />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Main;
