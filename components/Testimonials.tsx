"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Manager",
    company: "TechCorp",
    image: "👩‍💼",
    content:
      "Nexora has completely transformed how I manage information. I can find anything in seconds, and the AI suggestions are incredibly helpful.",
    rating: 5,
  },
  {
    name: "Michael Rodriguez",
    role: "Research Scientist",
    company: "InnovateLab",
    image: "👨‍🔬",
    content:
      "As someone who deals with vast amounts of research data, Nexora's organization capabilities are a game-changer. It's like having a personal research assistant.",
    rating: 5,
  },
  {
    name: "Emily Johnson",
    role: "Content Creator",
    company: "Creative Studio",
    image: "👩‍🎨",
    content:
      "I love how Nexora captures my ideas instantly and helps me connect the dots between different projects. It's become essential to my creative workflow.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Entrepreneur",
    company: "StartupXYZ",
    image: "👨‍💻",
    content:
      "The privacy-first approach and powerful search make Nexora perfect for managing sensitive business information. Highly recommended!",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative bg-gradient-to-b from-white via-indigo-50/5 to-white overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 grid-pattern opacity-25" />
      
      {/* Floating Accent Shapes */}
      <motion.div
        className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-br from-pink-100 to-rose-100 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.15, 1],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Subtle Border Accents */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Loved by{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Thousands
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See what our users are saying about their experience with Nexora.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-100"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-indigo-100" />
              
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">{testimonial.image}</div>
                <div>
                  <h4 className="font-bold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

