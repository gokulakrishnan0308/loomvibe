"use client";
import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Send } from "lucide-react";

export function ContactForm() {
    const [isFocused, setIsFocused] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const colors = ["#800000", "#FFC107", "#3F51B5"];

        (function frame() {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) return;

            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors
            });

            requestAnimationFrame(frame);
        }());
    };

    return (
        <footer className="bg-cream py-24 border-t border-maroon/10">
            <div className="max-w-xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-serif text-maroon mb-8">Weave your story with us</h2>
                <form onSubmit={handleSubmit} className="relative group">
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                        <rect x="0" y="0" width="100%" height="100%" fill="none" rx="8" ry="8"
                            stroke="#800000" strokeWidth="2" strokeDasharray="10 5"
                            className={`transition-all duration-500 ease-out ${isFocused ? 'stroke-dashoffset-animation' : 'opacity-0'}`}
                        />
                    </svg>
                    <style dangerouslySetInnerHTML={{
                        __html: `
            .stroke-dashoffset-animation {
              animation: dash 5s linear infinite;
            }
            @keyframes dash {
              to { stroke-dashoffset: 100; }
            }
          `}} />
                    <div className="flex bg-white rounded-lg shadow-xl overflow-hidden relative z-10 transition-all focus-within:ring-2 focus-within:ring-maroon">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-6 py-4 outline-none text-maroon placeholder:text-maroon/50"
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            required
                        />
                        <button type="submit" className="bg-maroon text-cream px-8 hover:bg-maroon/90 transition-colors flex items-center gap-2">
                            <span>Send</span>
                            <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </div>
                </form>

                <div className="mt-16 text-sm text-maroon/60 font-mono">
                    <p>© 2026 LoomVibe. Built by Gokulakrishnan.</p>
                </div>
            </div>
        </footer>
    );
}
