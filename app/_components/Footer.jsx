
// export default function Footer() {
//     return (
//         <footer className="bg-gray-900 text-white py-6 mt-12">
//             <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">

//                 {/* 🔹 Footer Links */}
//                 <div className="flex space-x-6 text-sm">
//                     <a href="/about" className="hover:text-blue-400 transition">About</a>
//                     <a href="/features" className="hover:text-blue-400 transition">Features</a>
//                     <a href="/contact" className="hover:text-blue-400 transition">Contact</a>
//                 </div>

//                 {/* 🔹 Tagline */}
//                 <p className="text-xs text-gray-400 text-center md:text-right">
//                     Built with <span className="text-red-400">❤️</span> + AI + Code
//                 </p>
//             </div>
//         </footer>
//     );
// }


'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="bg-[#0B0F1C] text-white py-4">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

                {/* Left: Logo + Nav Links */}
                <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 mb-4 md:mb-0">

                    {/* 🔹 Logo Only */}
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/logo.png"
                            width={40}
                            height={40}
                            alt="SkillForge AI Logo"
                        />
                    </Link>

                    {/* 🔹 Navigation Links */}
                    <div className="flex space-x-6 text-sm">
                        <Link href="/features" className="hover:text-purple-400 transition">Features</Link>
                        <Link href="/contact" className="hover:text-purple-400 transition">Contact</Link>
                    </div>
                </div>

                {/* Right: Tagline */}
                <div className="text-sm text-gray-400 text-center md:text-right">
                    Built with <span className="text-red-400">❤️</span> + AI + Code
                </div>
            </div>
        </footer>
    );
}
