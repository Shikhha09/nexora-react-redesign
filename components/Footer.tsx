"use client";

import { motion } from "framer-motion";
import { Sparkles, Twitter, Linkedin, Github, Mail } from "lucide-react";

const footerLinks = {
  Product: [
    "Features",
    "Pricing",
    "Security",
    "Roadmap",
    "Changelog",
  ],
  Company: [
    "About",
    "Blog",
    "Careers",
    "Press",
    "Partners",
  ],
  Resources: [
    "Documentation",
    "Help Center",
    "Community",
    "API",
    "Status",
  ],
  Legal: [
    "Privacy",
    "Terms",
    "Cookie Policy",
    "Licenses",
  ],
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Mail, href: "#", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.a
              href="/"
              className="flex items-center space-x-2 mb-4 group"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="w-8 h-8 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
              <span className="text-2xl font-bold text-white">Nexora</span>
            </motion.a>
            <p className="text-gray-400 mb-6 max-w-xs">
              AI-powered memory management for the modern world. Capture,
              organize, and recall everything that matters.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-indigo-600 transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Nexora. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

