"use client"

import { useState } from "react";
import { UserInputContext } from "../_contextApi/UserInputContext";
import Navbar from "../dashboard/_components/Navbar";

const CreateCourseLayout = ({ children }) => {
    const [userCourseInput, setUserCourseInput] = useState([]);
    return (
        <UserInputContext.Provider value={{ userCourseInput, setUserCourseInput }} >
            <section suppressHydrationWarning>
                <header>
                    < Navbar />
                </header>
                <main suppressHydrationWarning>
                    {children}
                </main>
            </section>
        </UserInputContext.Provider>
    );

}
export default CreateCourseLayout