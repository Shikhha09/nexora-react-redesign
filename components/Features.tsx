"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Search,
  Lock,
  Zap,
  Share2,
  BarChart3,
  Globe,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Memory Assistant",
    description:
      "Intelligent AI that learns from your patterns and helps you recall information when you need it most.",
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: Search,
    title: "Instant Search",
    description:
      "Find anything in seconds with natural language search powered by advanced AI algorithms.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description:
      "Your memories are encrypted and stored securely. Your data belongs to you, always.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Access your memories instantly, no matter how large your knowledge base grows.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Share2,
    title: "Smart Sharing",
    description:
      "Share memories and insights with your team while maintaining full control over permissions.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description:
      "Understand your knowledge patterns with beautiful visualizations and actionable insights.",
    color: "from-purple-500 to-indigo-500",
  },
  {
    icon: Globe,
    title: "Multi-Platform",
    description:
      "Access your memories from anywhere - web, mobile, desktop. Sync seamlessly across all devices.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Sparkles,
    title: "Auto-Organization",
    description:
      "AI automatically categorizes and tags your memories, making organization effortless.",
    color: "from-violet-500 to-purple-500",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative bg-gradient-to-b from-white via-indigo-50/10 to-white overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-200 to-transparent opacity-50" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-200 to-transparent opacity-50" />
      
      {/* Floating Shapes */}
      <motion.div
        className="absolute top-20 right-20 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-80 h-80 bg-purple-100 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.25, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features for{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Modern Minds
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to capture, organize, and recall your most
            important information.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-6 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-100 hover:border-indigo-200 transition-all shadow-sm hover:shadow-xl"
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect Glow */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity -z-10`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

