import React from 'react'
import image from '../assets/image.jpeg'
import { FaRegCircleUser } from "react-icons/fa6";
import { LuCalendarRange } from "react-icons/lu";
import first from '../assets/g_popular_post01.jpg';
// import second from '../assets/weekly_post04.jpg'
import second from '../assets/video_post02.jpg'
import third from '../assets/video_post01.jpg'
import './Multiplegameoption.css'

const NineContentSection = () => {
    return (
        <>
<div className="tw-mt-28"></div>
<div style={{
    background: 'linear-gradient(to top, #ee9b00, #bb3e03)'
}} className='tw-max-w-full'>

    {/* Header Section */}
    <div className="tw-max-w-full container tw-mx-auto tw-p-4">
        <div className="tw-col-span">
            <div className="tw-flex tw-flex-col sm:tw-flex-row tw-justify-between tw-items-start sm:tw-items-center tw-gap-4">
                <button className='edit-btn tw-outline-none tw-mt-10 tw-bg-[#F4796C] tw-w-full sm:tw-w-auto zoom-small'>Today's Spotlight</button>
                <button className='edit-btntwo tw-outline-none tw-mt-2 sm:tw-mt-10 tw-bg-[#F4796C] tw-w-full sm:tw-w-auto zoom-small responsive-block'>View</button>
            </div>

            <div className="tw-col-span">
                <div className='edit-bottom tw-mt-3'></div>
                <div className='edit-bottom tw-mt-1'></div>
            </div>
        </div>
    </div>

    {/* Main Content Grid */}
    <div className="tw-grid tw-max-w-full sm:tw-grid-cols-1 lg:tw-grid-cols-2 tw-gap-8 tw-mt-10 tw-pb-10 container tw-mx-auto tw-p-4">

        {/* Left Column - Main Feature */}
        <div className="tw-col-span eidt-bdr eidt-bdr-1">
            <div className="tw-flex tw-flex-col tw-flex-wrap tw-mr-0 lg:tw-mr-10"> 
                <div className="eidt-image">
                    <img src={image} alt="" className="tw-w-full zoom-image-1" />
                </div>
                <div className="tw-mt-5">
                    <button className='tw-px-3 tw-py-1 tw-border-gray-100 tw-mt-8 tw-text-[white] tw-font-bold tw-rounded tw-bg-transparent tw-backdrop-filter tw-backdrop-blur-lg zoom-small'>RPG</button>
                </div>
                <div className="tw-mt-2">
                    <h3 className='tw-font-bold tw-text-white'>Warzone 22 Solo gameplay</h3>
                </div>
                <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
                    <span className='tw-flex tw-items-center'>
                        <FaRegCircleUser className='tw-text-white' />
                        <span className='tw-text-white tw-ml-2'>
                            by admin
                        </span>
                    </span>
                    <span className='tw-flex tw-items-center'>
                        <LuCalendarRange className='tw-text-white tw-text-[17px] tw-font-bold' />
                        <span className='tw-text-white tw-ml-2'>
                            10 Sep 2024
                        </span>
                    </span>
                </div>
            </div>
        </div>

        {/* Right Column - Side Items */}
        <div className="tw-col-span tw-flex-wrap respon-mt tw-mt-8 lg:tw-mt-0">
            <div className="tw-flex tw-flex-col tw-ml-0 lg:tw-ml-7 tw-space-y-6">

                {/* First Item */}
                <div className="tw-flex tw-flex-col sm:tw-flex-row tw-gap-4">
                    <div className="custom-img tw-flex-shrink-0">
                        <img src={first} alt="" className="tw-w-full sm:tw-w-32 zoom-image-1" />
                    </div>
                    <div className="tw-ml-0 sm:tw-ml-7">
                        <button className='tw-px-3 tw-py-1 tw-border-gray-100 tw-mt-8 tw-text-[white] tw-font-bold tw-rounded tw-bg-transparent tw-backdrop-filter tw-backdrop-blur-lg zoom-small'>RACING</button>
                        <h4 className='tw-font-bold tw-mt-2 tw-text-white'>
                            The most popular racing game is...
                        </h4>
                        <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
                            <span className='tw-flex tw-items-center'>
                                <FaRegCircleUser className='tw-text-white' />
                                <span className='tw-text-white tw-ml-2'>
                                    by admin
                                </span>
                            </span>
                            <span className='tw-flex tw-items-center'>
                                <LuCalendarRange className='tw-text-white tw-text-[17px] tw-font-bold' />
                                <span className='tw-text-white tw-ml-2'>
                                    10 Sep 2024
                                </span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Second Item */}
                <div className="tw-flex tw-flex-col sm:tw-flex-row tw-gap-4">
                    <div className="custom-img tw-flex-shrink-0">
                        <img src={second} alt="" className="tw-w-full sm:tw-w-32 zoom-image-1" />
                    </div>
                    <div className="tw-ml-0 sm:tw-ml-7">
                        <button className='tw-px-3 tw-py-1 tw-border-gray-100 tw-mt-8 tw-text-[white] tw-font-bold tw-rounded tw-bg-transparent tw-backdrop-filter tw-backdrop-blur-lg zoom-small'>ANIMATION</button>
                        <h4 className='tw-font-bold tw-mt-2 tw-text-white'>
                            Make the best use of simulation
                        </h4>
                        <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
                            <span className='tw-flex tw-items-center'>
                                <FaRegCircleUser className='tw-text-white' />
                                <span className='tw-text-white tw-ml-2'>
                                    by admin
                                </span>
                            </span>
                            <span className='tw-flex tw-items-center'>
                                <LuCalendarRange className='tw-text-white tw-text-[17px] tw-font-bold' />
                                <span className='tw-text-white tw-ml-2'>
                                    10 Sep 2024
                                </span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Third Item */}
                <div className="tw-flex tw-flex-col sm:tw-flex-row tw-gap-4">
                    <div className="custom-img tw-flex-shrink-0">
                        <img src={third} alt="" className="tw-w-full sm:tw-w-32 zoom-image-1" />
                    </div>
                    <div className="tw-ml-0 sm:tw-ml-7">
                        <button className='tw-px-3 tw-py-1 tw-border-gray-100 tw-mt-8 tw-text-[white] tw-font-bold tw-rounded tw-bg-transparent tw-backdrop-filter tw-backdrop-blur-lg zoom-small'>STORY</button>
                        <h4 className='tw-font-bold tw-mt-2 tw-text-white'>
                            Your dream comes true Fighter
                        </h4>
                        <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
                            <span className='tw-flex tw-items-center'>
                                <FaRegCircleUser className='tw-text-white' />
                                <span className='tw-text-white tw-ml-2'>
                                    by admin
                                </span>
                            </span>
                            <span className='tw-flex tw-items-center'>
                                <LuCalendarRange className='tw-text-white tw-text-[17px] tw-font-bold' />
                                <span className='tw-text-white tw-ml-2'>
                                    10 Sep 2024
                                </span>
                            </span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
</div>

            {/* Finally ALHUMDULILLAH ALHUMDULILLAH */}

        </>
    )
}

export default NineContentSection
