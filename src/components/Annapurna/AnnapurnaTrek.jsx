import React, { useState, useEffect } from 'react';
import './annapurna.css';
import { HiOutlineClipboardCheck } from 'react-icons/hi';
import Aos from 'aos';
import 'aos/dist/aos.css';

import img5 from '../../Assets/img (5).jpg';
import img6 from '../../Assets/img (6).jpg';
import img7 from '../../Assets/img (7).jpg';
import img8 from '../../Assets/img (8).jpg';

const AnnapurnaData = [
  {
    id: 1,
    imgSrc: img6,
    destTitle: 'Ghorepani Poonhill Treks',
    grade: 'Natural',
   
    description: 'The Ghorepani Trek is one of the most popular short treks in Nepal, offering stunning views of the Annapurna and Dhaulagiri mountain ranges. It’s known for its scenic beauty, rich culture, and easy accessibility.',
    
    // Updated Overview
    overview: `Embark on the enchanting Ghorepani Poonhill Trek, often referred to as the Small Annapurna Circuit trek. This popular and comfortable short trek is perfect for trekkers with limited time but a strong desire to experience the Himalayas in Nepal. The Ghorepani Poonhill trekking trail is renowned for its outstanding mountain scenery and captivating ethnic villages, making it a favorite among visitors. Immerse yourself in the breathtaking views of the mountains and immerse yourself in the rich cultural heritage of the region. Despite its shorter duration, the Ghorepani trek promises a memorable and rewarding experience amidst the beauty of the Himalayas.`,
    
   

    // Updated Route Plan (in location icon with check points)
    routePlan: [
      
      "Pokhara", 
      "Nayapul",
      "Hiele",
      "Ulleri",
      "Ghorepani",
      "Poonhill",
      "Tadapani",
      "Gandruk",
      "Nayapul",
      "Pokhara",
      
      
      
    ],

    // Updated Highlights (in list)
    highlights: [
      "Enchanting sunrise and sunset from Poonhill with Himalaya.",
      "Easy for starter trekkers.",
      "Walk through rhododendron forest.",
      "Natural rice field and farm house with green terraced fields.",
      "Climbs through scenic landscape and traditional Gurung Village",
      "Gurung Museum."
    ],

    price: [
      'Per Guide 40 USD per Day',
      'Per Porter 35 USD per Day',
      'Trekking Documentations 40 USD per client'
    ]
  
  },
  {
    id: 2,
    imgSrc: img5,
    destTitle: 'Manaslu with Tsum Valley',
    grade: 'Natural, Culture',
   
    description: 'The Manaslu Circuit Trek in Nepal is a challenging trek, with hikers ascending from 700m to 5106m. It involves steep ascents and descents, requiring good fitness and a steady pace..',
    
    // Updated Overview
    overview: `Discover the ancient villages of Nar Phu, tucked away in the hidden valley of the Annapurna Conservation Area. This remote region, requiring restricted permits, captivates trekkers with its rugged beauty, traditional culture, and timeless way of life.

    The trek begins on the Annapurna Circuit, following the Marsyangdi River Valley to the village of Koto, where the path diverges into Nar Phu's untouched landscapes. Along the way, encounter Buddhist monasteries, adding spiritual depth to the journey.
    
    Once home to Tibetan Khampa warriors, Nar Phu offers a unique mix of historical charm, natural beauty, and mountain traditions. Embark on this unforgettable trek with Nepal for Treks P.LTD., where ancient villages, scenic views, and spiritual encounters await.`,


    // Updated Route Plan (in location icon with check points)
    routePlan: [
      
      "Besisahar", "Jagat",
      "Dharapani",
      "Koto",
      "Meta",
      "Phu Gaon",
      "Nar Village",
      "Kang La Pass (5300 Meters)",
      "Ngawal",
      "Manang to Pass Throngla Pass or Back to Besisahar",
      
      
      
    ],

    // Updated Highlights (in list)
    highlights: [
      "Trail with adventurous side excursion to the remote.",
      "Diverse landscape and rich in Cultures.",
      "Isolated wedge of the Himalaya along rugged paths.",
      "Untouched landscapes, unique mountain cultures, and Buddhist monasteries.",
      "Always alternate trails on the Annapurna circuit.",
      "Magnificent Himalayan Mountain scenery that includes Annapurna I , Dhaulagiri , Manaslu .",
      "High Pass Kang La (5300 m).",
      "A priceless YARSAGUMBA, a Medicine.",
      "Jaw-dropping vistas and makes for an alluring, off-track adventure in the Himalaya."
    ],

    price: [
      'Per Guide 40 USD per Day',
      'Per Porter 35 USD per Day',
      'Trekking Documentations 70 USD per client'
    ]
  
  },

  {
    id: 3,
    imgSrc: img7,
    destTitle: 'Annapurna Base Camp Trek',
    grade: 'Natural, Culture',

    description: 'The Annapurna Base Camp (ABC) trek is a popular Nepalese trekking route, offering breathtaking mountain views, diverse landscapes, and rich cultural experiences.',
    
    // Updated Overview
    overview: `Journey into the heartland of the Himalayas and experience the renowned Annapurna Base Camp, also known as the Annapurna Sanctuary. Surrounded by the majestic Annapurna Range and sacred Machhapuchre (Fishtail Mountain), this trek offers unforgettable scenery and a lifetime achievement. Explore the broad valley, immerse yourself in the breathtaking mountainscape, and create cherished memories that will stay with you forever. Let Nepal for Treks P.LTD. guide you on this remarkable adventure.`,
    
   
  

    // Updated Route Plan (in location icon with check points)
    routePlan: [
      
      "Pokhara", 
      "Nayapul",
      "Hiele",
      "Ulleri",
      "Ghorepani",
      "Poonhill",
      "Tadapani",
      "Chhomrong",
      "Bamboo",
      "Deurali",
      " Annapurna Base Camp",
      "Bamboo",
      "Jhinu Danda ",
      "Pothana",
      "Phedi",
      "Pokhara"
      
      
      
    ],

    // Updated Highlights (in list)
    highlights: [
      "Trail with adventurous side excursion to the remote.",
      "Diverse landscape and rich in Cultures.",
      "Isolated wedge of the Himalaya along rugged paths.",
      "Untouched landscapes, unique mountain cultures, and Buddhist monasteries.",
      "Always alternate trails on the Annapurna circuit.",
      "Magnificent Himalayan Mountain scenery that includes Annapurna I , Dhaulagiri , Manaslu .",
      "High Pass Kang La (5300 m).",
      "A priceless YARSAGUMBA, a Medicine.",
      "Jaw-dropping vistas and makes for an alluring, off-track adventure in the Himalaya."
    ],

    price: [
      'Per Guide 40 USD per Day',
      'Per Porter 35 USD per Day',
      'Trekking Documentations 70 USD per client'
    ]
  
  },
  

  {
    id: 4,
    imgSrc: img5,
    destTitle: 'Mardi Himal Trek',
    grade: 'Natural, Culture',
   
    description: 'The Manaslu Circuit Trek in Nepal involves a considerable physical effort, with hikers ascending from 700 m to 5106 m in altitude. The route involves a lot of up and down, and hikers should be fit and hike at their own pace.',
    
    // Updated Overview
    overview: `Discover the ancient villages of Nar Phu, tucked away in the hidden valley of the Annapurna Conservation Area. This remote region, requiring restricted permits, captivates trekkers with its rugged beauty, traditional culture, and timeless way of life.

    The trek begins on the Annapurna Circuit, following the Marsyangdi River Valley to the village of Koto, where the path diverges into Nar Phu's untouched landscapes. `,
    

  

    // Updated Route Plan (in location icon with check points)
    routePlan: [
      
      "Besisahar", "Jagat",
      "Dharapani",
      "Koto",
      "Meta",
      "Phu Gaon",
      "Nar Village",
      "Kang La Pass (5300 Meters)",
      "Ngawal",
      "Manang to Pass Throngla Pass or Back to Besisahar",
      
      
      
    ],

    // Updated Highlights (in list)
    highlights: [
      "Trail with adventurous side excursion to the remote.",
      "Diverse landscape and rich in Cultures.",
      "Isolated wedge of the Himalaya along rugged paths.",
      "Untouched landscapes, unique mountain cultures, and Buddhist monasteries.",
      "Always alternate trails on the Annapurna circuit.",
      "Magnificent Himalayan Mountain scenery that includes Annapurna I , Dhaulagiri , Manaslu .",
      "High Pass Kang La (5300 m).",
      "A priceless YARSAGUMBA, a Medicine.",
      "Jaw-dropping vistas and makes for an alluring, off-track adventure in the Himalaya."
    ],

    price: [
      'Per Guide 40 USD per Day',
      'Per Porter 35 USD per Day',
      'Trekking Documentations 70 USD per client'
    ]
  
  },
  {
    id: 5,
    imgSrc: img8,
    destTitle: 'Everest Base camp Treks',
    grade: 'Natural, Culture',

    description: 'Annapurna Base Camp: A Himalayan Heartland Adventure',
    
    // Updated Overview
    overview: `Embark on the ultimate trekking adventure to Everest Base Camp, the iconic destination in Nepal's Khumbu Region. It is a dream come true for many trekkers, offering the closest proximity to the highest mountain on Earth, Mount Everest, towering at 8848 meters (29,028 feet). The journey to base camp takes you through a captivating landscape, where every step unveils marvelous cultural attractions. Immerse yourself in the awe-inspiring surroundings, experience the local culture, and create memories that will last a lifetime. The Everest Base Camp trek is a true testament to the indomitable spirit of adventure.`,
    



    // Updated Route Plan (in location icon with check points)
    routePlan: [
      
      "Kathmandu", 
      "Fly to Lukla",
      "Syangboche",
      "Tengboche",
      "Lobuche",
      "Gorak Shep ",
      "Kala Pattar ",
      "Namche",
      " Lukla",
      " Kathmandu",  
    ],

    // Updated Highlights (in list)
    highlights: [
      "Everest Region is located North east part of Nepal very close to the Tibet Border.",
      "National Park is register under Natural UNESCO world heritage site of Nepal.",
      "Enrich in flora and fauna.",
      "Buddhist monasteries through the famous Sherpa village of Namche Bazaar 3440m, Tengboche Buddhist Monastery, Khunde Khumjung.",
      "A direct view of the legendary Khumbu Icefall.",
      "Best view points on earth, Kala Pattar (5545 Meters).",
      "Jaw dropping Himalayan scenery with majestic peaks.",
      "Rare wildlife in the stake highlands includes the musk deer, Himalayan thar, snow leopard, snow cock and pheasant."
      
    ],

    price: [
      'Per Guide 40 USD per Day',
      'Per Porter 35 USD per Day',
      'Trekking Documentations 70 USD per client',
      'Lukla flight(depends on flight rate'
    ]
  
  },

  {
    id: 6,
    imgSrc: img8,
    destTitle: 'Everest 3 High Passes',
    grade: 'Natural, Culture',

    description: 'Annapurna Base Camp: A Himalayan Heartland Adventure',
    
    // Updated Overview
    overview: `Embark on the ultimate trekking adventure to Everest Base Camp, the iconic destination in Nepal's Khumbu Region. It is a dream come true for many trekkers, offering the closest proximity to the highest mountain on Earth, Mount Everest, towering at 8848 meters (29,028 feet). The journey to base camp takes you through a captivating landscape, where every step unveils marvelous cultural attractions. Immerse yourself in the awe-inspiring surroundings, experience the local culture, and create memories that will last a lifetime. The Everest Base Camp trek is a true testament to the indomitable spirit of adventure.`,
    
    

    // Updated Route Plan (in location icon with check points)
    routePlan: [
      
      "Kathmandu", 
      "Fly to Lukla",
      "Syangboche",
      "Tengboche",
      "Lobuche",
      "Gorak Shep ",
      "Kala Pattar ",
      "Namche",
      " Lukla",
      " Kathmandu",  
    ],

    // Updated Highlights (in list)
    highlights: [
      "Everest Region is located North east part of Nepal very close to the Tibet Border.",
      "National Park is register under Natural UNESCO world heritage site of Nepal.",
      "Enrich in flora and fauna.",
      "Buddhist monasteries through the famous Sherpa village of Namche Bazaar 3440m, Tengboche Buddhist Monastery, Khunde Khumjung.",
      "A direct view of the legendary Khumbu Icefall.",
      "Best view points on earth, Kala Pattar (5545 Meters).",
      "Jaw dropping Himalayan scenery with majestic peaks.",
      "Rare wildlife in the stake highlands includes the musk deer, Himalayan thar, snow leopard, snow cock and pheasant."
      
    ],

    price: [
      'Per Guide 40 USD per Day',
      'Per Porter 35 USD per Day',
      'Trekking Documentations 70 USD per client',
      'Lukla flight(depends on flight rate'
    ]
  
  },



  
];

