"use client"

import ChapterList from '@/app/create-course/[courseid]/_components/ChapterList'
import Navbar from '@/app/dashboard/_components/Navbar'
import CourseBasicInfo from '@/app/create-course/[courseid]/_components/CourseBasicInfo'
import CourseDetail from '@/app/create-course/[courseid]/_components/CourseDetail'
import { db } from '@/configs/db'
import { CourseList } from '@/configs/schema'
import { useUser } from '@clerk/nextjs'
import { and, eq } from 'drizzle-orm'
import React, { use, useEffect, useState } from 'react'

const CourseDetailedPage = ({ params }) => {

    const resolvedParams = use(params);
    const { user } = useUser();
    const [course, setCourse] = useState([]);


    useEffect(() => {
        resolvedParams && getCourse()
    }, [resolvedParams])

    const getCourse = async () => {
        const result = await db.select().from(CourseList).where(and(eq(CourseList?.courseid, resolvedParams?.courseid), eq(CourseList?.createdBy, user?.primaryEmailAddress?.emailAddress)));

        console.log(result);
        setCourse(result[0]);
    }

    return (
        <div>
            <Navbar />
            <div className='my-10 px-10 md:px-20 lg:px-40'>
                <CourseBasicInfo course={course} edit={false} />

                <CourseDetail course={course} />
                <ChapterList course={course} edit={false} />
            </div>
        </div>
    )
}

export default CourseDetailedPage