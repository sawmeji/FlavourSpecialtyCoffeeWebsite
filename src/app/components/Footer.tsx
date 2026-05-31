import { motion } from "motion/react";
import {
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background-dark text-dark">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/src/imports/Flavour.jpeg"
                alt="Flavour Coffee"
                className="h-12 w-12 object-contain"
              />
              <span
                className="text-2xl tracking-tight"
                style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
              >
                Flavour
              </span>
            </div>
            <p className="text-dark leading-relaxed mb-8 max-w-md">
              A premium coffee ecosystem blending luxury café culture, specialty
              beans, and world-class barista education.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-white/10 hover:bg-coffee-red rounded-xl flex items-center justify-center transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-lg">Shop</h4>
            <ul className="space-y-4">
              {[
                "Coffee Beans",
                "Brewing Equipment",
                "Gift Sets",
                "Subscriptions",
                "Merchandise",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-dark/70 hover:text-coffee-red transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-lg">Academy</h4>
            <ul className="space-y-4">
              {[
                "Courses",
                "Workshops",
                "Certifications",
                "Instructors",
                "Schedule",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-dark/70 hover:text-coffee-red transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-lg">Company</h4>
            <ul className="space-y-4">
              {["About Us", "Locations", "Careers", "Journal", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-dark/70 hover:text-coffee-red transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16 pb-12 border-b border-white/10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-coffee-red" />
            </div>
            <div>
              <div className="font-semibold mb-1">Visit Us</div>
              <div className="text-dark/70 text-sm">
                123 Coffee Street
                <br />
                Downtown, City 12345
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-accent-gold" />
            </div>
            <div>
              <div className="font-semibold mb-1">Call Us</div>
              <div className="text-dark/70 text-sm">
                +1 (555) 123-4567
                <br />
                Mon-Fri: 7AM - 9PM
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Mail className="w-6 h-6 text-warm-sand" />
            </div>
            <div>
              <div className="font-semibold mb-1">Email Us</div>
              <div className="text-dark/70 text-sm">
                hello@flavourcoffee.com
                <br />
                academy@flavourcoffee.com
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 rounded-2xl p-8 mb-12">
          <div className="text-center mb-6">
            <h4 className="text-xl font-semibold mb-2">Stay Connected</h4>
            <p className="text-dark/70">
              Subscribe to our newsletter for coffee tips, exclusive offers, and
              updates.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-white/10 border border-dark/20 rounded-xl text-dark placeholder:text-dark/50 focus:outline-none focus:border-coffee-red transition-colors"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-coffee-red text-dark rounded-xl font-semibold hover:bg-coffee-red/90 transition-colors"
            >
              Subscribe
            </motion.button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-dark/50 text-sm">
          <div>© 2026 Flavour Specialty Coffee. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-dark transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-dark transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-dark transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
