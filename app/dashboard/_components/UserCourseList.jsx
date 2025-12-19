"use client";

import { db } from "@/configs/db"
import { CourseList } from "@/configs/schema.js"
import { useUser } from "@clerk/nextjs"
import { useContext, useEffect, useState } from "react"
import CourseCard from "./CourseCard"
import { eq } from "drizzle-orm";
import { UserCourseCountContext } from "@/app/_contextApi/UserCourseCountContext";


const UserCourseList = () => {

    const { userCourseCount, setUserCourseCount } = useContext(UserCourseCountContext);

    const { user } = useUser();
    const [userCourseList, setUserCourseList] = useState([]);

    useEffect(() => {
        user && getUserCourses();
    }, [user])

    const getUserCourses = async () => {
        const result = await db.select().from(CourseList)
            .where(eq(CourseList?.createdBy, user?.primaryEmailAddress?.emailAddress));

        // setUserCourseList(result);

        if (result) {
            setUserCourseList(result);
            setUserCourseCount(result)
            // console.log(userCourseList);
        }


    }

    return (
        <div className="mt-10">
            <h2 className="font-medium text-xl">My AI Courses</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 ">
                {
                    userCourseList?.length > 0 ? userCourseList?.map((course, index) => {
                        return <CourseCard course={course} key={index} refreshData={() => getUserCourses()} />
                    })

                        : [1, 2, 3, 4, 5].map((item, index) => (
                            <div key={index} className="w-full mt-5 bg-slate-200 animate-pulse rounded-lg h-[270px]"></div>
                        ))
                }
            </div>

        </div>
    )
}

export default UserCourseList