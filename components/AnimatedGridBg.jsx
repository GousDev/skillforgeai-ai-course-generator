"use client";

import { useEffect, useRef } from "react";

export default function AnimatedGridBackground() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        let width = window.innerWidth;
        let height = window.innerHeight;

        canvas.width = width;
        canvas.height = height;

        const lines = [];

        for (let i = 0; i < 50; i++) {
            lines.push({
                x: Math.random() * width,
                y: Math.random() * height,
                length: Math.random() * 100 + 20,
                direction: Math.random() > 0.5 ? "h" : "v",
                speed: Math.random() * 1.2 + 0.8,
            });
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);

            // ctx.shadowBlur = 4; // softer glow for light background
            ctx.lineWidth = 1;

            lines.forEach((line) => {
                ctx.beginPath();

                // Soft neon tones for light background
                const strokeColor = Math.random() > 0.5 ? "rgba(109,40,217,0.3)" : "rgba(59,130,246,0.9)"; // light purple/blue
                ctx.strokeStyle = strokeColor;
                ctx.shadowColor = strokeColor;

                if (line.direction === "h") {
                    ctx.moveTo(line.x, line.y);
                    ctx.lineTo(line.x + line.length, line.y);
                    line.x += line.speed;
                    if (line.x > width) line.x = -line.length;
                } else {
                    ctx.moveTo(line.x, line.y);
                    ctx.lineTo(line.x, line.y + line.length);
                    line.y += line.speed;
                    if (line.y > height) line.y = -line.length;
                }

                ctx.stroke();
            });

            requestAnimationFrame(draw);
        }

        draw();

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 z-0 pointer-events-none opacity-40"
        />
    );
}
