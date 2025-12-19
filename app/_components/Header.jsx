

import { Iceland } from 'next/font/google';
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";


const iceland = Iceland({ subsets: ['latin'], weight: '400' });

const Header = () => {
    return (
        <header className="w-full fixed top-0 left-0 z-50 bg-transparent">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <Image
                        src="/logo.png"
                        width={50}
                        height={50}
                        alt="SkillForge AI Logo"
                    />
                    <span className={`text-2xl font-bold text-black ${iceland.className}`}>
                        SkillForgeAI
                    </span>
                </Link>

                {/* CTA Button */}
                <Link href={'/dashboard'}>
                    <Button className="px-4 py-2 bg-black text-white rounded">
                        Get Started
                    </Button>
                </Link>
            </div>
        </header>
    );
};

export default Header;
