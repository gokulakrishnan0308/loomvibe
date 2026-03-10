"use client";
import { motion } from "framer-motion";

import Image from "next/image";

export function ProductCard({ title, desc, color, image }: { title: string, desc: string, color: string, image: string }) {
    return (
        <motion.div
            whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative group w-full h-[400px] rounded-2xl overflow-hidden cursor-pointer"
            style={{ perspective: 1000 }}
        >
            <div className={`absolute inset-0 transition-transform duration-700 bg-${color}`} style={{ backgroundColor: color }}>
                <Image src={image} alt={title} fill className="object-cover opacity-60 mix-blend-multiply group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            </div>
            <div className="absolute bottom-0 left-0 p-6 text-cream translate-y-8 group-hover:translate-y-0 transition-transform duration-300 z-10">
                <h3 className="text-2xl font-serif mb-2">{title}</h3>
                <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{desc}</p>
            </div>
        </motion.div>
    );
}

export function ProductShowcase() {
    const products = [
        { title: "Maroon Silk Saree", desc: "Handwoven with gold zari threads.", color: "#800000", image: "https://images.unsplash.com/photo-1610996885232-a565bb49bbdc?q=80&w=800" },
        { title: "Turmeric Cotton Vest", desc: "Dyed naturally, breathing comfort.", color: "#FFC107", image: "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?q=80&w=800" },
        { title: "Indigo Wrap", desc: "Deep hues from the eastern ghats.", color: "#3F51B5", image: "https://images.unsplash.com/photo-1605000527375-996ff2506e76?q=80&w=800" },
        { title: "Cream Kanchi", desc: "Purity and elegance woven together.", color: "#FDFDFD", image: "https://images.unsplash.com/photo-1605370215915-dce3f85802fb?q=80&w=800" },
    ];

    return (
        <section className="py-32 px-6 max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-serif text-maroon mb-16 text-center">Featured Threads</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {products.map((p, i) => (
                    <ProductCard key={i} {...p} />
                ))}
            </div>
        </section>
    );
}
