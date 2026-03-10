"use client";
import { motion } from "framer-motion";

export function ProductCard({ title, desc, color }: { title: string, desc: string, color: string }) {
    return (
        <motion.div
            whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative group w-full h-[400px] rounded-2xl overflow-hidden cursor-pointer"
            style={{ perspective: 1000 }}
        >
            <div className={`absolute inset-0 transition-transform duration-700 bg-${color}`} style={{ backgroundColor: color }}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            </div>
            <div className="absolute bottom-0 left-0 p-6 text-cream translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-serif mb-2">{title}</h3>
                <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{desc}</p>
            </div>
        </motion.div>
    );
}

export function ProductShowcase() {
    const products = [
        { title: "Maroon Silk Saree", desc: "Handwoven with gold zari threads.", color: "#800000" },
        { title: "Turmeric Cotton Vest", desc: "Dyed naturally, breathing comfort.", color: "#FFC107" },
        { title: "Indigo Wrap", desc: "Deep hues from the eastern ghats.", color: "#3F51B5" },
        { title: "Cream Kanchi", desc: "Purity and elegance woven together.", color: "#FDFDFD" },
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
