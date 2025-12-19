"use client";

import { use, useState } from "react";
import { db } from '@/configs/db.js';
import { Chapters, CourseList } from '@/configs/schema.js';
import { useUser } from '@clerk/nextjs';
import React, { useEffect } from 'react';
import { eq, and } from "drizzle-orm";
import CourseBasicInfo from "./_components/CourseBasicInfo";
import CourseDetail from "./_components/CourseDetail";
import ChapterList from "./_components/ChapterList";
import { Button } from "@/components/ui/button";
import { GenerateChapterContent_AI } from "@/configs/AiModel";
import LoaderUI from "../_components/LoaderUI";
import service from "@/configs/service";
import { useRouter } from "next/navigation";




const CourseLayout = ({ params }) => {

    const resolvedParams = use(params);
    const { user } = useUser();
    const [course, setCourse] = useState([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        resolvedParams && getCourse()
    }, [resolvedParams, user])

    const getCourse = async () => {
        const result = await db.select().from(CourseList).
            where(and(eq(CourseList?.courseid, resolvedParams?.courseid), eq(CourseList?.createdBy, user?.primaryEmailAddress?.emailAddress)));

        setCourse(result[0]);
    }

    const GenerateChapterContent = () => {

        setLoading(true);
        const chapters = course?.courseOutput?.Chapters;


        chapters.forEach(async (chapter, index) => {

            const PROMPT = 'Explain the concept in Detail on Topic: ' + course?.name + ', Chapter: ' + chapter?.ChapterName + ', in JSON Format with list of array with field as title, explanation on given chapter in detail, Code Example (Code field in <precode> format) if applicable.';

            try {
                let videoId = '';
                // Generate Youtube video URL
                service.getVideos(course?.name + ':' + chapter?.ChapterName).then(res => {
                    // console.log(res);
                    videoId = res[0]?.id?.videoId;
                    // console.log(videoId);
                })

                // Generate Content with AI
                const result = await GenerateChapterContent_AI.sendMessage(PROMPT);
                const content = JSON.parse(result?.response?.text());

                // Save Content & URL in Db
                await db.insert(Chapters).values({
                    chapterId: index,
                    courseId: course?.courseid,
                    content: content,
                    videoId: videoId
                }).returning({ id: Chapters?.id })



            } catch (error) {
                setLoading(false);
            }
            finally {
                await db.update(CourseList).set({
                    publish: true
                })
                router.replace(`/create-course/${course?.courseid}/created`);
                setLoading(false);
            }
        });
    }

    return (
        <div className="my-10 px-10 md:px-20 lg:px-40">
            <h1 className="text-2xl text-center font-bold">Course Layout</h1>
            {/* Basic info */}
            <CourseBasicInfo course={course} refreshData={() => getCourse()} />

            {/* Course Details */}
            <CourseDetail course={course} />

            {/* List of Lesson */}
            <ChapterList course={course} refreshData={() => getCourse()} />

            <Button className='mt-10' onClick={() => GenerateChapterContent()}>Generate Chapter Content</Button>
            <LoaderUI visible={loading} />
        </div>
    )
}

export default CourseLayout