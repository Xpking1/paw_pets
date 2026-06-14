"use client";

import { MapPin, Clock, Phone, Navigation } from "lucide-react";

export function Location() {
  return (
    <section id="location" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[var(--color-pet-green)] font-bold tracking-wider text-sm uppercase">Our Location</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark-gray)] mt-4 mb-6">
            Visit Healthy Paws Pet Clinic
          </h2>
          <p className="text-lg text-gray-600">
            Conveniently located in the heart of Rajajinagar, easily accessible from anywhere in Bangalore.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 h-full">
              <h3 className="text-xl font-bold text-[var(--color-dark-gray)] mb-8">Contact Information</h3>
              
              <ul className="flex flex-col gap-8">
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 text-[var(--color-medical-blue)] flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[var(--color-dark-gray)] mb-1">Address</h4>
                    <p className="text-gray-600 leading-relaxed">
                      123, 4th Main Road, <br/>
                      Near Orion Mall, Rajajinagar,<br/>
                      Bangalore - 560010
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 text-[var(--color-medical-blue)] flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[var(--color-dark-gray)] mb-1">Clinic Timings</h4>
                    <p className="text-gray-600">Mon - Sat: 9:00 AM - 9:00 PM</p>
                    <p className="text-gray-600">Sunday: 10:00 AM - 2:00 PM</p>
                    <p className="text-red-500 font-semibold mt-1">24/7 Emergency Care</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 text-[var(--color-medical-blue)] flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[var(--color-dark-gray)] mb-1">Phone</h4>
                    <p className="text-gray-600">+91 99029 72191</p>
                    <p className="text-gray-600">080 4123 5678</p>
                  </div>
                </li>
              </ul>

              <a 
                href="#"
                className="mt-10 w-full flex items-center justify-center gap-2 bg-[var(--color-medical-blue)] hover:bg-[var(--color-medical-blue-hover)] text-white px-6 py-4 rounded-xl font-semibold transition-colors"
              >
                <Navigation className="w-5 h-5" />
                Get Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="w-full h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              {/* Google Maps Embed iframe */}
              <iframe 
                src="https://maps.google.com/maps?q=Rajajinagar,%20Bengaluru,%20Karnataka&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
                title="Clinic Location"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
