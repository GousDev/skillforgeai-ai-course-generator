"use client";

import { BiCategory } from "react-icons/bi";
import { FaRegLightbulb } from "react-icons/fa6";
import { CgOptions } from "react-icons/cg";
import { Button } from "@/components/ui/button";
import { useContext, useEffect, useState } from "react";
import CategorySelection from "./_components/CategorySelection";
import TopicDescription from "./_components/Topic&Description";
import SelectOption from "./_components/SelectOption";
import { UserInputContext } from "../_contextApi/UserInputContext";
import { GenerateCourseLayout_AI } from "@/configs/AiModel.js";
import LoaderUI from "./_components/LoaderUI";
import { CourseList } from "@/configs/schema.js";
import { db } from "@/configs/db.js";
import { v4 as uuidv4 } from 'uuid';
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

const CreateCourse = () => {

    const [activeIndex, setActiveIndex] = useState(0);
    const { userCourseInput, setUserCourseInput } = useContext(UserInputContext);
    const [loading, setLoading] = useState(false);
    const { user } = useUser();
    const router = useRouter();

    const StepperOptions = [
        {
            id: 1,
            name: "Category",
            icon: <BiCategory />
        },
        {
            id: 2,
            name: "Topic & Desc",
            icon: <FaRegLightbulb />
        },
        {
            id: 3,
            name: "Options",
            icon: <CgOptions />
        },
    ]

    // useEffect(() => {
    //     console.log(userCourseInput);
    // }, [userCourseInput])


    const checkStatus = () => {
        if (userCourseInput?.length == 0) {
            return true;
        }
        if (activeIndex == 0 && (userCourseInput?.length == 0 || userCourseInput?.category == undefined)) {
            return true;
        }
        if (activeIndex == 1 && (userCourseInput?.length == 0 || userCourseInput?.topic == undefined)) {
            return true;
        }
        if (activeIndex == 2 && (userCourseInput?.level == undefined || userCourseInput?.duration == undefined || userCourseInput?.displayVideo == undefined || userCourseInput?.noOfChapters == undefined)) {
            return true;
        }
        return false;
    }


    const GenerateCourseLayout = async () => {
        setLoading(true);
        const BASIC_PROMPT = " Generate A Course Tutorial on Following Detail With field as Course Name, Description, Along with Chapter Name, about, Duration: ";

        const USER_INPUT_PROMPT = `Category: ` + userCourseInput?.category + ` ,Topic: ` + userCourseInput?.topic + `,Level: ` + userCourseInput?.level + `,Duration:` + userCourseInput?.duration + `,NoOfChapters: ` + userCourseInput?.noOfChapters + `,in JSON format`;

        const FINAL_PROMPT = BASIC_PROMPT + USER_INPUT_PROMPT;
        // console.log(FINAL_PROMPT);

        const result = await GenerateCourseLayout_AI.sendMessage(FINAL_PROMPT);

        // console.log(JSON.parse(result.response?.text()));

        setLoading(false);

        SaveCourseLayouttoDb(JSON.parse(result.response?.text()));
    }

    // Saving Coursedetails in Database
    const SaveCourseLayouttoDb = async (courseLayout) => {

        var id = uuidv4();
        setLoading(true);

        const result = await db.insert(CourseList).values({
            courseid: id,
            name: userCourseInput?.topic,
            level: userCourseInput?.level,
            category: userCourseInput?.category,
            courseOutput: courseLayout,
            createdBy: user?.primaryEmailAddress?.emailAddress,
            userName: user?.fullName,
            userProfileImage: user?.imageUrl
        })

        router.replace(`create-course/${id}`);
        setLoading(false);
    }

    return (
        <div className="flex flex-col items-center   mt-10">
            <h1 className="text-3xl text-primary font-semibold">Create Course</h1>

            {/* Stepper */}
            <div className="flex mt-10 ">
                {StepperOptions.map((item, index) => (
                    <div className="flex items-center " key={index}>
                        <div className="flex flex-col items-center w-[50px] md:w-[100px]">
                            <div className={`text-2xl p-3 bg-gray-200 rounded-full ${activeIndex >= index && "bg-primary text-white"}`}>
                                {item.icon}
                            </div>
                            <h2 className="hidden md:block md:text-md" >{item.name}</h2>
                        </div>
                        {index != StepperOptions?.length - 1 && <div className={`h-1  rounded-full w-[80px] md:w-[150px] lg:w-[270px] bg-gray-400 ${activeIndex > index && "bg-primary"}`}></div>}
                    </div>
                ))}
            </div>


            {/*  Components  */}
            <div className=" md:px-20 lg:px-30 w-[80%]">

                {activeIndex == 0 ? <CategorySelection /> :
                    activeIndex == 1 ? <TopicDescription /> :
                        activeIndex == 2 ? <SelectOption /> : null
                }



                {/* Next Prev Buttons */}
                <div className='flex justify-between mt-10'>
                    <Button onClick={() => setActiveIndex(activeIndex - 1)} disabled={activeIndex == 0}
                        variant="outline" className="text-[#3423ce] border-[#3423ce]">Previous</Button>


                    {activeIndex < 2 && <Button onClick={() => setActiveIndex(activeIndex + 1)}
                        disabled={checkStatus()}>Next</Button>}



                    {activeIndex == 2 && <Button disabled={checkStatus()}
                        onClick={() => GenerateCourseLayout()}>Generate Course Layout</Button>}
                </div>
            </div>
            < LoaderUI visible={loading} />
        </div>
    )
}

export default CreateCourse