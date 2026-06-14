"use client";

import { Stethoscope, Syringe, Scissors, Pill, Activity, Bone, Smile, ShieldAlert, HeartPulse, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function Services() {
  const services = [
    { title: "General Health Checkups", desc: "Comprehensive physical exams to ensure your pet is in perfect health.", icon: <Stethoscope /> },
    { title: "Vaccinations", desc: "Essential core and non-core vaccines to protect against deadly diseases.", icon: <Syringe /> },
    { title: "Pet Surgery", desc: "Safe soft tissue and orthopedic surgeries in a sterile environment.", icon: <Scissors /> },
    { title: "Diagnostics & Lab", desc: "In-house blood tests, X-rays, and ultrasounds for quick results.", icon: <Activity /> },
    { title: "Dental Care", desc: "Professional scaling, polishing, and extractions for oral health.", icon: <Smile /> },
    { title: "Emergency Care", desc: "Immediate life-saving treatments available 24/7.", icon: <ShieldAlert className="text-red-500" /> },
    { title: "Deworming & Prevention", desc: "Flea, tick, and heartworm prevention tailored for your pet.", icon: <Pill /> },
    { title: "Pet Grooming", desc: "Bathing, hair clipping, nail trimming, and ear cleaning.", icon: <Sparkles /> },
    { title: "Nutrition Consultation", desc: "Dietary advice to manage weight, allergies, and specific conditions.", icon: <Bone /> },
    { title: "Senior Pet Care", desc: "Specialized care plans focusing on mobility and quality of life.", icon: <HeartPulse /> },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[var(--color-pet-green)] font-bold tracking-wider text-sm uppercase">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark-gray)] mt-4 mb-6">
            Comprehensive Healthcare Under One Roof
          </h2>
          <p className="text-lg text-gray-600">
            From routine checkups to complex surgeries, our clinic is equipped with modern facilities to provide the highest standard of care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:shadow-xl hover:bg-white hover:border-blue-100 transition-all duration-300 group flex flex-col h-full"
            >
              <div className="w-14 h-14 bg-blue-50 text-[var(--color-medical-blue)] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-[var(--color-medical-blue)] group-hover:text-white">
                {/* Clone the icon to apply standard sizing */}
                <div className="[&>svg]:w-7 [&>svg]:h-7">{service.icon}</div>
              </div>
              <h3 className="text-lg font-bold text-[var(--color-dark-gray)] mb-3">{service.title}</h3>
              <p className="text-sm text-gray-600 mb-6 flex-grow">{service.desc}</p>
              
              <a href="#book" className="mt-auto text-[var(--color-medical-blue)] font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn More <span>→</span>
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
