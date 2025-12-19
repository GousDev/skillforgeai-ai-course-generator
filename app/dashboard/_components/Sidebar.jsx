"use client";

import Image from "next/image";
import { IoHomeOutline, IoShieldCheckmarkOutline, IoLogOutOutline } from "react-icons/io5";
import { MdOutlineQuestionAnswer } from "react-icons/md";
import { TbStack3 } from "react-icons/tb";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Progress } from "@/components/ui/progress"
import { useContext, useState } from "react";
import { UserCourseCountContext } from "@/app/_contextApi/UserCourseCountContext";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle
} from "@/components/ui/alert-dialog";
import { useClerk } from "@clerk/nextjs";

const Sidebar = () => {

    const { userCourseCount, setUserCourseCount } = useContext(UserCourseCountContext);
    const { signOut } = useClerk();
    const [openAlert, setOpenAlert] = useState(false);

    const menu = [
        {
            id: 1,
            name: "Home",
            icon: <IoHomeOutline />,
            path: "/dashboard"
        },
        {
            id: 2,
            name: "Explore",
            icon: <TbStack3 />,
            path: "/dashboard/explore"
        }, {
            id: 3,
            name: "Interview Prep",
            icon: <MdOutlineQuestionAnswer />,
            path: "/dashboard/interview"
        }, {
            id: 4,
            name: "Upgrade",
            icon: <IoShieldCheckmarkOutline />,
            path: "/dashboard/upgrade"
        },
        {
            id: 5,
            name: "Logout",
            icon: <IoLogOutOutline />,
            action: () => setOpenAlert(true)
        }
    ]

    const path = usePathname();


    const handleLogoutConfirm = async () => {
        await signOut();
        window.location.href = "/"; // Redirect after logout
    };

    return (
        <div className="fixed h-full md:w-64  shadow-md">
            <div className="flex justify-center bg-gradient-to-tr from-purple-900 via-black to-blue-900">
                <Image src={"/logo.png"} width={150} height={30} alt="logo" className="text-center h-32" />
                <hr className="my-5" />
            </div>
            <ul className="p-5">
                {menu.map((item, index) => (
                    item.action ? (
                        <div
                            key={index}
                            onClick={item.action}
                            className="flex items-center gap-2 p-3 my-2 cursor-pointer text-gray-600 hover:bg-gradient-to-r hover:text-black hover:from-purple-100 hover:to-blue-100 rounded-lg"
                        >
                            <div className="text-2xl">{item.icon}</div>
                            <h2>{item.name}</h2>
                        </div>
                    ) : (
                        <Link href={item.path} key={index}>
                            <div className={`flex items-center gap-2 p-3 my-2 cursor-pointer text-gray-600 hover:text-black  hover:bg-gradient-to-r hover:from-purple-200 hover:to-blue-200 rounded-lg ${path == item.path && "bg-gradient-to-r from-purple-300 to-blue-300 font-semibold "}`}>
                                <div className="text-2xl">{item.icon}</div>
                                <h2>{item.name}</h2>
                            </div>
                        </Link>
                    )
                ))}
            </ul>
            <div className="absolute bottom-10  px-4  ">
                <Progress value={(userCourseCount?.length / 5) * 100} />
                <h2 className="text-sm my-2 ">{userCourseCount?.length} out of 5 course created.</h2>
                <h2 className="text-xs text-gray-500">Upgrade your plan for unlimited course generation</h2>

            </div>

            {/* Logout Confirmation */}
            <AlertDialog open={openAlert} >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure you want to logout?</AlertDialogTitle>
                        <AlertDialogDescription>
                            You will be signed out and redirected to the homepage.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setOpenAlert(false)}>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleLogoutConfirm}>Logout</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

export default Sidebar