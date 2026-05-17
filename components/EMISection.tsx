"use client";

import { motion } from "framer-motion";

const partners = [
  {
    name: "BajajFinserv",
    logo: "🏦",
    offer: "0% for 3 Months",
    details: "No cost EMI on all dental treatments above ₹5,000",
    minAmount: "₹5,000+",
    months: "3",
    popular: false,
    color: "blue",
  },
  {
    name: "HDFC Bank",
    logo: "🏛️",
    offer: "0% for 6 Months",
    details: "Easy EMI on all major dental procedures",
    minAmount: "₹10,000+",
    months: "6",
    popular: true,
    color: "teal",
  },
  {
    name: "ZestMoney",
    logo: "💳",
    offer: "0% for 12 Months",
    details: "Flexible 12-month plans for large treatments like implants",
    minAmount: "₹20,000+",
    months: "12",
    popular: false,
    color: "orange",
  },
];

const examples = [
  { treatment: "Invisalign", total: "₹60,000", monthly: "₹5,000/mo", months: "12" },
  { treatment: "Dental Implant", total: "₹25,000", monthly: "₹4,167/mo", months: "6" },
  { treatment: "Smile Makeover", total: "₹45,000", monthly: "₹3,750/mo", months: "12" },
];

export default function EMISection() {
  const whatsappUrl =
    "https://wa.me/919876512345?text=Hi%20SmileFirst!%20I'd%20like%20to%20know%20about%20EMI%20options%20for%20dental%20treatment.";

  return (
    <section className="bg-teal-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Flexible Payments
          </span>
          <h2 className="text-4xl font-bold text-teal-900 mb-4">
            Affordable Dentistry — EMI Plans Available
          </h2>
          <p className="text-teal-700 text-lg max-w-2xl mx-auto">
            Don&apos;t let cost stop you from getting the smile you deserve. We
            offer 0% EMI through multiple finance partners — apply in 2 minutes.
          </p>
        </div>

        {/* Finance partner cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5, ease: "easeOut" as const }}
              className={`relative bg-white rounded-2xl p-6 shadow-md border-2 transition-all duration-200 hover:shadow-lg ${
                partner.popular
                  ? "border-teal-500 shadow-teal-200"
                  : "border-gray-100"
              }`}
            >
              {partner.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="text-4xl mb-3">{partner.logo}</div>
              <h3 className="text-xl font-bold text-teal-900 mb-1">
                {partner.name}
              </h3>
              <div className="text-2xl font-bold text-orange-500 mb-3">
                {partner.offer}
              </div>
              <p className="text-gray-600 text-sm mb-4">{partner.details}</p>

              <div className="flex items-center justify-between bg-teal-50 rounded-xl px-4 py-3">
                <div>
                  <div className="text-xs text-teal-600 font-medium">
                    Min. Amount
                  </div>
                  <div className="text-teal-900 font-bold">{partner.minAmount}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-teal-600 font-medium">Duration</div>
                  <div className="text-teal-900 font-bold">
                    {partner.months} months
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cost breakdown examples */}
        <div className="bg-white rounded-2xl p-8 shadow-md border border-teal-100 mb-10">
          <h3 className="text-xl font-bold text-teal-900 mb-6 text-center">
            Example Monthly Payments
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {examples.map((ex) => (
              <div
                key={ex.treatment}
                className="bg-teal-50 rounded-xl p-5 text-center"
              >
                <div className="font-bold text-teal-900 mb-2">{ex.treatment}</div>
                <div className="text-sm text-gray-500 mb-1">
                  Total: {ex.total}
                </div>
                <div className="text-2xl font-bold text-teal-600 mb-1">
                  {ex.monthly}
                </div>
                <div className="text-xs text-gray-400">
                  for {ex.months} months @ 0% interest
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-600 mb-5 text-lg">
            Ready to start your treatment with easy EMI?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.524 5.855L0 24l6.29-1.501A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.814 9.814 0 01-4.988-1.363l-.358-.213-3.713.886.917-3.614-.233-.371A9.833 9.833 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
              </svg>
              Apply via WhatsApp (2 mins)
            </a>
            <a
              href="#booking"
              className="bg-teal-600 hover:bg-teal-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors duration-200"
            >
              Book Consultation
            </a>
          </div>
          <p className="text-gray-400 text-sm mt-4">
            *0% EMI subject to finance partner approval. T&amp;C apply.
          </p>
        </div>
      </div>
    </section>
  );
}
