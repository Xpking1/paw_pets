"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const reviews = [
    {
      name: "Aditi Sharma",
      pet: "Bruno (Golden Retriever)",
      text: "Dr. Nitesh Ram and his team saved my Bruno's life. He had a severe stomach infection, but their prompt diagnosis and 24/7 care brought him back to health. Highly recommended!",
      rating: 5
    },
    {
      name: "Rahul Verma",
      pet: "Luna (Persian Cat)",
      text: "The cleanest and most well-equipped pet clinic in Rajajinagar. Luna is usually terrified of vets, but the staff here handled her with so much love and patience. The grooming service is also top-notch.",
      rating: 5
    },
    {
      name: "Sneha Reddy",
      pet: "Max (Beagle)",
      text: "Affordable and transparent pricing without compromising on quality. The doctors explained the vaccination schedule clearly and even gave us great dietary advice for Max.",
      rating: 5
    },
    {
      name: "Vikram Singh",
      pet: "Leo (Labrador)",
      text: "I visited them for Leo's dental scaling. The procedure was smooth and the post-op care instructions were very helpful. They really care about the animals they treat.",
      rating: 5
    },
    {
      name: "Anjali Desai",
      pet: "Simba (Indie Dog)",
      text: "It's so relieving to have a reliable 24/7 emergency clinic nearby. We had an emergency at 2 AM and the team was ready and professional. Thank you Healthy Paws!",
      rating: 5
    },
    {
      name: "Karthik N.",
      pet: "Oreo & Milo (Cats)",
      text: "Very professional setup. I take both my cats here for their regular checkups. Booking an appointment is easy and we rarely have to wait. The doctors are highly knowledgeable.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[var(--color-medical-blue)] font-bold tracking-wider text-sm uppercase">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark-gray)] mt-4 mb-6">
            Hundreds of Happy Pet Parents
          </h2>
          <p className="text-lg text-gray-600">
            Don&apos;t just take our word for it. Here is what our wonderful clients have to say about their experience with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[var(--color-light-gray)] rounded-2xl p-8 relative hover:-translate-y-2 transition-transform duration-300"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-gray-200" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-gray-700 italic mb-8 relative z-10 leading-relaxed">
                &quot;{review.text}&quot;
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-[var(--color-medical-blue)] font-bold text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-[var(--color-dark-gray)]">{review.name}</h4>
                  <p className="text-sm text-[var(--color-medical-blue)] font-medium">Pet Parent of {review.pet}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
