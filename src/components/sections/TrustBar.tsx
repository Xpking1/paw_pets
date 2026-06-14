"use client";

import { Stethoscope, Activity, HeartHandshake, Users } from "lucide-react";

export function TrustBar() {
  const metrics = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Experienced Team",
      desc: "Expert veterinarians & staff"
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Modern Equipment",
      desc: "Advanced diagnostic tools"
    },
    {
      icon: <HeartHandshake className="w-8 h-8" />,
      title: "Personalized Care",
      desc: "Tailored treatment plans"
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: "500+ Happy Pets",
      desc: "Trusted by pet parents"
    }
  ];

  return (
    <section className="py-12 bg-white relative z-10 -mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, i) => (
            <div 
              key={i} 
              className="bg-white rounded-2xl p-6 shadow-xl shadow-gray-200/40 border border-gray-100 flex items-center gap-4 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-16 h-16 rounded-xl bg-[var(--color-pet-green)]/10 text-[var(--color-pet-green)] flex items-center justify-center shrink-0">
                {metric.icon}
              </div>
              <div>
                <h3 className="font-bold text-[var(--color-dark-gray)]">{metric.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{metric.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
