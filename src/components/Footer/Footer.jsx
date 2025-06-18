import React,{useEffect} from 'react'
import "./footer.css"
import video2 from "../../Assets/video2.mp4"
import { FiSend, FiChevronRight } from "react-icons/fi"
import { MdOutlineTravelExplore } from 'react-icons/md'
import { AiOutlineTwitter, AiFillYoutube, AiFillInstagram } from "react-icons/ai"
import { FaTripadvisor } from "react-icons/fa"
import { FaBeer } from "react-icons/fa";

import Aos from "aos"
import 'aos/dist/aos.css'


const Footer = () => {

  // use react hooks to add a scroll animation
  useEffect(()=>{
    Aos.init({duration: 2000})
  }, [])



  return (
    <section className="footer">

      <div className="videoDiv">
        <video src={video2} loop autoPlay muted type='video/mp4' ></video>
      </div>

      <div className="secContent container">
        <div className="contactDiv flex">
          <div data-aos="fade-up" className="text">
            {/* <small>KEEP IN TOUCH</small>
            <h2>Travel with us</h2> */}
          </div>

          {/* <div className="inputDiv flex">
            <input data-aos="fade-up" type="text" placeholder='Enter Email Address' />
            <button data-aos="fade-up" className='btn flex' type='submit'> SEND < FiSend className='icon' /> </button>
          </div> */}
        </div>

        <div className="footerCard flex">

          <div className="footerIntro flex">
            <div className="logoDiv">
              <a href="#" className='logo flex' >
                <MdOutlineTravelExplore className='icon' /> Trek for Nepal
              </a>
            </div>

            <div data-aos="fade-up" className="footerParagraph">
              Hello ! Welcome to Trek for Nepal. <br></br>
            </div>

            <div data-aos="fade-up" className="footerSocials flex">
              <AiOutlineTwitter className='icon' />
              <AiFillYoutube className='icon' />
              <AiFillInstagram className='icon' />
              <FaTripadvisor className='icon' /> 
              
              
              
            </div>

          </div>

          <div className="footerLinks grid">

            {/* Group One */}
            <div data-aos="fade-up" data-aos-duration="3000" className="linkGroup">
              <span className="groupTitle">
                OUR AGENCY
              </span>

              <li className="footerList flex">
                < FiChevronRight className='icon' />
                Services
              </li>

              <li className="footerList flex">
                < FiChevronRight className='icon' />
                Insurance
              </li>

              <li className="footerList flex">
                < FiChevronRight className='icon' />
                Agency
              </li>

              <li className="footerList flex">
                < FiChevronRight className='icon' />
                Tourism
              </li>

              <li className="footerList flex">
                < FiChevronRight className='icon' />
                Payment
              </li>

            </div>

            {/* Group Two */}
            <div data-aos="fade-up" data-aos-duration="4000" className="linkGroup">
              <span className="groupTitle">
                PARTNERS
              </span>

              <li className="footerList flex">
                < FiChevronRight className='icon' />
                Bookings
              </li>

              <li className="footerList flex">
                < FiChevronRight className='icon' />
                Rent Cars
              </li>

              <li className="footerList flex">
                < FiChevronRight className='icon' />
                Hostel World
              </li>

              <li className="footerList flex">
                < FiChevronRight className='icon' />
                Trivago
              </li>

              <li className="footerList flex">
                < FiChevronRight className='icon' />
                Trip Advisor
              </li>

            </div>

            {/* Group Three */}
            


          </div>

          <div className="footerDiv flex">
            <small>Trek for Nepal</small>
            <small>Copyright © 2024. All rights reserved</small>
            <small>Designed and Developed by Rahul Lamichhane</small>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Footer;