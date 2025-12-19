import React from 'react'
import { HiOutlineClock, HiOutlineCheckCircle } from 'react-icons/hi'
import EditChapterList from './EditChapterList'

const ChapterList = ({ course, refreshData, edit = true }) => {
    return (
        <div className='mt-3'>
            <h2 className='text-xl font-medium'>Chapters</h2>
            <div className='mt-3'>
                {course?.courseOutput?.Chapters.map((chapter, index) => (
                    <div className='border rounded-lg flex justify-between items-center p-5 mt-2' key={index}>
                        <div className='flex gap-5 items-center'>
                            <div className='bg-primary h-10 w-10 rounded-full text-center p-2 text-white'>
                                {index + 1}
                            </div>
                            <div>
                                <h1 className='font-medium text-lg flex gap-2 items-center'>{chapter?.ChapterName}{edit && <EditChapterList course={course} index={index} refreshData={() => refreshData(true)} />}</h1>
                                <p className='text-sm text-gray-500'>{chapter?.About}</p>
                                <p className='flex gap-2 items-center text-primary'><HiOutlineClock />{chapter?.Duration}</p>
                            </div>
                        </div>
                        <HiOutlineCheckCircle className='text-2xl text-gray-300' />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ChapterList