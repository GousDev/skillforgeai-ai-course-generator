"use client";

import { UserButton } from "@clerk/nextjs"
import { Iceland } from 'next/font/google';
import Image from "next/image"
import Link from "next/link";

const iceland = Iceland({ subsets: ['latin'], weight: '400' });

const Navbar = () => {
    return (
        <>
            <div className="flex items-center justify-between  shadow-sm">
                <Link href="/" className="flex items-center ">
                    <Image
                        src="/slogo.png"
                        width={60}
                        height={40}
                        alt="SkillForge AI Logo"
                    />
                    <span className={`text-xl font-bold text-black ${iceland.className}`}>
                        SkillForgeAI
                    </span>
                </Link>
                <div suppressHydrationWarning={true} className="mr-5">
                    <UserButton afterSignOutUrl="/" />
                </div>
            </div>

        </>
    );
}

export default Navbar