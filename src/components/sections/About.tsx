"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export function About() {
  const points = [
    "Compassionate & stress-free handling",
    "Evidence-based medical treatments",
    "Focus on preventive healthcare",
    "Transparent communication"
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-[var(--color-light-gray)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <div className="relative w-full aspect-square lg:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="/images/clinic_interior.png" 
                alt="Modern clinic interior" 
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-2/3 aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-[var(--color-light-gray)] hidden md:block">
              <Image 
                src="/images/doctor_portrait.png" 
                alt="Dr. Nitesh Ram - Head Veterinarian" 
                fill
                className="object-cover"
              />
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-block">
              <span className="text-[var(--color-medical-blue)] font-bold tracking-wider text-sm uppercase">About Healthy Paws</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark-gray)] leading-tight">
              Your Pet&apos;s Health Is Our <span className="text-[var(--color-pet-green)]">Top Priority</span>
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Founded with a deep love for animals, Healthy Paws Pet Clinic brings state-of-the-art veterinary medicine to Rajajinagar. We believe that every pet deserves exceptional care tailored to their unique needs.
            </p>
            
            <p className="text-gray-600 leading-relaxed">
              Our philosophy centers on proactive wellness, compassionate handling, and partnering with pet parents to ensure long, happy, and healthy lives for their furry family members.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {points.map((point, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-6 h-6 text-[var(--color-pet-green)] shrink-0" />
                  <span className="text-gray-700 font-medium">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a href="#team" className="inline-flex items-center gap-2 font-semibold text-[var(--color-medical-blue)] hover:text-[var(--color-medical-blue-hover)] transition-colors group">
                Meet Our Team 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
