"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

export function Scrollytelling() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [velocity, setVelocity] = useState(0);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        const matchMedia = gsap.matchMedia();
        matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 0.8,
                    start: "top top",
                    end: "+=300%",
                    anticipatePin: 1,
                    onUpdate: (self) => {
                        setVelocity(Math.abs(self.getVelocity()));
                        gsap.to(".progress-bar", { width: `${self.progress * 100}%`, duration: 0.1 });
                    }
                }
            });

            // Stage 1: Origin
            tl.to(".stage-1-boll", { scale: 1.5, rotate: 360, opacity: 1, duration: 1 })
                .to(".stage-1-text .char", { opacity: 1, y: 0, stagger: 0.05, duration: 0.5 }, "<")
                .to(".stage-1", { opacity: 0, y: -50, duration: 0.5 }, "+=0.5");

            // Stage 2: Dyeing
            tl.fromTo(".stage-2", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5 })
                .to(".dye-pot", { backgroundColor: "#3F51B5", duration: 1 }, "<")
                .to(".kolam-burst", { scale: 3, opacity: 0.5, duration: 1 }, "<")
                .to(".stage-2", { opacity: 0, duration: 0.5 }, "+=0.5");

            // Stage 3: Weaving
            tl.fromTo(".stage-3", { opacity: 0, x: 100 }, { opacity: 1, x: 0, duration: 0.5 })
                .to(".shuttle", { x: 200, repeat: 3, yoyo: true, duration: 0.5, ease: "none" }, "<")
                .to(".fabric-draw", { maskSize: "100% 100%", duration: 1.5 }, "<")
                .to(".stage-3", { opacity: 0, duration: 0.5 }, "+=0.5");

            // Stage 4: Legacy
            tl.fromTo(".stage-4", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 })
                .to(".garment-layer", { opacity: 1, scale: 1, stagger: 0.2, duration: 1 }, "<");
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative h-screen bg-neutral-900 text-cream overflow-hidden">
            <div className="absolute top-0 left-0 h-1 bg-gold z-50 progress-bar w-0" />

            {/* Velocity Indicator (Subtle UI for demo) */}
            <div className="absolute top-4 right-4 text-xs font-mono opacity-30 z-50">
                v: {Math.round(velocity)}
            </div>

            <div className="w-full h-full relative flex items-center justify-center">
                {/* Stage 1: Origin */}
                <div className="stage-1 absolute flex flex-col items-center justify-center w-full max-w-2xl px-6">
                    <div className="w-32 h-32 bg-cream rounded-full stage-1-boll opacity-0 mb-8 blur-sm mix-blend-screen relative overflow-hidden">
                        <Image src="https://images.unsplash.com/photo-1596774653245-21d3f9afbfd3?q=80&w=400" alt="Cotton" fill className="object-cover" />
                    </div>
                    <h2 className="text-4xl md:text-6xl font-serif text-center stage-1-text flex gap-1 flex-wrap justify-center">
                        {"Hand-picked in TN fields".split(" ").map((word, wId) => (
                            <span key={wId} className="flex overflow-hidden">
                                {word.split("").map((char, cId) => (
                                    <span key={cId} className="char inline-block opacity-0 translate-y-10">{char}</span>
                                ))}
                            </span>
                        ))}
                    </h2>
                </div>

                {/* Stage 2: Dyeing */}
                <div className="stage-2 absolute opacity-0 w-full h-full flex flex-col items-center justify-center">
                    <div className="kolam-burst absolute w-96 h-96 rounded-full border border-dashed border-turmeric scale-0 opacity-0" />
                    <div className="dye-pot w-64 h-64 rounded-full bg-cream blur-xl absolute" />
                    <h2 className="text-4xl md:text-6xl font-serif z-10 text-center">Natural hues from earth</h2>
                </div>

                {/* Stage 3: Weaving */}
                <div className="stage-3 absolute opacity-0 w-full max-w-4xl px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="w-16 h-8 bg-gold rounded-full shuttle mb-8 shadow-lg shadow-gold/50" />
                        <div className="w-full h-48 bg-cream/10 rounded-lg overflow-hidden flex flex-col gap-2 p-2">
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="h-full w-full bg-maroon fabric-draw mix-blend-screen" style={{ WebkitMaskImage: 'linear-gradient(to right, black, black)', maskImage: 'linear-gradient(to right, black, black)', maskSize: '0% 100%', maskRepeat: 'no-repeat' }} />
                            ))}
                        </div>
                    </div>
                    <div>
                        <h2 className="text-4xl md:text-6xl font-serif mb-4">Precision Webbing</h2>
                        <p className="text-xl opacity-80 number-counter">100+ artisans</p>
                    </div>
                </div>

                {/* Stage 4: Legacy */}
                <div className="stage-4 absolute opacity-0 w-full max-w-2xl text-center px-6">
                    <h2 className="text-5xl md:text-7xl font-serif mb-8 text-gold">Wear the story</h2>
                    <div className="relative w-64 h-96 mx-auto">
                        <div className="absolute inset-0 bg-maroon/20 rounded-xl garment-layer opacity-0 scale-90 border border-white/10" />
                        <div className="absolute inset-4 bg-turmeric/20 rounded-xl garment-layer opacity-0 scale-90 border border-white/20" />
                        <div className="absolute inset-8 bg-indigo/20 rounded-xl garment-layer opacity-0 scale-90 border border-white/30 backdrop-blur-md flex items-center justify-center font-serif text-2xl">LoomVibe</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
