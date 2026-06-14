"use client";

import { motion } from "framer-motion";
import { CalendarCheck, Search, Syringe, Heart } from "lucide-react";

export function Process() {
  const steps = [
    {
      num: "01",
      icon: <CalendarCheck className="w-8 h-8" />,
      title: "Book Appointment",
      desc: "Schedule a visit online or call us. We offer flexible timings for your convenience."
    },
    {
      num: "02",
      icon: <Search className="w-8 h-8" />,
      title: "Pet Examination",
      desc: "A thorough nose-to-tail physical exam by our experienced veterinary doctors."
    },
    {
      num: "03",
      icon: <Syringe className="w-8 h-8" />,
      title: "Diagnosis & Treatment",
      desc: "Accurate diagnostics followed by a transparent, personalized treatment plan."
    },
    {
      num: "04",
      icon: <Heart className="w-8 h-8" />,
      title: "Recovery & Follow-Up",
      desc: "We monitor your pet's progress closely and ensure a complete, healthy recovery."
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[var(--color-medical-blue)] font-bold tracking-wider text-sm uppercase">Our Process</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark-gray)] mt-4 mb-6">
            Simple Steps to Better Pet Health
          </h2>
          <p className="text-lg text-gray-600">
            We&apos;ve streamlined our clinical process to be as stress-free as possible for both you and your furry friend.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-blue-100 -translate-y-1/2 rounded-full z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-white rounded-full border-4 border-blue-50 shadow-xl flex items-center justify-center text-[var(--color-medical-blue)] mb-6 relative group-hover:scale-110 transition-transform duration-300 group-hover:border-[var(--color-pet-green)] group-hover:text-[var(--color-pet-green)]">
                  {step.icon}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-[var(--color-dark-gray)] text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                    {step.num}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[var(--color-dark-gray)] mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
