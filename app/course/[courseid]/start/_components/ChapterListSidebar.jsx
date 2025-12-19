import React from 'react'
import { HiOutlineClock } from "react-icons/hi";

const ChapterListSidebar = ({ chapter, index }) => {



    return (
        <div className='grid grid-cols-5 p-3 items-center '>
            <div className='rounded-full w-8 h-8 text-center bg-primary text-white p-1'>{index + 1}</div>
            <div className='col-span-4 '>
                <h1 className='text-md font-medium '>{chapter?.ChapterName}</h1>
                <p className='flex items-center gap-2 text-sm text-primary'><HiOutlineClock />{chapter?.Duration}</p>
            </div>
        </div>
    )
}

export default ChapterListSidebar