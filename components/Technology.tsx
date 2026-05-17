"use client";

import { motion } from "framer-motion";

const technologies = [
  {
    icon: "📡",
    title: "Digital X-Ray",
    subtitle: "70% Less Radiation",
    description:
      "Our digital radiography system delivers clear, instant images with up to 70% less radiation than traditional X-rays — safer for you and your family.",
    benefit: "Instant Results · Safe for Kids · High Accuracy",
    color: "teal",
  },
  {
    icon: "🔆",
    title: "Laser Dentistry",
    subtitle: "No Injections for Many Procedures",
    description:
      "Our dental laser enables soft tissue procedures, teeth whitening, and minor treatments — often eliminating the need for injections and reducing healing time.",
    benefit: "No Needles · Faster Healing · Minimal Discomfort",
    color: "orange",
  },
  {
    icon: "📱",
    title: "3D Scanning",
    subtitle: "Precise Implant Planning",
    description:
      "Cone Beam CT scanning gives us 3D views of your jaw and bone structure, allowing precise planning for implants, orthodontics, and complex cases.",
    benefit: "Better Planning · Higher Success · No Guesswork",
    color: "teal",
  },
  {
    icon: "💉",
    title: "Painless Injection System",
    subtitle: "Computer-Controlled Anesthesia",
    description:
      "Our The Wand® system delivers anesthesia at a computer-controlled rate — slower than traditional injections — making it virtually painless.",
    benefit: "No Shock · No Pain · Kids-Friendly",
    color: "orange",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.12,
      ease: "easeOut" as const,
    },
  }),
};

export default function Technology() {
  return (
    <section className="bg-teal-900 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-teal-800 border border-teal-700 text-teal-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Our Technology
          </span>
          <h2 className="text-4xl font-bold text-white mb-4">
            Modern Technology for Painless Treatment
          </h2>
          <p className="text-teal-300 text-lg max-w-2xl mx-auto">
            We invest in the latest dental technology so every visit is faster,
            safer, and more comfortable for you.
          </p>
        </div>

        {/* Technology cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="bg-teal-800/60 border border-teal-700/50 rounded-2xl p-6 hover:bg-teal-800 transition-colors duration-300"
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className={`text-3xl w-14 h-14 flex items-center justify-center rounded-xl flex-shrink-0 ${
                    tech.color === "teal"
                      ? "bg-teal-700"
                      : "bg-orange-500/20 border border-orange-500/30"
                  }`}
                >
                  {tech.icon}
                </div>

                <div>
                  <h3 className="text-white font-bold text-lg">{tech.title}</h3>
                  <span
                    className={`text-sm font-semibold ${
                      tech.color === "teal"
                        ? "text-teal-400"
                        : "text-orange-400"
                    }`}
                  >
                    {tech.subtitle}
                  </span>
                </div>
              </div>

              <p className="text-teal-200 text-sm leading-relaxed mt-4">
                {tech.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {tech.benefit.split(" · ").map((b) => (
                  <span
                    key={b}
                    className="bg-teal-700/60 text-teal-300 text-xs px-3 py-1 rounded-full"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom stat bar */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "100%", label: "Sterilized Instruments" },
            { value: "ISO", label: "Certified Clinic" },
            { value: "Zero", label: "Cross Contamination" },
            { value: "24/7", label: "Emergency Contact" },
          ].map((item) => (
            <div
              key={item.label}
              className="text-center bg-teal-800/40 border border-teal-700/40 rounded-xl py-5"
            >
              <div className="text-2xl font-bold text-teal-300 mb-1">
                {item.value}
              </div>
              <div className="text-teal-400 text-xs">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
