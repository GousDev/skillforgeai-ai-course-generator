// "use client";

// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { Button } from "@/components/ui/button";
// import Link from "next/link";

// export default function Hero() {
//     const headlineRef = useRef(null);
//     const subRef = useRef(null);
//     const btnsRef = useRef(null);

//     useEffect(() => {
//         const tl = gsap.timeline();
//         tl.from(headlineRef.current, {
//             y: 60,
//             opacity: 0,
//             duration: 1,
//             ease: "power3.out",
//         })
//             .from(
//                 subRef.current,
//                 { y: 40, opacity: 0, duration: 1, ease: "power3.out" },
//                 "-=0.5"
//             )
//             .from(
//                 btnsRef.current,
//                 { y: 40, opacity: 0, duration: 1, ease: "power3.out" },
//                 "-=0.5"
//             );
//     }, []);

//     return (
//         <section className="relative flex items-center justify-center h-screen overflow-hidden bg-black text-white">
//             {/* Background placeholder for Three.js */}
//             <div className="absolute inset-0 z-0">
//                 <div className="w-full h-full bg-gradient-to-tr from-purple-900 via-black to-blue-900 opacity-40" />
//             </div>

//             {/* Content */}
//             <div className="relative z-10 max-w-4xl text-center px-6">
//                 <h1
//                     ref={headlineRef}
//                     className="text-4xl md:text-6xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400"
//                 >
//                     Learn Smarter, Build Faster, <br /> Prepare Better — Powered by AI
//                 </h1>

//                 <p
//                     ref={subRef}
//                     className="mt-6 text-lg md:text-xl text-gray-300"
//                 >
//                     An AI-driven platform that generates personalized learning paths and
//                     prepares you for interviews with real-world questions.
//                 </p>

//                 <div
//                     ref={btnsRef}
//                     className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
//                 >
//                     <Link href={'/create-course'}>
//                         <Button className="px-8 py-3 text-lg font-semibold bg-purple-600 hover:bg-purple-700">
//                             Generate My AI Course
//                         </Button>
//                     </Link>
//                     <Link href={'/dashboard/interview'}>
//                         <Button
//                             variant="outline"
//                             className="px-8 py-3 text-lg font-semibold border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black"
//                         >
//                             Try Interview Mode
//                         </Button>
//                     </Link>
//                 </div>
//             </div>
//         </section>
//     );
// }


// "use client";

// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { Button } from "@/components/ui/button";
// import Link from "next/link";
// import * as THREE from "three";

// export default function Hero() {
//     const headlineRef = useRef(null);
//     const subRef = useRef(null);
//     const btnsRef = useRef(null);
//     const canvasRef = useRef(null);

//     useEffect(() => {
//         const tl = gsap.timeline();
//         tl.from(headlineRef.current, {
//             y: 60,
//             opacity: 0,
//             duration: 1,
//             ease: "power3.out",
//         })
//             .from(
//                 subRef.current,
//                 { y: 40, opacity: 0, duration: 1, ease: "power3.out" },
//                 "-=0.5"
//             )
//             .from(
//                 btnsRef.current,
//                 { y: 40, opacity: 0, duration: 1, ease: "power3.out" },
//                 "-=0.5"
//             );

//         // Initialize Three.js scene for neural network animation
//         const scene = new THREE.Scene();
//         const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
//         const renderer = new THREE.WebGLRenderer();
//         renderer.setSize(window.innerWidth, window.innerHeight);
//         canvasRef.current.appendChild(renderer.domElement);

//         // Create particles as points in the 3D space
//         const particleCount = 2000;
//         const particles = new THREE.BufferGeometry();
//         const positions = new Float32Array(particleCount * 3);
//         const colors = new Float32Array(particleCount * 3);

//         for (let i = 0; i < particleCount; i++) {
//             positions[i * 3] = Math.random() * 2000 - 1000;
//             positions[i * 3 + 1] = Math.random() * 2000 - 1000;
//             positions[i * 3 + 2] = Math.random() * 2000 - 1000;

//             colors[i * 3] = Math.random();
//             colors[i * 3 + 1] = Math.random();
//             colors[i * 3 + 2] = Math.random();
//         }

//         particles.setAttribute("position", new THREE.BufferAttribute(positions, 3));
//         particles.setAttribute("color", new THREE.BufferAttribute(colors, 3));

//         const material = new THREE.PointsMaterial({
//             size: 0.5,
//             vertexColors: true,
//             blending: THREE.AdditiveBlending,
//             transparent: true,
//         });

//         const particleSystem = new THREE.Points(particles, material);
//         scene.add(particleSystem);

//         // Camera position
//         camera.position.z = 500;

