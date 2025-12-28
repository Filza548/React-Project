import React from 'react'

import { FaRegCircleUser } from "react-icons/fa6";
import { LuCalendarRange } from "react-icons/lu";

const TenContentSection = () => {
  return (
    <>
      <button className='edit-btn tw-bg-[#F4796C] tw-outline-none tw-mt-10 tw-ml-5'>Weekly Best News</button>
      <div className='edit-bottom tw-mt-5 tw-mx-5'></div>
      <div className='edit-bottom tw-mt-2 tw-mx-5'></div>

      

<div className="tw-flex tw-flex-wrap tw-gap-6 tw-p-4">
  {/* Left Section - Main Content */}
  <div className="one  tw-w-full lg:tw-w-[60%] xl:tw-w-[65%] tw-p-4 tw-rounded-lg">
    {/* First Grid Item */}
    <div className="tw-grid sm:tw-grid-cols-1 lg:tw-grid-cols-2 tw-gap-6 tw-mt-5">
      <div className="col photo-one-image zoom-image-1 tw-rounded-lg tw-min-h-[250px] tw-bg-cover tw-bg-center"></div>
      <div className="col tw-p-4">
        <div className=""><button className='tw-px-8 tw-py-2 tw-mt-14 tw-rounded-tl-3xl tw-rounded-br-3xl tw-bg-[#C1447E] text-white tw-outline-none focus:tw-outline-none tw-border-none tw-font-semibold zoom-small'>Racing</button></div>
        <div className="tw-mt-2"><h4 className='tw-font-bold tw-text-gray-700'>The most popular racing game is...</h4></div>
        <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
          <span className='tw-flex tw-items-center'>
            <FaRegCircleUser className=' tw-text-gray-600' />
            <span className=' tw-text-gray-600 tw-ml-2'>by admin</span>
          </span>
          <span className='tw-flex tw-items-center'>
            <LuCalendarRange className=' tw-text-gray-600 tw-text-[17px]' />
            <span className=' tw-text-gray-600 tw-ml-2'>10 Sep 2024</span>
          </span>
        </div>
        <div className="tw-mt-4">
          <p className=' tw-text-gray-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi corrupti voluptas quaerat eveniet voluptate facilis!</p>
        </div>
      </div>
    </div>

    {/* Second Grid Item */}
    <div className="tw-grid sm:tw-grid-cols-1 lg:tw-grid-cols-2 tw-gap-6 tw-mt-8">
      <div className="col photo-two-image zoom-image-1 tw-rounded-lg tw-min-h-[250px] tw-bg-cover tw-bg-center"></div>
      <div className="col tw-p-4">
        <div className=""><button className='tw-px-8 tw-py-2 tw-mt-14 tw-rounded-tl-3xl tw-rounded-br-3xl tw-bg-[#ff5938] text-white tw-outline-none focus:tw-outline-none tw-border-none tw-font-semibold zoom-small'>Animation</button></div>
        <div className="tw-mt-2"><h4 className='tw-font-bold tw-text-gray-700'>The most popular racing game is...</h4></div>
        <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
          <span className='tw-flex tw-items-center'>
            <FaRegCircleUser className='tw-text-gray-600' />
            <span className='tw-text-gray-600 tw-ml-2'>by admin</span>
          </span>
          <span className='tw-flex tw-items-center'>
            <LuCalendarRange className='tw-text-gray-600 tw-text-[17px]' />
            <span className='tw-text-gray-600 tw-ml-2'>10 Sep 2024</span>
          </span>
        </div>
        <div className="tw-mt-4">
          <p className='tw-text-gray-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi corrupti voluptas quaerat eveniet voluptate facilis!</p>
        </div>
      </div>
    </div>

    {/* Third Grid Item */}
    <div className="tw-grid sm:tw-grid-cols-1 lg:tw-grid-cols-2 tw-gap-6 tw-mt-8">
      <div className="col photo-three-image zoom-image-1 tw-rounded-lg tw-min-h-[250px] tw-bg-cover tw-bg-center"></div>
      <div className="col tw-p-4">
        <div className=""><button className='tw-px-8 tw-py-2 tw-mt-14 tw-rounded-tl-3xl tw-rounded-br-3xl tw-bg-[#0727E4] text-white tw-outline-none focus:tw-outline-none tw-border-none tw-font-semibold zoom-small'>Fighter</button></div>
        <div className="tw-mt-2"><h4 className='tw-font-bold tw-text-gray-700'>The most popular racing game is...</h4></div>
        <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
          <span className='tw-flex tw-items-center'>
            <FaRegCircleUser className='tw-text-gray-600' />
            <span className='tw-text-gray-600 tw-ml-2'>by admin</span>
          </span>
          <span className='tw-flex tw-items-center'>
            <LuCalendarRange className='tw-text-gray-600 tw-text-[17px]' />
            <span className='tw-text-gray-600 tw-ml-2'>10 Sep 2024</span>
          </span>
        </div>
        <div className="tw-mt-4">
          <p className='tw-text-gray-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi corrupti voluptas quaerat eveniet voluptate facilis!</p>
        </div>
      </div>
    </div>

    {/* Fourth Grid Item */}
    <div className="tw-grid sm:tw-grid-cols-1 lg:tw-grid-cols-2 tw-gap-6 tw-mt-8">
      <div className="col photo-four-image zoom-image-1 tw-rounded-lg tw-min-h-[250px] tw-bg-cover tw-bg-center"></div>
      <div className="col tw-p-4">
        <div className=""><button className='tw-px-8 tw-py-2 tw-mt-14 tw-rounded-tl-3xl tw-rounded-br-3xl tw-bg-[#2A5F68] text-white tw-outline-none focus:tw-outline-none tw-border-none tw-font-semibold zoom-small'>Story</button></div>
        <div className="tw-mt-2"><h4 className='tw-font-bold tw-text-gray-700'>The most popular racing game is...</h4></div>
        <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
          <span className='tw-flex tw-items-center'>
            <FaRegCircleUser className='tw-text-gray-600' />
            <span className='tw-text-gray-600 tw-ml-2'>by admin</span>
          </span>
          <span className='tw-flex tw-items-center'>
            <LuCalendarRange className='tw-text-gray-600 tw-text-[17px]' />
            <span className='tw-text-gray-600 tw-ml-2'>10 Sep 2024</span>
          </span>
        </div>
        <div className="tw-mt-4">
          <p className='tw-text-gray-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi corrupti voluptas quaerat eveniet voluptate facilis!</p>
        </div>
      </div>
    </div>
  </div>

  {/* Right Section - Sidebar */}
  <div className="two tw-w-full lg:tw-w-[35%] xl:tw-w-[30%] tw-p-4 tw-rounded-lg tw-mt-6 lg:tw-mt-0">
    <div className="tw-w-full">
      {/* Main Image */}
      <div className="image-five-bg tw-rounded-lg tw-min-h-[300px] tw-bg-cover tw-bg-center"></div>
      
      {/* Hot News Section */}
      <div className="tw-mt-6">
        <button className='tw-bg-[#F4796C] tw-text-white tw-px-4 tw-py-2 tw-border-none tw-rounded-lg '>Hot News</button>
      <div className='edit-bottom tw-mt-5 '></div>
      <div className='edit-bottom tw-mt-2 '></div>
      </div>

      {/* News Items */}
      <div className="tw-mt-6 tw-space-y-6 ">
        {/* News Item 1 */}
        <div className="tw-bg-zinc-200 tw-p-4 tw-rounded-lg zoom-small">
          <button className='tw-px-4 tw-py-1 tw-bg-yellow-500 tw-text-white tw-rounded tw-text-sm tw-border-none'>RPG</button>
          <div className="tw-mt-2">
            <h4 className='tw-font-bold tw-text-gray-800'>The most popular racing game is...</h4>
          </div>
          <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
            <span className='tw-flex tw-items-center'>
              <FaRegCircleUser className='tw-text-gray-700' />
              <span className='tw-text-gray-700 tw-ml-1 tw-text-sm'>by admin</span>
            </span>
            <span className='tw-flex tw-items-center'>
              <LuCalendarRange className='tw-text-gray-700' />
              <span className='tw-text-gray-700 tw-ml-1 tw-text-sm'>10 Sep 2024</span>
            </span>
          </div>
        </div>

        {/* News Item 2 */}
        <div className="tw-bg-zinc-200 tw-p-4 tw-rounded-lg zoom-image-1">
          <button className='tw-px-4 tw-py-1 tw-bg-yellow-500 tw-text-white tw-rounded tw-text-sm tw-border-none'>Fighter</button>
          <div className="tw-mt-2">
            <h4 className='tw-font-bold tw-text-gray-800'>The most popular racing game is...</h4>
          </div>
          <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
            <span className='tw-flex tw-items-center'>
              <FaRegCircleUser className='tw-text-gray-700' />
              <span className='tw-text-gray-700 tw-ml-1 tw-text-sm'>by admin</span>
            </span>
            <span className='tw-flex tw-items-center'>
              <LuCalendarRange className='tw-text-gray-700' />
              <span className='tw-text-gray-700 tw-ml-1 tw-text-sm'>10 Sep 2024</span>
            </span>
          </div>
        </div>

        {/* News Item 3 */}
        <div className="tw-bg-zinc-200 tw-p-4 tw-rounded-lg zoom-image-1">
          <button className='tw-px-4 tw-py-1 tw-bg-yellow-500 tw-text-white tw-rounded tw-text-sm tw-border-none'>Racing</button>
          <div className="tw-mt-2">
            <h4 className='tw-font-bold tw-text-gray-800'>The most popular racing game is...</h4>
          </div>
          <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
            <span className='tw-flex tw-items-center'>
              <FaRegCircleUser className='tw-text-gray-700' />
              <span className='tw-text-gray-700 tw-ml-1 tw-text-sm'>by admin</span>
            </span>
            <span className='tw-flex tw-items-center'>
              <LuCalendarRange className='tw-text-gray-700' />
              <span className='tw-text-gray-700 tw-ml-1 tw-text-sm'>10 Sep 2024</span>
            </span>
          </div>
        </div>


        {/* News Item 4*/}

<div className="tw-bg-zinc-200 tw-p-4 tw-rounded-lg zoom-image-1">
          <button className='tw-px-4 tw-py-1 tw-bg-yellow-500 tw-text-white tw-rounded tw-text-sm tw-border-none'>Story</button>
          <div className="tw-mt-2">
            <h4 className='tw-font-bold tw-text-gray-800'>The most popular racing game is...</h4>
          </div>
          <div className="tw-mt-2 tw-flex tw-flex-wrap tw-gap-2">
            <span className='tw-flex tw-items-center'>
              <FaRegCircleUser className='tw-text-gray-700' />
              <span className='tw-text-gray-700 tw-ml-1 tw-text-sm'>by admin</span>
            </span>
            <span className='tw-flex tw-items-center'>
              <LuCalendarRange className='tw-text-gray-700' />
              <span className='tw-text-gray-700 tw-ml-1 tw-text-sm'>10 Sep 2024</span>
            </span>
          </div>
        </div>


      </div>
    </div>
  </div>
</div>

    </>
  )
}

export default TenContentSection
