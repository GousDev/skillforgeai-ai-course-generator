import React from 'react'
import { RiBarChart2Line, RiPlayCircleLine } from "react-icons/ri";
import { HiOutlineClock, HiOutlineBookOpen } from "react-icons/hi";

const CourseDetail = ({ course }) => {
    return (
        <div className='p-10 border rounded-xl shadow-sm mt-5'>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-5'>
                <div className='flex gap-2 items-center'>
                    <RiBarChart2Line className='text-4xl  text-[#3423ce]' />
                    <div>
                        <h2 className='text-xs text-gray-600'>Skill Level</h2>
                        <h1 className='text-lg font-medium'>{course?.level}</h1>
                    </div>
                </div>
                <div className='flex gap-2 items-center'>
                    <HiOutlineClock className='text-4xl  text-[#3423ce]' />
                    <div>
                        <h2 className='text-xs text-gray-500'>Duration</h2>
                        <h1 className='text-lg font-medium'>{course?.courseOutput?.TotalDuration}</h1>
                    </div>
                </div>
                <div className='flex gap-2 items-center'>
                    <HiOutlineBookOpen className='text-4xl  text-[#3423ce]' />
                    <div>
                        <h2 className='text-xs text-gray-500'>No Of Chapters</h2>
                        <h1 className='text-lg font-medium'>{course?.courseOutput?.Chapters?.length}</h1>
                    </div>
                </div>
                <div className='flex gap-2 items-center'>
                    <RiPlayCircleLine className='text-4xl  text-[#3423ce]' />
                    <div>
                        <h2 className='text-xs text-gray-500'>Video Included</h2>
                        <h1 className='text-lg font-medium'>{course?.includeVideo}</h1>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CourseDetail