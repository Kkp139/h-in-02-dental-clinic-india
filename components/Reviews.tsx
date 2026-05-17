"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Sunita Patel",
    city: "Ahmedabad",
    rating: 5,
    date: "March 2024",
    emoji: "👩",
    review:
      "I was terrified of dentists my whole life, but Dr. Priya changed that completely. My root canal was absolutely painless! I couldn't believe it was already done when she said it was over. SmileFirst is truly the best dental clinic in Ahmedabad.",
    treatment: "Root Canal",
  },
  {
    name: "Vikram Shah",
    city: "Surat",
    rating: 5,
    date: "February 2024",
    emoji: "👨",
    review:
      "Got my dental implant done here after years of hesitation. The 3D scan gave me confidence — Dr. Priya showed me exactly where the implant would go before the procedure. The result looks 100% natural. Worth every rupee!",
    treatment: "Dental Implant",
  },
  {
    name: "Meena Joshi",
    city: "Vadodara",
    rating: 5,
    date: "January 2024",
    emoji: "👩",
    review:
      "Dr. Rohan did my Invisalign treatment and I'm so happy with the results! He explained everything clearly and always made time for my questions. My teeth are perfectly straight now and nobody even knew I was wearing aligners.",
    treatment: "Invisalign",
  },
  {
    name: "Rajesh Agarwal",
    city: "Ahmedabad",
    rating: 5,
    date: "April 2024",
    emoji: "👨",
    review:
      "The laser teeth whitening gave me amazing results in just one session! I went 8-10 shades lighter. The staff was professional and the clinic is extremely clean. The EMI option made it very affordable. Highly recommend!",
    treatment: "Teeth Whitening",
  },
  {
    name: "Kavitha Nair",
    city: "Ahmedabad",
    rating: 5,
    date: "March 2024",
    emoji: "👩",
    review:
      "Brought my 8-year-old here for her first dental visit. Dr. Anita was so patient and made the whole experience fun for my daughter. No tears, no fear! We're regulars now. The clinic is spotless and the staff is incredibly warm.",
    treatment: "Kids Dentistry",
  },
  {
    name: "Amit Parekh",
    city: "Gandhinagar",
    rating: 5,
    date: "May 2024",
    emoji: "👨",
    review:
      "Full smile makeover with veneers — the best investment I ever made. Dr. Priya took time to understand exactly what I wanted and delivered results beyond my expectations. The EMI plan with HDFC made it stress-free financially.",
    treatment: "Smile Makeover",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={i < rating ? "text-yellow-400" : "text-gray-300"}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-teal-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="inline-block bg-yellow-100 text-yellow-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Patient Reviews
          </span>
          <h2 className="text-4xl font-bold text-teal-900 mb-4">
            Real Stories, Real Smiles
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Don&apos;t take our word for it. Here&apos;s what our patients say about their
            experience at SmileFirst.
          </p>
        </div>

        {/* Overall rating banner */}
        <div className="bg-teal-900 rounded-2xl px-8 py-6 mb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="text-5xl font-bold text-white">4.9</div>
            <div>
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <div className="text-teal-300 text-sm">Overall Rating</div>
            </div>
          </div>
          <div className="text-center sm:text-right">
            <div className="text-2xl font-bold text-white">200+ Reviews</div>
            <div className="text-teal-300 text-sm">on Google · Practo · Justdial</div>
          </div>
          <a
            href="https://g.page/r/review"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-teal-900 px-6 py-3 rounded-full font-bold text-sm hover:bg-teal-50 transition-colors duration-200 whitespace-nowrap"
          >
            Leave a Review ⭐
          </a>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white rounded-2xl p-6 shadow-md border border-teal-100 hover:shadow-lg transition-shadow duration-200"
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{review.emoji}</div>
                  <div>
                    <div className="font-bold text-teal-900">{review.name}</div>
                    <div className="text-sm text-gray-500">{review.city}</div>
                  </div>
                </div>
                <div className="text-right">
                  <StarRating rating={review.rating} />
                  <div className="text-xs text-gray-400 mt-1">{review.date}</div>
                </div>
              </div>

              {/* Treatment badge */}
              <span className="inline-block bg-teal-100 text-teal-700 text-xs font-medium px-3 py-1 rounded-full mb-3">
                {review.treatment}
              </span>

              {/* Review text */}
              <p className="text-gray-600 text-sm leading-relaxed">
                &ldquo;{review.review}&rdquo;
              </p>

              {/* Verified badge */}
              <div className="mt-4 flex items-center gap-1.5 text-xs text-green-600">
                <span>✅</span>
                <span>Verified Patient</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#booking"
            className="inline-block bg-teal-600 hover:bg-teal-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors duration-200"
          >
            Join 2500+ Happy Patients
          </a>
        </div>
      </div>
    </section>
  );
}
