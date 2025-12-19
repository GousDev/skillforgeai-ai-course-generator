"use client"

import { db } from '@/configs/db'
import { Chapters, CourseList } from '@/configs/schema'
import { and, eq } from 'drizzle-orm'
import React, { use, useEffect, useState } from 'react'
import ChapterListSidebar from './_components/ChapterListSidebar'
import ChapterContent from './_components/ChapterContent'
import Navbar from '@/app/dashboard/_components/Navbar'

const CourseStart = ({ params }) => {

    const resolvedParams = use(params);
    const [course, setCourse] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(true);
    const [chapterContent, setChapterContent] = useState([]);

    useEffect(() => {
        getCourse();
    }, [resolvedParams])

    const getCourse = async () => {
        const result = await db.select().from(CourseList).where(eq(CourseList?.courseid, resolvedParams?.courseid));

        if (result) {
            setCourse(result[0]);
        }
    }

    const getChapterContent = async (chapterId) => {
        const result = await db.select().from(Chapters).where(and(eq(Chapters?.chapterId, chapterId), eq(course?.courseid, Chapters?.courseId)))

        console.log(result)
        if (result) {
            setChapterContent(result[0]);
        }
    }

    return (
        <div >
            <div className='fixed hidden md:block md:w-72 h-screen border-r shadow-sm'>
                <h2 className='bg-primary text-white text-xl font-bold p-6'>{course?.courseOutput?.CourseName}</h2>

                {/* Course Chapter List */}
                <div>
                    {
                        course?.courseOutput?.Chapters?.map((chapter, index) => (
                            <div key={index} className={`border-b p-2 cursor-pointer hover:bg-indigo-100 ${selectedCourse?.ChapterName == chapter?.ChapterName && 'bg-indigo-100'}`}
                                onClick={() => {
                                    setSelectedCourse(chapter)
                                    getChapterContent(index)
                                }
                                }>
                                < ChapterListSidebar chapter={chapter} index={index} />
                            </div>
                        ))
                    }
                </div>
            </div>

            {/* Course Chapter Content */}
            <div className='md:ml-72'>
                <ChapterContent chapter={selectedCourse} content={chapterContent} />
            </div>
        </div>
    )
}

export default CourseStart