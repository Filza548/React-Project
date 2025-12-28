import React from 'react';
import logo from "../assets/logo.jpg";
import { Link } from 'react-router-dom';
import './Footer.css'; // We'll create this CSS file

const Footer = () => {
  return (
    <>
      <footer>
        <div style={{
          background: 'linear-gradient(to top, #ee9b00, #bb3e03)'
        }} className='tw-max-w-full'>

          <div className="tw-grid sm:tw-grid-cols-1 md:tw-grid-cols-2 lg:tw-grid-cols-5 tw-gap-8 tw-p-8  tw-text-white tw-py-20 tw-px-10 ">

            <div className="col ">

              <div className="">
                <Link to="/" className='tw-flex ' style={{ textDecoration: 'none' }}>
                  <img src={logo} alt="" className='tw-w-12 tw-h-12 tw-rounded-full tw-shadow-md ' />
                  <span className=' tw-ml-3 tw-font-bold tw-text-3xl tw-text-white'>FJ-Proj.</span>
                </Link>

                <p className='tw-mt-5 tw-font-medium'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus dolores nisi ipsam, laboriosam veniam est?</p>
              </div>

            </div>

            <div className="col footer-section tw-ml-10 responsive-ml-none"><h3 className='tw-font-bold '>Company</h3>

              <h6 className='tw-mt-7 underline-hover'>About Us</h6>
              <h6 className='underline-hover'>The Test Kitchen</h6>
              <h6 className='underline-hover'>Careers</h6>

              <h6 className='underline-hover'>Press</h6>
              <h6 className='underline-hover'>Events</h6>
              <h6 className='underline-hover'>Blog</h6>





            </div>
            <div className="col footer-section"><h3 className=''>Get Help</h3>
              <h6 className='tw-mt-7 underline-hover'> Contact & Faq</h6>
              <h6 className='underline-hover'>Oders & Returns</h6>
              <h6 className='underline-hover'>Gift Cards</h6>
              <h6 className='underline-hover'>Register</h6>
              <h6 className='underline-hover'>Catalog</h6>
            </div>



            <div className="col footer-section"><h3>Explore</h3>
              <h6 className='tw-mt-7 underline-hover'>The Shop</h6>
              <h6 className='underline-hover'>Recipes</h6>
              <h6 className='underline-hover'>Food</h6>
              <h6 className='underline-hover'>Travel</h6>
              <h6 className='underline-hover'>Hotline</h6>




            </div>
            <div className="col footer-section">
              <h3>Follow Us</h3>
              <h6 className='tw-mt-7 underline-hover'>Facebook</h6>
              <h6 className='underline-hover' >Twitter</h6>
              <h6 className='underline-hover'>Instagram</h6>
              <h6 className='underline-hover'>YouTube</h6>
              <h6 className='underline-hover'>LinkedIn</h6>
              <h6 className='underline-hover'>Pinterest</h6>
            </div>



          </div>

<div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.6)' }}>
 <div className="tw-flex tw-justify-between">

  <div className="tw-p-7 "><h6 className='tw-text-base tw-text-gray-200'>Privacy Policy & Terms .
Site Credits</h6> </div>
  <div className="tw-p-7"><h6 className='tw-text-base tw-text-gray-200'>© 2024 All Rights Reserved </h6></div>
 </div>
</div>



        </div>
      </footer>


    </>
  )
};

export default Footer;