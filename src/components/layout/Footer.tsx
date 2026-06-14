import { MapPin, Phone, Mail, Clock } from "lucide-react";

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);
const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);

export function Footer() {
  return (
    <footer className="bg-[var(--color-dark-gray)] text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[var(--color-medical-blue)] flex items-center justify-center text-white font-bold text-xl">
                HP
              </div>
              <span className="text-xl font-bold text-white">
                Healthy Paws<span className="text-[var(--color-pet-green)]">.</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-gray-400">
              Compassionate, modern, and personalized veterinary care for your beloved pets in Rajajinagar. Your pet&apos;s health is our priority.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-medical-blue)] hover:text-white transition-colors">
                <FacebookIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-medical-blue)] hover:text-white transition-colors">
                <InstagramIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-medical-blue)] hover:text-white transition-colors">
                <TwitterIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {['Home', 'About Us', 'Our Services', 'Pet Parent Reviews', 'Gallery', 'FAQs'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm hover:text-[var(--color-pet-green)] transition-colors inline-block">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Our Services</h3>
            <ul className="flex flex-col gap-3">
              {['General Checkups', 'Vaccinations', 'Pet Surgery', 'Dental Care', 'Pet Grooming', 'Emergency Care'].map((link) => (
                <li key={link}>
                  <a href="#services" className="text-sm hover:text-[var(--color-pet-green)] transition-colors inline-block">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Contact & Timings</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-[var(--color-medical-blue)] shrink-0 mt-0.5" />
                <span>123, 4th Main Road, Rajajinagar, Bangalore - 560010</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-[var(--color-medical-blue)] shrink-0" />
                <a href="tel:+919902972191" className="hover:text-white">+91 99029 72191</a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 text-[var(--color-medical-blue)] shrink-0" />
                <a href="mailto:niteshtheceo@gmail.com" className="hover:text-white">niteshtheceo@gmail.com</a>
              </li>
              <li className="flex items-start gap-3 text-sm mt-2 pt-4 border-t border-gray-700">
                <Clock className="w-5 h-5 text-[var(--color-pet-green)] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white mb-1">Mon - Sat: 9:00 AM - 9:00 PM</p>
                  <p className="text-gray-400">Sunday: 10:00 AM - 2:00 PM</p>
                  <p className="text-red-400 font-medium mt-1">24/7 Emergency Care</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-700/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Healthy Paws Pet Clinic. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
