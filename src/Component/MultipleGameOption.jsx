import React from 'react'

import advertisement03 from '../assets/advertisement03.jpg'
import './Multiplegameoption.css'

const MultipleGameOption = () => {
    return (

        <>

            <div className="tw-container tw-mx-auto tw-p-4  ">


                <button className='edit-btn tw-bg-[#F4796C] tw-outline-none tw-mt-10 zoom-small'>Exciting Categories</button>
                <div className='edit-bottom tw-mt-5'></div>


<div className='tw-grid tw-grid-cols-2 sm:tw-grid-cols-3 lg:tw-grid-cols-6 tw-gap-8 mt-5'>

    <div className="col-span-1 custom-cards-1 tw-flex tw-justify-center tw-items-center zoom-image">
      <button className='tw-px-5 tw-py-1 tw-mt-14 tw-rounded-tl-3xl tw-rounded-br-3xl tw-bg-[#ff5938] text-white tw-outline-none focus:tw-outline-none tw-border-none tw-font-semibold  '>ACTION</button>
    </div>
    <div className="col-span-1 custom-cards-2 tw-flex tw-justify-center tw-items-center zoom-image">
        <button className='tw-px-5 tw-py-1 tw-mt-14 tw-rounded-tl-3xl tw-rounded-br-3xl tw-bg-[#b29b6e] tw-text-white tw-outline-none focus:tw-outline-none tw-border-none tw-font-semibold  '>RPG</button>
    </div>
    <div className="col-span-1 custom-cards-3 tw-flex tw-justify-center tw-items-center zoom-image">
        <button className='tw-px-5 tw-py-1 tw-mt-14 tw-rounded-tl-3xl tw-rounded-br-3xl   tw-bg-[#D78523] tw-text-white tw-outline-none focus:tw-outline-none tw-border-none tw-font-semibold '>RACING</button>
    </div>
    <div className="col-span-1 custom-cards-4 tw-flex tw-justify-center tw-items-center zoom-image">
        <button className='tw-px-5 tw-py-1 tw-mt-14 tw-rounded-tl-3xl tw-rounded-br-3xl    tw-bg-[#267de8] tw-text-white tw-outline-none focus:tw-outline-none tw-border-none tw-font-semibold'>ANIMATION</button>
        </div>
    <div className="col-span-1 custom-cards-5 tw-flex tw-justify-center tw-items-center zoom-image">
         <button className='tw-px-5 tw-py-1 tw-mt-14 tw-rounded-tl-3xl tw-rounded-br-3xl    tw-bg-[#889481] tw-text-white tw-outline-none focus:tw-outline-none tw-border-none tw-font-semibold'>FIGHTER</button>
    </div>
    <div className="col-span-1 custom-cards-6 tw-flex tw-justify-center tw-items-center zoom-image">
        <button className='tw-px-5 tw-py-1 tw-mt-14 tw-rounded-tl-3xl tw-rounded-br-3xl   tw-bg-[#F29621] tw-text-white tw-outline-none focus:tw-outline-none tw-border-none tw-font-semibold '>STORY</button>
    </div>
</div>


                


<div className="tw-grid tw-grid-cols-1 tw-mt-24  tw-justify-items-center " >
    <div className="col-span-1 advertisiment-img">
        <img src={advertisement03} alt="" />
        </div>

</div>
     

            </div>



            

            

        </>
    )
}

export default MultipleGameOption
