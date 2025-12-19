// // components/HowItWorks.jsx
// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import { gsap } from "gsap";

// const screenshots = [
//     "/ss1.png", // replace with your uploaded dashboard screenshot
//     "/ss2.png", // second screenshot
//     "/ss3.png", // third screenshot
// ];

// const HowItWorks = () => {
//     const [current, setCurrent] = useState(0);
//     const imageRef = useRef(null);

//     useEffect(() => {
//         const interval = setInterval(() => {
//             setCurrent((prev) => (prev + 1) % screenshots.length);
//         }, 4000); // change image every 4s

//         return () => clearInterval(interval);
//     }, []);

//     useEffect(() => {
//         if (imageRef.current) {
//             gsap.fromTo(
//                 imageRef.current,
//                 { opacity: 0, y: 30 },
//                 { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
//             );
//         }
//     }, [current]);

//     return (
//         <section className="py-20 bg-purple-50 text-black">
//             <div className="max-w-6xl mx-auto px-6 text-center">
//                 {/* Heading */}
//                 <h2 className="text-3xl md:text-4xl font-bold mb-6">
//                     How It Works
//                 </h2>
//                 <p className="text-gray-400 mb-12">
//                     See how SkillForgeAI generates your personalized courses and
//                     interview prep.
//                 </p>

//                 {/* Screenshot container */}
//                 <div className="relative w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-xl">
//                     <img
//                         key={current} // force re-render on change
//                         ref={imageRef}
//                         src={screenshots[current]}
//                         alt={`Screenshot ${current + 1}`}
//                         className="w-full h-auto object-cover"
//                     />
//                 </div>

//                 {/* Step indicators */}
//                 <div className="flex justify-center gap-2 mt-6">
//                     {screenshots.map((_, i) => (
//                         <span
//                             key={i}
//                             className={`w-3 h-3 rounded-full ${i === current ? "bg-purple-500" : "bg-gray-600"
//                                 }`}
//                         ></span>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };


"use client"

import { OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import Cyl from './Cyl';
import { Bowlby_One_SC } from 'next/font/google';

const bowlbyOneSC = Bowlby_One_SC({
    weight: '400',
    subsets: ['latin'],
});


export const HowItWorks = () => {
    return (
        <section className="py-10 bg-purple-50 text-black overflow-x-hidden">
            <div className="max-w-6xl px-5 ">
                {/* Heading */}
                <h2 className={`text-[4rem] md:text-[6rem] font-bold mb-6 ${bowlbyOneSC.className}`}

                    style={{ WebkitTextStroke: '3px black', color: 'transparent' }}>
                    Course Overview
                </h2>
                <p className="text-gray-400 mb-12 pl-5 ">
                    See how SkillForgeAI generates your personalized courses and
                    interview prep.
                </p>
            </div>
            <div className=" h-screen w-screen">
                <Canvas flat camera={{ fov: 35 }}>
                    <ambientLight intensity={0.8} />
                    <directionalLight position={[5, 10, 7]} intensity={1} />
                    {/* <OrbitControls /> */}
                    <Cyl />

                </Canvas>
            </div>
        </section>
    );
};

export default HowItWorks;
