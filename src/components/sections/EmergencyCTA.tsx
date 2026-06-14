"use client";

import { PhoneCall } from "lucide-react";
import { motion } from "framer-motion";

export function EmergencyCTA() {
  return (
    <section className="py-12 bg-red-600 relative overflow-hidden">
      {/* Warning stripes background effect */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), repeating-linear-gradient(45deg, #000 25%, #fff 25%, #fff 75%, #000 75%, #000)', backgroundPosition: '0 0, 20px 20px', backgroundSize: '40px 40px' }}>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10 text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-center gap-8"
        >
          <div className="flex flex-col md:text-left items-center md:items-start text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 flex items-center gap-3">
              <PhoneCall className="w-10 h-10" />
              Need Immediate Veterinary Assistance?
            </h2>
            <p className="text-red-100 text-lg">Our emergency trauma and critical care unit is open 24/7.</p>
          </div>
          
          <a 
            href="tel:+919902972191" 
            className="bg-white text-red-600 px-10 py-5 rounded-full font-black text-2xl hover:bg-red-50 hover:scale-105 transition-all shadow-2xl flex items-center gap-3 whitespace-nowrap"
          >
            CALL 080 4123 5678
          </a>
        </motion.div>
      </div>
    </section>
  );
}
