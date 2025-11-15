"use client";

import { motion } from "framer-motion";
import { Upload, Sparkles, Search, Brain } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Capture Everything",
    description:
      "Save notes, images, links, and conversations instantly. Our AI understands context and automatically enriches your memories.",
    color: "from-indigo-500 to-purple-500",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI Organizes",
    description:
      "Our intelligent system automatically categorizes, tags, and connects related memories, creating a web of knowledge.",
    color: "from-purple-500 to-pink-500",
  },
  {
    number: "03",
    icon: Search,
    title: "Find Instantly",
    description:
      "Ask questions in natural language. Our AI searches through all your memories and surfaces exactly what you need.",
    color: "from-pink-500 to-rose-500",
  },
  {
    number: "04",
    icon: Brain,
    title: "Recall & Learn",
    description:
      "Get intelligent reminders and insights. The AI learns your patterns and proactively surfaces relevant information.",
    color: "from-rose-500 to-orange-500",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative bg-gradient-to-b from-purple-50/30 via-white to-indigo-50/30 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="absolute inset-0 grid-pattern opacity-15" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-10 -translate-x-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-10 translate-x-1/2" />
      
      {/* Animated Connection Line Background */}
      <motion.div
        className="hidden lg:block absolute top-24 left-0 right-0 h-1"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      >
        <div className="h-full bg-gradient-to-r from-indigo-200 via-purple-200 via-pink-200 to-orange-200 opacity-50" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Simple, intuitive, and powerful. Get started in minutes.
          </p>
        </motion.div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 group">
                  {/* Step Number */}
                  <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-xl">
                    <span className="text-white font-bold text-lg">
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <motion.div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <step.icon className="w-10 h-10 text-white" />
                  </motion.div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

