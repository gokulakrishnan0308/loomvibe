import { Hero } from "@/components/Hero";
import { Scrollytelling } from "@/components/Scrollytelling";
import { ProductShowcase } from "@/components/ProductShowcase";
import { Timeline } from "@/components/Timeline";
import { ContactForm } from "@/components/ContactForm";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
    return (
        <SmoothScroll>
            <main className="min-h-screen">
                <Hero />
                <Scrollytelling />
                <ProductShowcase />
                <Timeline />
                <ContactForm />
            </main>
        </SmoothScroll>
    );
}
