export default function Footer() {
  const whatsappUrl =
    "https://wa.me/919876512345?text=Hi%20SmileFirst!%20I'd%20like%20to%20book%20a%20dental%20appointment.";

  const services = [
    "General Dentistry",
    "Cosmetic Dentistry",
    "Dental Implants",
    "Root Canal Treatment",
    "Orthodontics / Braces",
    "Invisalign",
    "Teeth Whitening",
    "Kids Dentistry",
    "Smile Makeover",
    "Periodontics",
  ];

  const areas = [
    "SG Highway",
    "Prahlad Nagar",
    "Bodakdev",
    "Satellite",
    "Vastrapur",
    "Naranpura",
    "Navrangpura",
    "Thaltej",
    "Gota",
    "Chandkheda",
  ];

  return (
    <footer className="bg-teal-950 text-teal-200">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🦷</span>
              <div>
                <div className="text-white font-bold text-xl">SmileFirst</div>
                <div className="text-teal-400 text-xs">Dental Clinic</div>
              </div>
            </div>
            <p className="text-teal-300 text-sm leading-relaxed mb-5">
              Ahmedabad&apos;s most trusted dental clinic. Painless procedures,
              modern technology, and beautiful smiles — since 2009.
            </p>

            {/* WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-xl font-bold text-sm transition-colors duration-200 w-fit"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.524 5.855L0 24l6.29-1.501A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.814 9.814 0 01-4.988-1.363l-.358-.213-3.713.886.917-3.614-.233-.371A9.833 9.833 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
              </svg>
              WhatsApp Us
            </a>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-5">Our Services</h3>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-teal-300 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1.5"
                  >
                    <span className="text-teal-500">›</span>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas served */}
          <div>
            <h3 className="text-white font-bold text-lg mb-5">Areas We Serve</h3>
            <ul className="space-y-2">
              {areas.map((area) => (
                <li key={area}>
                  <span className="text-teal-300 text-sm flex items-center gap-1.5">
                    <span className="text-teal-500">📍</span>
                    {area}, Ahmedabad
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-5">Contact Us</h3>
            <div className="space-y-4">
              <div>
                <div className="text-teal-400 text-xs font-medium mb-1">Address</div>
                <p className="text-teal-300 text-sm">
                  123 SG Highway, Prahlad Nagar,
                  <br />
                  Ahmedabad, Gujarat 380015
                </p>
              </div>
              <div>
                <div className="text-teal-400 text-xs font-medium mb-1">Phone</div>
                <a
                  href="tel:+919876512345"
                  className="text-white hover:text-teal-300 text-sm font-medium"
                >
                  +91 98765 12345
                </a>
              </div>
              <div>
                <div className="text-teal-400 text-xs font-medium mb-1">Email</div>
                <a
                  href="mailto:hello@smilefirst.in"
                  className="text-teal-300 hover:text-white text-sm"
                >
                  hello@smilefirst.in
                </a>
              </div>
              <div>
                <div className="text-teal-400 text-xs font-medium mb-1">Hours</div>
                <div className="text-teal-300 text-sm">
                  Mon–Fri: 9am–8pm
                  <br />
                  Sat: 9am–6pm · Sun: 10am–2pm
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEO paragraph */}
      <div className="border-t border-teal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-teal-600 text-xs leading-relaxed text-center">
            SmileFirst Dental Clinic is a leading{" "}
            <strong>dental clinic in Ahmedabad</strong> offering{" "}
            <strong>painless dentistry in Gujarat</strong>. Our services include{" "}
            <strong>teeth whitening in Ahmedabad</strong>,{" "}
            <strong>dental implants in Surat</strong>,{" "}
            <strong>braces in Ahmedabad</strong>, Invisalign, root canal
            treatment, and cosmetic dentistry. If you&apos;re searching for a{" "}
            <strong>dentist near me in Ahmedabad</strong>, SmileFirst on SG
            Highway serves patients from Prahlad Nagar, Bodakdev, Satellite,
            Vastrapur, and all surrounding areas. We are Ahmedabad&apos;s most
            trusted <strong>painless dental clinic</strong> with 4.9★ Google
            rating and 200+ verified reviews. EMI available. Book your free
            consultation today.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-teal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-teal-500 text-xs">
            © 2024 SmileFirst Dental Clinic. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs">
            <a href="#" className="text-teal-500 hover:text-teal-300">
              Privacy Policy
            </a>
            <a href="#" className="text-teal-500 hover:text-teal-300">
              Terms of Service
            </a>
            <a href="#" className="text-teal-500 hover:text-teal-300">
              Sitemap
            </a>
          </div>
          <p className="text-teal-600 text-xs">Template H-IN-02</p>
        </div>
      </div>
    </footer>
  );
}
