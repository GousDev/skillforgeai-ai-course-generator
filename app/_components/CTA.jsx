// components/CTA.jsx
"use client";

import React from "react";
import { Button } from "@/components/ui/button";

const CTA = () => {
    return (
        <section className="py-20 bg-gradient-to-r from-purple-200  to-blue-200 text-center text-white relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-6">
                {/* Heading */}
                <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-purple-500 to-blue-400 text-transparent bg-clip-text leading-normal">
                    Ready to Forge Your Future with AI?
                </h2>

                {/* Subtext */}
                <p className="text-lg md:text-xl text-gray-700 mb-10">
                    Start your personalized AI learning journey today and get real-world
                    interview prep to stay ahead in your career.
                </p>

                {/* CTA Buttons */}
                <div className="flex justify-center gap-4">
                    <Button className="px-8 py-4 text-lg rounded-xl shadow-lg bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-transform hover:scale-105">
                        Get Started Free
                    </Button>
                    <Button
                        variant="outline"
                        className="px-8 py-4 text-lg rounded-xl border border-purple-400 text-purple-300 hover:bg-purple-800/40 hover:text-white transition-transform hover:scale-105"
                    >
                        Learn More
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default CTA;
