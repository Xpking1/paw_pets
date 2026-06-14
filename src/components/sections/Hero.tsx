"use client";

import { motion } from "framer-motion";
import { Calendar, PhoneCall, ShieldCheck } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 w-[800px] h-[800px] bg-[var(--color-medical-blue)]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-[var(--color-pet-green)]/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 bg-blue-50 text-[var(--color-medical-blue)] px-4 py-2 rounded-full font-medium text-sm w-fit shadow-sm border border-blue-100">
              <ShieldCheck className="w-4 h-4" />
              <span>Rajajinagar&apos;s Most Trusted Pet Clinic</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[var(--color-dark-gray)]">
              Compassionate Veterinary Care for Your <span className="text-[var(--color-medical-blue)]">Beloved Pets</span>
            </h1>
            
            <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
              Trusted pet healthcare in Rajajinagar with experienced veterinarians, advanced diagnostics, vaccinations, grooming, and 24/7 emergency care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a href="#book" className="flex items-center justify-center gap-2 bg-[var(--color-medical-blue)] hover:bg-[var(--color-medical-blue-hover)] text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-1">
                <Calendar className="w-5 h-5" />
                Book an Appointment
              </a>
              <a href="tel:+919902972191" className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[var(--color-dark-gray)] border-2 border-gray-200 px-8 py-4 rounded-xl font-semibold transition-all hover:border-[var(--color-medical-blue)] hover:text-[var(--color-medical-blue)]">
                <PhoneCall className="w-5 h-5" />
                Call Now
              </a>
            </div>

            <div className="flex items-center gap-6 mt-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <Image width={40} height={40} src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Happy client" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex text-yellow-400 text-sm">
                  ★★★★★
                </div>
                <span className="text-sm font-medium text-gray-600">500+ Happy Pet Parents</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-square lg:aspect-[4/5]">
              <Image 
                src="/images/hero_vet.png" 
                alt="Happy veterinarian with dog and cat" 
                fill
                className="object-cover"
                priority
              />
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 max-w-xs"
            >
              <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center shrink-0">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-red-500 uppercase tracking-wider">24/7 Emergency</p>
                <p className="font-semibold text-gray-800">Always available for your pet</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
