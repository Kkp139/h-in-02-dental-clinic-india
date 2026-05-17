"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "2500+", label: "Happy Patients" },
  { value: "15 Yrs", label: "Experience" },
  { value: "4.9★", label: "Google Rating" },
  { value: "98%", label: "Painless Cases" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay: 0.4, ease: "easeOut" as const },
  },
} as const;

export default function Hero() {
  const whatsappUrl =
    "https://wa.me/919876512345?text=Hi%20SmileFirst!%20I'd%20like%20to%20book%20a%20dental%20appointment.";

  return (
    <section className="relative bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-600 rounded-full opacity-20" />
        <div className="absolute bottom-20 -left-20 w-64 h-64 bg-orange-500 rounded-full opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/40 text-orange-300 px-4 py-2 rounded-full text-sm font-medium">
                <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
                Ahmedabad&apos;s Most Trusted Dental Clinic
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Pain-Free Dentistry.{" "}
              <span className="text-teal-300">Beautiful Smiles.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="text-teal-100 text-lg leading-relaxed mb-8 max-w-lg"
            >
              Experience modern, anxiety-free dental care in Ahmedabad. From
              routine checkups to full smile makeovers — we use the latest
              technology for completely painless procedures.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 mb-8"
            >
              <a
                href="#booking"
                className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-teal-500/30 hover:-translate-y-0.5"
              >
                Book Free Consultation
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-200 shadow-lg hover:-translate-y-0.5"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.524 5.855L0 24l6.29-1.501A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.814 9.814 0 01-4.988-1.363l-.358-.213-3.713.886.917-3.614-.233-.371A9.833 9.833 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
                </svg>
                WhatsApp Us
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3"
            >
              {["✅ No Waiting", "✅ EMI Available", "✅ Kids Welcome"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="text-teal-200 text-sm font-medium"
                  >
                    {badge}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>

          {/* Right — Stats card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            {/* EMI badge */}
            <div className="absolute -top-4 -right-2 z-10">
              <div className="bg-orange-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg rotate-6">
                EMI Available 0%
              </div>
            </div>

            {/* Stats card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl">
              <div className="text-center mb-8">
                <div className="text-6xl mb-3">🦷</div>
                <h3 className="text-white text-xl font-bold">
                  SmileFirst Dental Clinic
                </h3>
                <p className="text-teal-300 text-sm mt-1">
                  Ahmedabad, Gujarat
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/10 rounded-2xl p-4 text-center"
                  >
                    <div className="text-3xl font-bold text-teal-300 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-teal-100 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 bg-green-500/20 border border-green-500/30 rounded-xl py-3">
                <span className="text-green-300 text-sm font-medium">
                  🟢 Open Today · Mon–Sat 9am–8pm
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 80L60 70C120 60 240 40 360 35C480 30 600 40 720 45C840 50 960 50 1080 45C1200 40 1320 30 1380 25L1440 20V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z"
            fill="#f0fdfa"
          />
        </svg>
      </div>

      <div className="h-16" />
    </section>
  );
}
