import * as React from 'react';
import { Link } from 'react-router-dom'
import logo from "../assets/logo.jpg";
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { FaLinkedinIn } from "react-icons/fa6";


//Finally mera First Navigation is completed
export const Navigation = () => {
  return (
    <>
    
      <div className='tw-px-7' style={{
        background: 'linear-gradient(to top, #ee9b00, #bb3e03)'
      }}>

       
        <div className='tw-grid tw-grid-cols-2  tw-py-4' >

          <Link to="/" className='tw-flex ' style={{ textDecoration: 'none' }}>
            <img src={logo} alt="" className='tw-w-12 tw-h-12 tw-rounded-full tw-shadow-md tw-mt-2' />
            <span className='tw-mt-3 tw-ml-3 tw-font-bold tw-text-2xl tw-text-white'>FJ-Projects</span>
          </Link>

          <Link to="/" className='tw-flex tw-flex-row-reverse responsive-1 ' style={{ textDecoration: 'none' }}>
            <span className='tw-mt-1.5 tw-text-1xl tw-ml-4 tw-text-white'><FaLinkedinIn /></span>
            <span className='tw-mt-1.5 tw-ml-4 tw-text-1xl tw-text-white'><GrInstagram /></span>
            <span className='tw-mt-1.5 tw-text-1xl tw-ml-4 tw-text-white'><FaTwitter /></span>
            <span className='tw-mt-1.5 tw-ml-4 tw-text-1xl tw-text-white'><FaFacebookF /></span>
            <input type="search" placeholder='Search' className='tw-outline-2 tw-outline-white tw-h-8 tw-rounded-md tw-mt-3 tw-px-2 tw-text-black ' />
          </Link>

        </div>
       
      </div>
      
    </>
  )
}



