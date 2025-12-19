// // components/Features.jsx
// "use client";

// import React, { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import {
//     BookOpen,
//     Briefcase,
//     TrendingUp,
//     MessageSquare,
// } from "lucide-react";

// const features = [
//     {
//         title: "AI-Generated Courses",
//         desc: "Instantly generate complete, structured courses with chapters and lessons — personalized to your goals.",
//         icon: <BookOpen className="w-8 h-8 text-purple-400  " />,
//         shadow: "shadow-lg hover:shadow-purple-500",
//     },
//     {
//         title: "Interview Preparation",
//         desc: "Practice real-world interview questions with AI feedback and mock interviews.",
//         icon: <Briefcase className="w-8 h-8 text-blue-400 " />,
//         shadow: "shadow-lg hover:shadow-blue-500"
//     },
//     {
//         title: "Future Insights",
//         desc: "Stay ahead with AI-powered insights on trending skills and future technologies.",
//         icon: <TrendingUp className="w-8 h-8 text-green-400" />,
//         shadow: "shadow-lg hover:shadow-green-500"
//     },
//     {
//         title: "AI-Powered Q&A",
//         desc: "Ask career or technical questions and get instant AI-driven answers to accelerate your learning.",
//         icon: <MessageSquare className="w-8 h-8 text-pink-400" />,
//         shadow: "shadow-lg hover:shadow-purple-500"
//     },
// ];

// const Features = () => {
//     const cardsRef = useRef([]);

//     // useEffect(() => {
//     //     gsap.from(cardsRef.current, {
//     //         y: 50,
//     //         opacity: 0,
//     //         stagger: 0.2,
//     //         duration: 1,
//     //         ease: "power3.out",
//     //     });
//     // }, []);

//     return (
//         <section className="py-20 bg-white text-black">
//             <div className="max-w-6xl mx-auto px-6 text-center">
//                 {/* Heading */}
//                 <h2 className="text-3xl md:text-4xl font-bold mb-12 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent leading-normal">
//                     Why Choose Our AI Learning Assistant?
//                 </h2>

//                 {/* Features Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//                     {features.map((feature, i) => (
//                         <div
//                             key={i}
//                             ref={(el) => (cardsRef.current[i] = el)}
//                             className={`p-6 bg-gray-100 rounded-2xl ${feature.shadow} transform hover:-translate-y-2 transition-all duration-300 cursor-pointer`}
//                         >
//                             <div className="flex justify-center mb-4">{feature.icon}</div>
//                             <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
//                             <p className="text-gray-400 text-sm">{feature.desc}</p>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Features;



"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    BookOpen,
    Briefcase,
    TrendingUp,
    MessageSquare,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        title: "AI-Generated Courses",
        desc: "Instantly generate complete, structured courses with chapters and lessons — personalized to your goals.",
        icon: <BookOpen className="w-8 h-8 text-purple-400" />,
    },
    {
        title: "Interview Preparation",
        desc: "Practice real-world interview questions with AI feedback and mock interviews.",
        icon: <Briefcase className="w-8 h-8 text-blue-400" />,
    },
    {
        title: "Future Insights",
        desc: "Stay ahead with AI-powered insights on trending skills and future technologies.",
        icon: <TrendingUp className="w-8 h-8 text-green-400" />,
    },
    {
        title: "AI-Powered Q&A",
        desc: "Ask career or technical questions and get instant AI-driven answers to accelerate your learning.",
        icon: <MessageSquare className="w-8 h-8 text-pink-400" />,
    },
];

export default function Features() {
    const containerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: `+=${features.length * 200}vh`,
                    scrub: 2,
                    pin: true,
                    anticipatePin: 1,
                },
            });

            features.forEach((_, i) => {
                const card = cardsRef.current[i];

                // Animate card from bottom
                timeline.fromTo(
                    card,
                    {
                        opacity: 1,
                        y: 1500,
                    },
                    {
                        opacity: 1,
                        y: 1500,
                        duration: 4,
                        ease: "power2.out",
                    },
                    i
                );

                // Optional: fade out before next one comes
                timeline.to(
                    card,
                    {
                        opacity: 1,
                        y: 0,
                        duration: 4,
                        ease: "power2.in",
                    },
                    i + 1
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative h-[40rem] bg-white text-black overflow-hidden p-20"
        >
            {/* Title at the top, stays visible */}
            <div className="absolute top-12 left-1/2 transform -translate-x-1/2 text-center z-50">
                <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent leading-normal">
                    Why Choose Our AI Learning Assistant?
                </h2>
            </div>

            {/* Cards come one-by-one from bottom */}
            <div className="relative h-full w-full flex items-center justify-center">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        ref={(el) => (cardsRef.current[index] = el)}
                        className="absolute w-[90%] max-w-xl bg-gradient-to-br from-purple-300 via-indigo-300 to-blue-300 p-20 rounded-2xl shadow-lg text-center opacity-0"
                        style={{
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                        }}
                    >
                        <div className="mb-4 flex justify-center">{feature.icon}</div>
                        <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                        <p className="text-gray-600 text-sm">{feature.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

