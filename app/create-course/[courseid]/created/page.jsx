"use client";

import React from 'react'
import { use, useState, useEffect } from "react";
import CourseBasicInfo from '../_components/CourseBasicInfo';
import { useUser } from '@clerk/nextjs';
import { db } from '@/configs/db';
import { and, eq } from 'drizzle-orm';
import { CourseList } from '@/configs/schema';
import { FaRegCopy } from "react-icons/fa";
import { Button } from '@/components/ui/button';
import { RiDashboardLine } from "react-icons/ri";
import { useRouter } from 'next/navigation';

const CourseCreated = ({ params }) => {

    const router = useRouter();
    const resolvedParams = use(params);
    const { user } = useUser();
    const [course, setCourse] = useState([]);

    useEffect(() => {
        resolvedParams && getCourse()
    }, [resolvedParams, user])

    const getCourse = async () => {
        const result = await db.select().from(CourseList).
            where(and(eq(CourseList?.courseid, resolvedParams?.courseid), eq(CourseList?.createdBy, user?.primaryEmailAddress?.emailAddress)));

        setCourse(result[0]);
    }


    return (
        <div className='px-10 md:px-20 lg:px-40 my-10'>


            <h1 className='text-center text-primary text-2xl font-bold'>
                Congrats ! Course Created
            </h1>

            <CourseBasicInfo course={course} refreshData={() => console.log('Course Created')} edit={false} />


            <h2 className='text-xl font-medium mt-5 '>Course URL:</h2>
            <h1 className='p-3 text-gray-600 border rounded-xl  shadow-sm flex items-center gap-2 justify-center' onClick={async () => await navigator.clipboard.writeText(`${process.env.NEXT_PUBLIC_HOSTNAME}course/${course?.courseid}`)}>

                <FaRegCopy />{process.env.NEXT_PUBLIC_HOSTNAME}course/{course?.courseid}</h1>

            <Button className='flex gap-2 items-center text-center mx-auto my-10'
                onClick={() => router.replace('/dashboard')}> <RiDashboardLine />
                Go to Dashboard</Button >


        </div >
    )
}

export default CourseCreated