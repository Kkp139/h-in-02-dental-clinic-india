"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "Is dental treatment painful at SmileFirst?",
    answer:
      "We pride ourselves on painless dentistry. We use computer-controlled anesthesia (The Wand®), laser technology for many procedures, and advanced rotary endodontics for root canals. 98% of our patients report zero or minimal discomfort. Even patients with severe dental anxiety feel comfortable here.",
  },
  {
    question: "Is EMI / finance available for expensive treatments?",
    answer:
      "Yes! We offer 0% EMI through BajajFinserv (3 months), HDFC Bank (6 months), and ZestMoney (12 months) for treatments above ₹5,000. You can apply in just 2 minutes with your Aadhaar and PAN. This makes treatments like implants, Invisalign, and smile makeovers very affordable.",
  },
  {
    question: "How long do dental procedures take?",
    answer:
      "It varies: a routine checkup takes 30–45 minutes, teeth cleaning 45–60 minutes, root canal 60–90 minutes (often single visit), tooth extraction 30–45 minutes, and teeth whitening about 60–90 minutes. Implants require multiple visits over 3–6 months, while Invisalign treatment typically takes 12–18 months.",
  },
  {
    question: "Invisalign vs braces — which is better for me?",
    answer:
      "Both can achieve excellent results. Invisalign is ideal if you want a discreet, removable option and have mild to moderate misalignment. Traditional braces are more effective for complex cases and are more affordable (from ₹25,000 vs ₹80,000+ for Invisalign). Dr. Rohan will assess your teeth and recommend the best option during your free consultation.",
  },
  {
    question: "What is the dental implant procedure like?",
    answer:
      "Implants are placed in 3 stages: (1) Implant placement — a titanium post is inserted into the jawbone under local anesthesia (painless). (2) Healing — 2–3 months for the bone to fuse with the implant. (3) Crown placement — the permanent crown is attached. The entire process takes 3–6 months. With our painless injection system, most patients are surprised by how comfortable the procedure is.",
  },
  {
    question: "How long do teeth whitening results last?",
    answer:
      "Our laser whitening results typically last 1–2 years with proper care. Results depend on your diet, smoking habits, and oral hygiene. We recommend avoiding tea, coffee, and tobacco for 48 hours after treatment. We also provide take-home maintenance kits to extend your results. Top-up sessions are available at discounted prices.",
  },
  {
    question: "Do you treat children? What age can kids start visiting?",
    answer:
      "Absolutely! We recommend bringing children for their first dental visit by age 1–2, or as soon as their first tooth appears. Early visits help children become comfortable in a dental setting and allow us to monitor development. Our doctors are specially trained in pediatric dentistry and use child-friendly techniques to make every visit fun.",
  },
  {
    question: "Do you accept dental insurance or cashless treatment?",
    answer:
      "We accept reimbursement claims from all major insurance providers including Star Health, HDFC ERGO, ICICI Lombard, and others. We provide all necessary documentation for your claim. Note: most standard policies cover basic treatments (fillings, extractions) but not cosmetic procedures. Please check your policy or call us to verify coverage.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            FAQs
          </span>
          <h2 className="text-4xl font-bold text-teal-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-lg">
            Everything you need to know before your first visit.
          </p>
        </div>

        {/* FAQ items */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-teal-100 rounded-2xl overflow-hidden"
            >
              {/* Question */}
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-teal-50 transition-colors duration-200 group"
              >
                <span className="font-semibold text-teal-900 pr-4 group-hover:text-teal-700">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex-shrink-0 text-teal-600 text-xl"
                >
                  ↓
                </motion.span>
              </button>

              {/* Answer */}
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" as const }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm border-t border-teal-50 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10 bg-teal-50 rounded-2xl p-8">
          <p className="text-teal-800 font-semibold mb-2">
            Still have questions?
          </p>
          <p className="text-gray-600 text-sm mb-5">
            Our team is happy to answer any concerns you have before booking.
          </p>
          <a
            href="https://wa.me/919876512345?text=Hi%20SmileFirst!%20I%20have%20a%20question%20about%20dental%20treatment."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-bold transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.524 5.855L0 24l6.29-1.501A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.814 9.814 0 01-4.988-1.363l-.358-.213-3.713.886.917-3.614-.233-.371A9.833 9.833 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
            </svg>
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
