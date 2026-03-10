"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Timeline() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top center",
                end: "bottom center",
                scrub: 1
            }
        });

        tl.fromTo(".timeline-line", { width: "0%" }, { width: "100%", ease: "none" })
            .to(".timeline-step", {
                scale: 1.1,
                opacity: 1,
                stagger: 0.2,
                ease: "back.out(1.5)"
            }, "<");

    }, { scope: containerRef });

    const steps = ["Spinning", "Dyeing", "Weaving", "Finishing"];

    return (
        <section ref={containerRef} className="py-32 bg-cream text-maroon relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-6 relative">
                <h2 className="text-4xl md:text-5xl font-serif text-center mb-24">The Loom Journey</h2>

                <div className="relative">
                    {/* Background line */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-maroon/10 -translate-y-1/2" />

                    {/* Animated line */}
                    <div className="absolute top-1/2 left-0 h-1 bg-maroon -translate-y-1/2 timeline-line w-0 origin-left" />

                    <div className="flex justify-between relative z-10">
                        {steps.map((step, i) => (
                            <div key={i} className="flex flex-col items-center timeline-step opacity-50">
                                <div className="w-8 h-8 rounded-full bg-cream border-4 border-maroon flex items-center justify-center mb-4 transition-transform hover:scale-125 hover:bg-maroon shadow-lg" />
                                <span className="font-serif font-bold text-lg">{step}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