//         // Animate the particles and camera
//         const animate = () => {
//             requestAnimationFrame(animate);

//             // Rotate particles to simulate AI neural network movement
//             particleSystem.rotation.x += 0.002;
//             particleSystem.rotation.y += 0.002;

//             // Move particles dynamically
//             particles.attributes.position.array.forEach((value, index) => {
//                 if (index % 3 === 0) {
//                     particles.attributes.position.array[index] += Math.sin(index * 0.05) * 0.1;
//                 }
//             });

//             particles.attributes.position.needsUpdate = true;

//             renderer.render(scene, camera);
//         };

//         animate();

//         // Handle window resizing
//         const onWindowResize = () => {
//             camera.aspect = window.innerWidth / window.innerHeight;
//             camera.updateProjectionMatrix();
//             renderer.setSize(window.innerWidth, window.innerHeight);
//         };

//         window.addEventListener("resize", onWindowResize);

//         return () => {
//             window.removeEventListener("resize", onWindowResize);
//             renderer.dispose();
//         };
//     }, []);

//     return (
//         <section className="relative flex items-center justify-center h-screen overflow-hidden bg-black text-white">
//             {/* Background placeholder for Three.js */}
//             <div ref={canvasRef} className="absolute inset-0 z-0"></div>

//             {/* Content */}
//             <div className="relative z-10 max-w-4xl text-center px-6">
//                 <h1
//                     ref={headlineRef}
//                     className="text-4xl md:text-6xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400"
//                 >
//                     Learn Smarter, Build Faster, <br /> Prepare Better — Powered by AI
//                 </h1>

//                 <p
//                     ref={subRef}
//                     className="mt-6 text-lg md:text-xl text-gray-300"
//                 >
//                     An AI-driven platform that generates personalized learning paths and
//                     prepares you for interviews with real-world questions.
//                 </p>

//                 <div
//                     ref={btnsRef}
//                     className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
//                 >
//                     <Link href={'/create-course'}>
//                         <Button className="px-8 py-3 text-lg font-semibold bg-purple-600 hover:bg-purple-700">
//                             Generate My AI Course
//                         </Button>
//                     </Link>
//                     <Link href={'/dashboard/interview'}>
//                         <Button
//                             variant="outline"
//                             className="px-8 py-3 text-lg font-semibold border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black"
//                         >
//                             Try Interview Mode
//                         </Button>
//                     </Link>
//                 </div>
//             </div>
//         </section>
//     );
// }


"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import AnimatedGridBackground from "@/components/AnimatedGridBg";

export default function Hero() {
    const headlineRef = useRef(null);
    const subRef = useRef(null);
    const btnsRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();
        tl.from(headlineRef.current, {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
        })
            .from(
                subRef.current,
                { y: 40, opacity: 0, duration: 1, ease: "power3.out" },
                "-=0.5"
            )
            .from(
                btnsRef.current,
                { y: 40, opacity: 0, duration: 1, ease: "power3.out" },
                "-=0.5"
            );
    }, []);

    return (
        <section className="relative flex items-center justify-center h-screen overflow-hidden bg-white text-gray-900">
            {/* Animated background canvas */}
            <AnimatedGridBackground />

            {/* Purple-to-blue overlay for extra depth */}
            {/* <div className="absolute inset-0 z-0 bg-gradient-to-tr from-purple-900 via-black to-blue-900 opacity-30" /> */}

            {/* Main content */}
            <div className="relative z-10 max-w-4xl text-center px-6">
                <h1
                    ref={headlineRef}
                    className="text-4xl md:text-6xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400"
                >
                    Learn Smarter, Build Faster,<br />
                    Prepare Better — Powered by AI
                </h1>
                <p
                    ref={subRef}
                    className="mt-6 text-lg md:text-xl text-gray-900"
                >
                    An AI-driven platform that generates personalized learning paths and
                    prepares you for interviews with real-world questions.
                </p>

                <div
                    ref={btnsRef}
                    className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Link href="/create-course">
                        <Button className="relative group px-8 py-3 text-lg font-semibold text-black bg-gradient-to-r from-purple-600 to-blue-600 hover:from-blue-600 hover:to-purple-600 shadow-[0_0_20px_rgba(128,90,255,0.5)] transition-all duration-300">
                            Generate My AI Course
                        </Button>
                    </Link>

                    <Link href="/dashboard/interview">
                        <Button
                            variant="outline"
                            className="px-8 py-3 text-lg font-semibold border border-blue-400 text-blue-300 hover:bg-blue-400 hover:text-black shadow-[0_0_20px_rgba(0,120,255,0.3)] transition-all duration-300"
                        >
                            Try Interview Mode
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
