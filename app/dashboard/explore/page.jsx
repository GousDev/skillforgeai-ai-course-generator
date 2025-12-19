"use client";

import { db } from "@/configs/db"
import { CourseList } from "@/configs/schema"
import { useEffect, useState } from "react"
import CourseCard from "../_components/CourseCard";
import { Index } from "drizzle-orm/mysql-core";



const Explore = () => {

    const [courses, setCourses] = useState([]);

    useEffect(() => {
        getAllCourses();
    }, [])

    const getAllCourses = async () => {
        const result = await db.select().from(CourseList).limit(9).offset(0);

        setCourses(result);
    }

    return <><div>
        <h1 className="text-2xl font-bold">Explore More Projects</h1>
        <p className="text-md text-gray-600">Explore more projects buildwith AI by other users</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {
                courses.map((course, index) => (

                    <CourseCard course={course} displayUser={true} key={index} />

                ))
            }
        </div>

    </div></>
}

export default Explore