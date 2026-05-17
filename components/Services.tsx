"use client";

import { motion } from "framer-motion";

const services = [
  {
    icon: "🦷",
    title: "General Dentistry",
    description: "Comprehensive checkups, fillings, and extractions to maintain your oral health.",
    features: ["Routine Checkups", "Tooth Fillings", "Extractions", "Scaling & Polishing"],
    price: "From ₹300",
    color: "teal",
  },
  {
    icon: "✨",
    title: "Cosmetic Dentistry",
    description: "Transform your smile with advanced cosmetic procedures and veneers.",
    features: ["Teeth Whitening", "Porcelain Veneers", "Smile Makeover", "Bonding"],
    price: "From ₹3,000",
    color: "orange",
  },
  {
    icon: "📐",
    title: "Orthodontics",
    description: "Straighten your teeth with modern braces and clear aligner options.",
    features: ["Metal Braces", "Ceramic Braces", "Invisalign", "Retainers"],
    price: "From ₹25,000",
    color: "teal",
  },
  {
    icon: "⚙️",
    title: "Dental Implants",
    description: "Permanent tooth replacement with titanium implants that look and feel natural.",
    features: ["Single Implants", "Full Arch", "Same Day Implants", "Bone Grafting"],
    price: "From ₹18,000",
    color: "orange",
  },
  {
    icon: "🔬",
    title: "Root Canal",
    description: "Completely painless RCT using the latest rotary endodontic systems.",
    features: ["Single Visit RCT", "Rotary Endodontics", "Painless Procedure", "Same Day Crown"],
    price: "From ₹2,500",
    color: "teal",
  },
  {
    icon: "⚡",
    title: "Teeth Whitening",
    description: "Professional laser whitening for dramatically whiter teeth in one session.",
    features: ["Laser Whitening", "Zoom Whitening", "Take-Home Kits", "Long-Lasting Results"],
    price: "From ₹4,999",
    color: "orange",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.1,
      ease: "easeOut" as const,
    },
  }),
};

export default function Services() {
  return (
    <section id="services" className="bg-teal-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="text-4xl font-bold text-teal-900 mb-4">
            Complete Dental Care Under One Roof
          </h2>
          <p className="text-teal-700 text-lg max-w-2xl mx-auto">
            From routine checkups to complete smile transformations — all
            procedures are designed to be as painless as possible.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 border border-teal-100 cursor-default group"
            >
              {/* Icon & title */}
              <div className="flex items-start gap-4 mb-4">
                <div
                  className={`text-4xl w-14 h-14 flex items-center justify-center rounded-xl flex-shrink-0 ${
                    service.color === "teal"
                      ? "bg-teal-100"
                      : "bg-orange-100"
                  }`}
                >
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-teal-900 font-bold text-lg leading-tight">
                    {service.title}
                  </h3>
                  <span
                    className={`text-sm font-bold ${
                      service.color === "teal"
                        ? "text-teal-600"
                        : "text-orange-500"
                    }`}
                  >
                    {service.price}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-1.5">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-teal-500 flex-shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-5 pt-4 border-t border-gray-100">
                <a
                  href="#booking"
                  className={`block text-center py-2.5 rounded-xl text-sm font-bold transition-colors duration-200 ${
                    service.color === "teal"
                      ? "bg-teal-50 hover:bg-teal-500 text-teal-700 hover:text-white"
                      : "bg-orange-50 hover:bg-orange-500 text-orange-600 hover:text-white"
                  }`}
                >
                  Book Consultation →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-teal-700 mb-4">
            Not sure which treatment you need?
          </p>
          <a
            href="#booking"
            className="inline-block bg-teal-600 hover:bg-teal-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors duration-200 shadow-md"
          >
            Book a Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
