"use client"

import { useState } from "react"
import { UserCourseCountContext } from "../_contextApi/UserCourseCountContext"
import Navbar from "./_components/Navbar"
import Sidebar from "./_components/Sidebar"

const DashboardLayout = ({ children }) => {

    const [userCourseCount, setUserCourseCount] = useState([]);
    return (
        <UserCourseCountContext.Provider value={{ userCourseCount, setUserCourseCount }}>
            <div >
                <div className=" md:w-64 hidden md:block ">
                    <Sidebar />
                </div>
                <div className="md:ml-64">
                    <Navbar />
                    <div className="p-10">
                        {children}
                    </div>
                </div>
            </div >
        </UserCourseCountContext.Provider>
    )
}

export default DashboardLayout