const AnnapurnaTrek = () => {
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
        <h3 data-aos="fade-right" className="title">Annapurna Trek and Everest Base Camp Trek</h3>
      </div>
      <div className="secContent grid">
        {AnnapurnaData.map(({ id, imgSrc, destTitle, grade, fees, description }) => (
          <div key={id} data-aos="fade-up" className="singleDestination">
            <div className="imageDiv">
              <img src={imgSrc} alt={destTitle} />
            </div>
            <div className="cardInfo">f
              <h4 className="destTitle">{destTitle}</h4>
              <div className="fees flex">
                <span>{grade}</span>
                <h5>{fees}</h5>
              </div>
              <p>{description}</p>
              <button className="btn flex" onClick={() => openModal({ imgSrc, destTitle, description, ...AnnapurnaData.find(d => d.id === id) })}>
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
            <img src={modalData.imgSrc} alt={modalData.destTitle} className="modalImage" />
            <h4 className="modalTitle">{modalData.destTitle}</h4>

            {/* Tabs to navigate between Overview, Arrangement, Route Plan, Highlights, Price */}
            <div className="modalTabs">
              <button onClick={() => setCurrentTab('overview')}>Overview</button>
             
              <button onClick={() => setCurrentTab('routePlan')}>Route Plan</button>
              <button onClick={() => setCurrentTab('highlights')}>Highlights</button>
              
            </div>

            {/* Modal Content Display Based on Tab */}
            <div className="modalContentSection">
              {currentTab === 'overview' && <p>{modalData.overview}</p>}
             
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
                    <li key={index}>
                      {item}
                    </li>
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

export default AnnapurnaTrek;