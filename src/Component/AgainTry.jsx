import React from 'react'
import first from '../assets/g_banner_post01.jpg';
import { FaRegCircleUser } from "react-icons/fa6";
import { CiCalendar } from "react-icons/ci";
import { LuCalendarRange } from "react-icons/lu";
import second from '../assets/g_banner_post02.jpg';
import fifth from '../assets/4563668-bestpcgames2025.jpg'
import forth from '../assets/mario-1558012_1000.jpg'
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { FaLinkedinIn } from "react-icons/fa6";
import './Multiplegameoption.css'
const AgainTry = () => {
    return (
        <>
            {/* Container */}
            <div className="container tw-mx-auto tw-p-4">

                {/* Grid System */}
                <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-1 md:tw-grid-cols-2 lg:tw-grid-cols-3 tw-gap-8">

                    <div className="tw-col-span-2">
                        <button className='edit-btn tw-outline-none tw-mt-10 tw-bg-[#F4796C] zoom-small'>Today's Spotlight</button>
                        <div className='edit-bottom tw-mt-5'></div>
                        <div className='edit-bottom tw-mt-1'></div>
                        <div className="tw-flex tw-mt-8">

                            <div className="div-custom-img responsive-img ">
                                <img src={first} alt="" className=' tw-rounded-3xl' />

                                <button className='tw-w-20 tw-h-10 tw-bg-[#F4796C] tw-border-0 tw-mt-5 tw-rounded zoom-small'>Action</button>
                                <h4 className='tw-text-[#252c34] tw-mt-5 tw-font-bold'> Collective measurement in Action Gaming  </h4>
                                <span className='tw-mt-5'>
                                    <FaRegCircleUser className='tw-text-[#717172]' />
                                    <span className='tw-text-[#717172] tw-ml-2'>
                                        by
                                        admin
                                    </span>
                                </span>

                                <span className='tw-ml-5'>
                                    <LuCalendarRange className='tw-text-[#717172] tw-text-[17px] tw-font-bold' />
                                    <span className='tw-text-[#717172] tw-ml-2'>
                                        10 Sep 2024
                                    </span>
                                </span>

                            </div>

                            <div className="tw-flex tw-pl-5">

                                <div className="text ">
                                    <button className=' tw-px-3 tw-py-1  tw-border-gray-100 tw-mt-3 tw-text-[#5c5c5c] tw-font-bold tw-rounded zoom-small'>RPG</button>
                                    <h6 className='tw-font-bold tw-mt-2'>
                                        Warzone 22 Solo gameplay
                                    </h6>
                                    <span className=''>
                                        <LuCalendarRange className='tw-text-[#717172] tw-text-[17px] tw-font-bold' />
                                        <span className='tw-text-[#717172]'>
                                            10 Sep 2024
                                        </span>
                                    </span>

                                    {/* //second/ */}

                                    <button className='tw-px-3 tw-py-1  tw-border-gray-100 tw-mt-5 tw-text-[#5c5c5c] tw-font-bold tw-rounded zoom-small'>Fighter</button>
                                    <h6 className='tw-font-bold tw-mt-2'>
                                        Warzone 22 Solo gameplay
                                    </h6>
                                    <span className=''>
                                        <LuCalendarRange className='tw-text-[#717172] tw-text-[17px] tw-font-bold' />
                                        <span className='tw-text-[#717172]'>
                                            10 Sep 2024
                                        </span>
                                    </span>


                                    {/* third */}

                                    <button className='tw-px-3 tw-py-1  tw-border-gray-100 tw-mt-8 tw-text-[#5c5c5c] tw-font-bold tw-rounded zoom-small'>Mario</button>
                                    <h6 className='tw-font-bold tw-mt-2'>
                                        Warzone 22 Solo gameplay
                                    </h6>
                                    <span className=''>
                                        <LuCalendarRange className='tw-text-[#717172] tw-text-[17px] tw-font-bold' />
                                        <span className='tw-text-[#717172]'>
                                            10 Sep 2024
                                        </span>
                                    </span>

                                </div>


                                <div className="img-custom ">
                                    <img src={second} alt="" className='zoom-image' />
                                    <img src={fifth} alt="" className='tw-mt-5 zoom-image'  />
                                    <img src={forth} alt="" className='tw-mt-5 zoom-image' />
                                </div>


                            </div>

                        </div>





                    </div>


                    {/* tomorrow contineu this work */}
                    <div className="tw-col-span-1 resposive-6">
                        <button className='edit-btn tw-bg-[#F4796C] tw-outline-none tw-mt-10 mergen-left-class zoom-small'>Follow Us</button>
                        <div className='edit-bottom tw-mt-5 mergen-left-class'></div>
                        <div className='edit-bottom tw-mt-1 mergen-left-class'></div>

                        <div className="tw-flex tw-flex-col ">
                            <div className="tw-flex tw-gap-5 tw-mt-3 tw-justify-center zoom-image ">
                                <span className="edit-container tw-p-3    tw-rounded-3xl"><FaFacebookF className='tw-ml-2' /> <span className='tw-font-bold'>Facebook</span></span>
                                <span className="edit-container tw-p-3 tw-rounded-3xl"><FaTwitter className='tw-ml-5' /> <span className='tw-font-bold'>Twitter</span></span>
                            </div>
                            <div className="tw-flex tw-gap-5 tw-mt-3 tw-justify-center zoom-image">
                                <span className="edit-container tw-p-3  tw-rounded-3xl"><GrInstagram className='tw-ml-3' /> <span className='tw-font-bold'>Instagram</span></span>
                                <span className="edit-container tw-p-3 tw-rounded-3xl"><FaLinkedinIn className='tw-ml-4' /> <span className='tw-font-bold  '>Linkedin</span> </span>
                            </div>


                            <div class="page-wrapper tw-mt-5 tw-flex tw-justify-center tw-items-center responsive-9 zoom-image">
                                <div class="newsletter-box tw-mt-5">
                                    <h2>Daily Newsletter</h2>
                                    <p>Get all the top stories from Blogs to keep track.</p>
                                    <input type="email" placeholder="filzajameel458@gmail.com" />
                                    <button>Subscribe</button>
                                </div>

                            </div>




                        </div>



                    </div>
                </div>
            </div>
        </>
    )
}
// finally Alhumdulillah done Alhumdulillah 
export default AgainTry;
