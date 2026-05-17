"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const doctors = [
  {
    id: 0,
    emoji: "👩‍⚕️",
    name: "Dr. Priya Shah",
    qualification: "BDS, MDS Prosthodontics",
    experience: "12 Years",
    specialization: "Smile Makeovers & Implants",
    rating: "4.9★",
    bio: "Dr. Priya Shah is the founder of SmileFirst Dental Clinic and a renowned prosthodontist with over 12 years of experience. She completed her MDS from Government Dental College, Ahmedabad and has trained in advanced implantology from Germany. She has transformed over 800 smiles and is known for her gentle chairside manner. She is a member of the Indian Prosthodontic Society and the Gujarat Dental Council.",
    languages: ["Gujarati", "Hindi", "English"],
    specialties: ["Full Mouth Rehabilitation", "Dental Implants", "Veneers", "Smile Makeover"],
  },
  {
    id: 1,
    emoji: "👨‍⚕️",
    name: "Dr. Rohan Mehta",
    qualification: "BDS, MDS Orthodontics",
    experience: "9 Years",
    specialization: "Braces & Invisalign",
    rating: "4.8★",
    bio: "Dr. Rohan Mehta is a specialist orthodontist with 9 years of experience helping patients of all ages achieve perfectly aligned smiles. He completed his MDS in Orthodontics from SDM College, Dharwad and is a certified Invisalign provider. He has treated over 600 orthodontic cases and is particularly loved by young patients for his fun, relaxed approach.",
    languages: ["Hindi", "Gujarati", "English"],
    specialties: ["Invisalign", "Metal Braces", "Ceramic Braces", "Retainers"],
  },
  {
    id: 2,
    emoji: "👩‍⚕️",
    name: "Dr. Anita Desai",
    qualification: "BDS, MDS Endodontics",
    experience: "8 Years",
    specialization: "Painless Root Canal",
    rating: "4.9★",
    bio: "Dr. Anita Desai is our endodontics specialist with a passion for painless dentistry. She completed her MDS in Endodontics from Rajiv Gandhi University of Health Sciences and has performed over 2,000 root canal treatments. Her patients consistently rate their RCT experience as painless, thanks to her precise technique and use of rotary endodontic systems.",
    languages: ["Hindi", "Gujarati", "English"],
    specialties: ["Root Canal Treatment", "Pulpotomy", "Apicoectomy", "Retreatment"],
  },
];

export default function DoctorTeam() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section id="team" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Meet the Team
          </span>
          <h2 className="text-4xl font-bold text-teal-900 mb-4">
            Expert Doctors You Can Trust
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Our team of specialists brings decades of combined experience to
            give you the best possible dental care in Ahmedabad.
          </p>
        </div>

        {/* Doctor cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {doctors.map((doctor) => (
            <motion.div
              key={doctor.id}
              layout
              className="bg-teal-50 rounded-2xl overflow-hidden border border-teal-100 hover:border-teal-300 transition-colors duration-200"
            >
              {/* Card header */}
              <div className="p-6 bg-gradient-to-br from-teal-700 to-teal-900 text-center">
                <div className="text-6xl mb-3">{doctor.emoji}</div>
                <h3 className="text-white font-bold text-xl">{doctor.name}</h3>
                <p className="text-teal-300 text-sm mt-1">
                  {doctor.qualification}
                </p>
                <div className="flex justify-center gap-4 mt-3">
                  <span className="bg-teal-600/60 text-teal-200 text-xs px-3 py-1 rounded-full">
                    {doctor.experience}
                  </span>
                  <span className="bg-orange-500/30 text-orange-300 text-xs px-3 py-1 rounded-full">
                    {doctor.rating}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-teal-600 text-sm">🎯</span>
                  <span className="text-teal-800 font-semibold text-sm">
                    {doctor.specialization}
                  </span>
                </div>

                {/* Specialties */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {doctor.specialties.map((s) => (
                    <span
                      key={s}
                      className="bg-white text-teal-700 border border-teal-200 text-xs px-2.5 py-1 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Languages */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs text-gray-500">Speaks:</span>
                  {doctor.languages.map((lang) => (
                    <span
                      key={lang}
                      className="text-xs text-gray-600 font-medium"
                    >
                      {lang}
                    </span>
                  ))}
                </div>

                {/* Read more / bio toggle */}
                <button
                  onClick={() =>
                    setExpandedId(expandedId === doctor.id ? null : doctor.id)
                  }
                  className="text-teal-600 hover:text-teal-800 text-sm font-semibold flex items-center gap-1 transition-colors duration-200"
                >
                  {expandedId === doctor.id ? "Show less ↑" : "Read bio ↓"}
                </button>

                <AnimatePresence>
                  {expandedId === doctor.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-gray-600 text-sm leading-relaxed mt-3 pt-3 border-t border-teal-100">
                        {doctor.bio}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Book CTA */}
                <a
                  href="#booking"
                  className="mt-4 block text-center bg-teal-600 hover:bg-teal-500 text-white py-2.5 rounded-xl text-sm font-bold transition-colors duration-200"
                >
                  Book with {doctor.name.split(" ")[1]}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
