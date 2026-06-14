"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQ() {
  const faqs = [
    {
      q: "Do I need an appointment?",
      a: "While we do accept walk-ins, we highly recommend booking an appointment to avoid long wait times. For emergencies, please come in directly or call our emergency line."
    },
    {
      q: "What vaccinations are available?",
      a: "We provide all core and non-core vaccinations for dogs and cats, including Anti-Rabies, DHLPPi, FCV, and more. We'll set up a customized vaccination schedule for your pet."
    },
    {
      q: "Do you provide emergency care?",
      a: "Yes! We have a dedicated 24/7 emergency care unit ready to handle critical situations at any time of the day or night."
    },
    {
      q: "What pets do you treat?",
      a: "We primarily treat dogs and cats of all breeds. For exotic pets, please call us in advance to check specialist availability."
    },
    {
      q: "Are surgeries performed at the clinic?",
      a: "Yes, we have a fully equipped, sterile surgical theater where our experienced veterinarians perform both routine (spaying/neutering) and complex surgeries."
    },
    {
      q: "Do you offer grooming services?",
      a: "Yes, we have a professional pet grooming station offering medicated baths, hair clipping, nail trimming, and ear cleaning."
    },
    {
      q: "What are your operating hours?",
      a: "Our regular OPD hours are Monday to Saturday from 9:00 AM to 9:00 PM, and Sunday from 10:00 AM to 2:00 PM. Emergency services are available 24/7."
    },
    {
      q: "How often should I bring my pet for checkups?",
      a: "For adult pets, we recommend a general health checkup at least once a year. For senior pets (7+ years) or puppies/kittens, visits should be more frequent."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-32 bg-[var(--color-light-gray)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        
        <div className="text-center mb-16">
          <span className="text-[var(--color-medical-blue)] font-bold tracking-wider text-sm uppercase">FAQs</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark-gray)] mt-4 mb-6">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <div 
              key={i}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-bold text-[var(--color-dark-gray)] pr-8">{faq.q}</span>
                <ChevronDown className={cn("w-5 h-5 text-[var(--color-medical-blue)] shrink-0 transition-transform duration-300", openIndex === i ? "rotate-180" : "")} />
              </button>
              
              <div 
                className={cn(
                  "px-6 overflow-hidden transition-all duration-300 ease-in-out",
                  openIndex === i ? "max-h-48 pb-5 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <p className="text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
