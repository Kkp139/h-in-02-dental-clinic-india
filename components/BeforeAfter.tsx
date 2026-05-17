"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";

const cases = [
  {
    id: 0,
    title: "Crooked to Aligned",
    treatment: "Invisalign — 18 months",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    beforeBg: "from-gray-400 to-gray-600",
    afterBg: "from-teal-400 to-teal-600",
    beforeDesc: "Crowded & misaligned teeth",
    afterDesc: "Perfectly straight smile",
  },
  {
    id: 1,
    title: "Stained to White",
    treatment: "Laser Whitening — 1 session",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    beforeBg: "from-yellow-700 to-yellow-900",
    afterBg: "from-white to-gray-100",
    beforeDesc: "Years of staining",
    afterDesc: "Brilliant white smile",
  },
  {
    id: 2,
    title: "Missing to Implant",
    treatment: "Dental Implant — 3 months",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    beforeBg: "from-red-900 to-gray-700",
    afterBg: "from-teal-300 to-teal-500",
    beforeDesc: "Missing front tooth",
    afterDesc: "Natural-looking implant",
  },
];

function SliderCase({ caseData }: { caseData: (typeof cases)[0] }) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    updateSlider(e.clientX);

    const handleMouseMove = (ev: MouseEvent) => {
      if (isDragging.current) updateSlider(ev.clientX);
    };
    const handleMouseUp = () => {
      isDragging.current = false;
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    updateSlider(e.touches[0].clientX);
  };

  return (
    <div className="select-none">
      {/* Slider container */}
      <div
        ref={containerRef}
        className="relative h-72 rounded-2xl overflow-hidden cursor-col-resize shadow-lg"
        onMouseDown={handleMouseDown}
        onTouchMove={handleTouchMove}
      >
        {/* After (full width background) */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${caseData.afterBg} flex items-center justify-center`}
        >
          <div className="text-center text-white">
            <div className="text-6xl mb-3">😁</div>
            <p className="text-sm font-medium opacity-90">{caseData.afterDesc}</p>
          </div>
          <div className="absolute bottom-4 right-4 bg-teal-600 text-white px-3 py-1 rounded-full text-xs font-bold">
            {caseData.afterLabel}
          </div>
        </div>

        {/* Before (clipped) */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${caseData.beforeBg} flex items-center justify-center`}
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <div className="text-center text-white">
            <div className="text-6xl mb-3">😬</div>
            <p className="text-sm font-medium opacity-90">{caseData.beforeDesc}</p>
          </div>
          <div className="absolute bottom-4 left-4 bg-gray-700 text-white px-3 py-1 rounded-full text-xs font-bold">
            {caseData.beforeLabel}
          </div>
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-xl z-10"
          style={{ left: `${sliderPos}%` }}
        >
          {/* Drag handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center">
            <svg
              className="w-5 h-5 text-teal-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M8 9l-4 3 4 3M16 9l4 3-4 3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="flex justify-between mt-3 text-sm text-gray-500">
        <span>← Drag to compare</span>
        <span className="font-semibold text-teal-700">{caseData.treatment}</span>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  const [activeCase, setActiveCase] = useState(0);

  return (
    <section id="before-after" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Real Results
          </span>
          <h2 className="text-4xl font-bold text-teal-900 mb-4">
            See the Transformation
          </h2>
          <p className="text-gray-600 text-lg">
            Drag the slider to see our patients&apos; smile transformations.
            These are real results from our clinic.
          </p>
        </div>

        {/* Tab selector */}
        <div className="flex gap-2 bg-teal-50 p-1.5 rounded-2xl mb-8">
          {cases.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCase(c.id)}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeCase === c.id
                  ? "bg-teal-600 text-white shadow-md"
                  : "text-teal-700 hover:bg-teal-100"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Slider */}
        <motion.div
          key={activeCase}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <SliderCase caseData={cases[activeCase]} />
        </motion.div>

        {/* CTA */}
        <div className="text-center mt-10">
          <p className="text-gray-500 mb-4">
            Want results like these?
          </p>
          <a
            href="#booking"
            className="inline-block bg-teal-600 hover:bg-teal-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors duration-200"
          >
            Book Your Smile Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
