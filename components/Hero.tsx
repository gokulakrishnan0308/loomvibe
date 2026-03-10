"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";

gsap.registerPlugin(useGSAP);

export function Hero() {
    const containerRef = useRef(null);

    useGSAP(() => {
        // Subtly animate preloader
        gsap.fromTo(".loader-path",
            { strokeDasharray: 600, strokeDashoffset: 600 },
            {
                strokeDashoffset: 0, duration: 2, ease: "power2.inOut", onComplete: () => {
                    gsap.to(".loader-container", { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" });
                }
            }
        );

        gsap.from(".char", {
            scale: 0.5,
            opacity: 0,
            rotation: -15,
            y: 50,
            stagger: 0.08,
            ease: "back.out(1.7)",
            delay: 2.2
        });

        gsap.from(".tagline", {
            yPercent: 100,
            opacity: 0,
            duration: 1,
            delay: 3,
            ease: "power2.out"
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center bg-cream text-maroon overflow-hidden">
            <div className="loader-container absolute inset-0 z-50 flex items-center justify-center bg-cream">
                <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                        <path className="loader-path mix-blend-multiply" fill="none" stroke="#800000" strokeWidth="3" d="M20,50 Q50,0 80,50 T20,50" />
                        <path className="loader-path mix-blend-multiply" fill="none" stroke="#FFC107" strokeWidth="3" d="M20,50 Q50,100 80,50 T20,50" style={{ animationDelay: "0.2s" }} />
                    </svg>
                </div>
            </div>
            <div className="z-10 text-center relative pointer-events-none">
                <h1 className="text-6xl md:text-9xl font-serif font-bold flex justify-center perspective-[1000px]">
                    {"LoomVibe".split("").map((char, i) => (
                        <span key={i} className="char inline-block origin-bottom">{char}</span>
                    ))}
                </h1>
                <div className="overflow-hidden mt-6">
                    <p className="tagline text-lg md:text-2xl font-sans text-indigo/80 font-medium tracking-wide">
                        From ancient looms to modern luxury
                    </p>
                </div>
            </div>
            <div className="absolute inset-0 opacity-10 pointer-events-none grid-pattern" style={{ backgroundImage: 'radial-gradient(#800000 1px, transparent 1px)', backgroundSize: '40px 40px', zIndex: 1 }} />
            <div className="absolute inset-0 opacity-30 pointer-events-none mix-blend-multiply" style={{ zIndex: 0 }}>
                <Image src="https://images.unsplash.com/photo-1605370215915-dce3f85802fb?q=80&w=1600" alt="Silk background" fill className="object-cover" />
            </div>
            <div className="absolute bottom-12 animate-bounce opacity-50 z-10">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>
            </div>
        </section>
    );
}
