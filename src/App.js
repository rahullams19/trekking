import './App.css';
import TopInfoBar from './components/TopInfoBar/TopInfoBar';
import Navbar from './components/Navbar/Navbar';
import Slider from './components/Slider/Slider';
import FloatingWhatsApp from './components/FloatingWhatsApp/FloatingWhatsApp';
// import Main from './components/Main/Main';
import AnnapurnaTrek from './components/Annapurna/AnnapurnaTrek';
import PopularDestinations from './components/PopularDestination/PopularDestinations';
import ToursNepal from './components/ToursNepal/ToursNepal';
import TravelService from './components/Arragment/TravelService';
import Contact from './components/contact/contact';
import Footer from './components/Footer/Footer';



function App() {
  return (
   <>
    <TopInfoBar/>
      <Navbar />
      <div style={{ marginTop: "40px" }}></div>
      <Slider></Slider>
    <PopularDestinations></PopularDestinations>
     
  <AnnapurnaTrek></AnnapurnaTrek>
    <ToursNepal></ToursNepal>
    <TravelService></TravelService>
      <Contact/>
      <Footer />
      <FloatingWhatsApp></FloatingWhatsApp>
   
   </>  
  );
}

export default App;
