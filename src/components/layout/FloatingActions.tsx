"use client";

import { MessageCircle, PhoneCall } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={cn(
      "fixed bottom-6 right-6 z-50 flex flex-col gap-4 transition-all duration-500",
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
    )}>
      <a
        href="tel:+919902972191"
        className="w-14 h-14 bg-[var(--color-medical-blue)] hover:bg-[var(--color-medical-blue-hover)] text-white rounded-full flex items-center justify-center shadow-lg shadow-blue-200/50 transition-transform hover:scale-110"
        aria-label="Call Now"
      >
        <PhoneCall className="w-6 h-6" />
      </a>
      
      <a
        href="https://wa.me/919902972191"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full flex items-center justify-center shadow-lg shadow-green-200/50 transition-transform hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}
