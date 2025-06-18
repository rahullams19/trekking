import React, {useState} from 'react'
import "./navbar.css"

import {MdTravelExplore} from 'react-icons/md'
import {AiFillCloseCircle} from 'react-icons/ai'
import {TbGridDots} from 'react-icons/tb'
import logo1 from '../../Assets/logo1.png';



export const Navbar = () => {

    const [active, setActive] = useState('navBar') ;

    // function to toggle navBar
    const showNav = ()=> {
        setActive('navBar activeNavbar');
    }

    // function to remove navBar
    const removeNavbar = ()=> {
        setActive('navBar');
    }


  return (
    <section className='navBarSection' >
        <header className='header flex'>
            <div className='logoDiv'>
                <a href='#' className='logo flex'>
                   <h1>  <img src={logo1} alt="Logo" className="logo1Image" />Nepal for Treks Pvt. Ltd</h1> 
                </a>
            </div>

            <div className={active}>
                <ul className='navList flex'>

                    <li className='navItem'>
                        <a href='#' className='navLink'>Home</a>
                    </li>

                    <li className='navItem'>
                        <a href='#' className='navLink'>Trekking in Nepal</a>
                    </li>

                    <li className='navItem'>
                        <a href='#' className='navLink'>Tours in Nepal</a>
                    </li>
                  
                    <li className='navItem'>
                        <a href='#' className='navLink'>Our Arrangement</a>
                    </li>
                    {/* <li className='navItem'>
                        <a href='#' className='navLink'>historical Places</a>
                    </li> */}

                    

                    {/* <li className='navItem'>
                        <a href='#' className='navLink'>International</a>
                    </li> */}

                    <li className='navItem'>
                        <a href='#' className='navLink'>Contact</a>
                    </li>

                    {/* <button className='btn'>
                        <a href="#">BOOK NOW</a>
                    </button> */}

                </ul>

                <div onClick={removeNavbar} className="closeNavbar">
                    <AiFillCloseCircle className='icon'/>
                </div>

            </div>

            <div onClick={showNav} className="toggleNavbar">
                    < TbGridDots className='icon' />
            </div>

        </header>
    </section>
  )
}

export default Navbar;