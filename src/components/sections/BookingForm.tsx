"use client";

import { useState } from "react";
import { Send, Clock } from "lucide-react";

export function BookingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="book" className="py-20 lg:py-32 bg-[var(--color-medical-blue)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-[var(--color-pet-green)]/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          
          <div className="lg:col-span-2 text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Schedule an Appointment</h2>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed">
              Ensure your pet gets the best care. Fill out the form, and our reception team will confirm your appointment shortly.
            </p>
            
            <div className="flex items-start gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <Clock className="w-8 h-8 text-[var(--color-pet-green)] shrink-0" />
              <div>
                <h4 className="font-bold text-lg mb-1">Fast Response</h4>
                <p className="text-blue-100">We respond within 30 minutes during clinic operating hours.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl">
              {isSubmitted ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-[var(--color-pet-green)]/10 text-[var(--color-pet-green)] rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-[var(--color-dark-gray)] mb-4">Request Received!</h3>
                  <p className="text-gray-600 text-lg">
                    Thank you! Our team will contact you shortly to confirm your appointment time.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="ownerName" className="block text-sm font-medium text-gray-700 mb-2">Pet Parent Name *</label>
                      <input required type="text" id="ownerName" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-medical-blue)] focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                      <input required type="tel" id="phone" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-medical-blue)] focus:border-transparent outline-none transition-all" placeholder="+91 99029 72191" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="petName" className="block text-sm font-medium text-gray-700 mb-2">Pet Name *</label>
                      <input required type="text" id="petName" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-medical-blue)] focus:border-transparent outline-none transition-all" placeholder="Bruno" />
                    </div>
                    <div>
                      <label htmlFor="petType" className="block text-sm font-medium text-gray-700 mb-2">Pet Type *</label>
                      <select required id="petType" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-medical-blue)] focus:border-transparent outline-none transition-all bg-white">
                        <option value="">Select Pet Type</option>
                        <option value="dog">Dog</option>
                        <option value="cat">Cat</option>
                        <option value="bird">Bird</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">Service Required</label>
                      <select id="service" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-medical-blue)] focus:border-transparent outline-none transition-all bg-white">
                        <option value="general">General Checkup</option>
                        <option value="vaccination">Vaccination</option>
                        <option value="grooming">Grooming</option>
                        <option value="dental">Dental Care</option>
                        <option value="surgery">Surgery/Procedure</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">Preferred Date *</label>
                      <input required type="date" id="date" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-medical-blue)] focus:border-transparent outline-none transition-all" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Additional Message (Optional)</label>
                    <textarea id="message" rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-medical-blue)] focus:border-transparent outline-none transition-all resize-none" placeholder="Any specific symptoms or concerns?"></textarea>
                  </div>

                  <button type="submit" className="w-full bg-[var(--color-pet-green)] hover:bg-[var(--color-pet-green-hover)] text-white text-lg font-bold py-4 rounded-xl shadow-lg shadow-green-200 transition-all hover:-translate-y-1">
                    Confirm Appointment Request
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
