"use client";

import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export function WhyUs() {
  const benefits = [
    { title: "Experienced Veterinarians", desc: "Our doctors have decades of combined experience treating a wide variety of pets." },
    { title: "Modern Diagnostic Equipment", desc: "We use the latest technology for accurate, quick, and stress-free diagnostics." },
    { title: "Compassionate Care", desc: "We treat your pets exactly like we would treat our own—with love and gentle handling." },
    { title: "Personalized Treatment Plans", desc: "No two pets are the same. We tailor our medical approach to your pet's specific needs." },
    { title: "Affordable Pricing", desc: "Premium veterinary healthcare that doesn't break the bank. Transparent billing always." },
    { title: "Convenient Rajajinagar Location", desc: "Easily accessible with ample parking space and a clean, welcoming environment." }
  ];

  return (
    <section className="py-20 lg:py-32 bg-[var(--color-medical-blue)] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <span className="text-blue-200 font-bold tracking-wider text-sm uppercase">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6 leading-tight">
              The Most Reliable Pet Clinic in Bangalore
            </h2>
            <p className="text-blue-100 text-lg leading-relaxed mb-8">
              We go above and beyond to ensure your pet is comfortable and you are fully informed every step of the way. Experience the difference of dedicated veterinary care.
            </p>
            <a href="#book" className="inline-flex items-center justify-center bg-white text-[var(--color-medical-blue)] px-8 py-4 rounded-xl font-semibold transition-all hover:bg-blue-50 hover:shadow-lg shadow-black/10">
              Book Your Visit
            </a>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-colors"
              >
                <CheckCircle className="w-8 h-8 text-[var(--color-pet-green)] mb-4" />
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-blue-100">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
