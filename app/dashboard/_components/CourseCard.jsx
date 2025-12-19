import Image from "next/image"
import { IoBookOutline } from "react-icons/io5";
import { HiOutlineDotsVertical } from "react-icons/hi";
import DropdownOption from "./DropdownOption";
import { db } from "@/configs/db";
import { CourseList } from "@/configs/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";


const CourseCard = ({ course, refreshData, displayUser = false }) => {

    const handleDelete = async () => {
        const result = await db.delete(CourseList).where(eq(CourseList?.id, course?.id)).returning({ id: CourseList?.id });

        if (result) {
            refreshData();
        }
    }



    return (
        <div className="shadow-md mt-4 rounded-lg hover:scale-105 transition-all cursor-pointer p-2 border-[#3423ce] hover:border-2">
            <Link href={`/course/${course?.courseid}`}>
                <Image src={course?.courseBanner} width={300} height={300} alt="Banner"
                    className=" w-full h-[200px] rounded-lg cover " />
            </Link>
            <div className="p-2">
                <div className="flex !justify-between">
                    <h1 className="text-lg font-medium ">{course?.courseOutput.CourseName}
                    </h1>
                    {!displayUser &&
                        <DropdownOption handleonDelete={()=>handleDelete()}>
                            <HiOutlineDotsVertical className="text-xl" />
                        </DropdownOption>
                    }
                </div>

                <p className="text-gray-500">{course?.category}</p>
                <div className="flex items-center justify-between my-1">
                    <h2 className="flex gap-2 items-center p-1 bg-blue-50 text-sm text-primary"><IoBookOutline />{course?.courseOutput?.Chapters?.length} Chapters</h2>
                    <h2 className="bg-blue-50 text-sm text-primary p-1">{course?.level} </h2>
                </div>

                {displayUser && <div className="flex gap-2 items-center mt-3">
                    <Image src={course?.userProfileImage} width={35} height={35} alt="User Image" className="rounded-full" />
                    <h2 >{course?.userName}</h2>
                </div>
                }
            </div>
        </div>
    )
}

export default CourseCard