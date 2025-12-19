"use client";

import { UserCourseCountContext } from "@/app/_contextApi/UserCourseCountContext";
import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { useContext } from "react";

const AddCourse = () => {
    const { user } = useUser();
    const { userCourseCount, setUserCourseCount } = useContext(UserCourseCountContext);

    return (<>
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-bold">Hello,
                    <span className="font-bold text-primary">
                        {user?.fullName}
                    </span>
                </h1>
                <p className="text-gray-500">Create new course with AI, Share with friends and Earn from it</p>
            </div>
            <Link href={userCourseCount?.length > 5 ? '/dashboard/upgrade' : '/create-course'}>
                <Button>+ Create AI Course</Button>
            </Link>
        </div>
    </>);
}

export default AddCourse