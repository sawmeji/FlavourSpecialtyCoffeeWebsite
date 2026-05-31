import { motion } from "motion/react";
import { Clock, MapPin, Calendar } from "lucide-react";

export function CoffeeShopSection() {
  return (
    <section id="coffee-shop" className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2
            className="mb-6 tracking-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 700,
            }}
          >
            Our Coffee Shop
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            A sanctuary for coffee lovers. Experience specialty coffee in a
            minimalist, immersive atmosphere.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-3xl overflow-hidden group"
          >
            <img
              src="/src/imports/shop_decor.png"
              alt="Interior Design"
              className="w-full h-full object-cover"
            />

            <div className="w-full h-full bg-gradient-to-br from-warm-sand to-accent-gold" />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-all duration-500" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6">
                <h3 className="text-2xl font-semibold mb-2">Interior Design</h3>
                <p className="text-text-secondary">
                  Minimalist Japanese-Scandinavian aesthetics
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-3xl overflow-hidden group"
          >
            <img
              src="/src/imports/sig_drinks.png"
              alt="Signature Drinks"
              className="w-full h-full object-cover"
            />
            <div className="w-full h-full bg-gradient-to-br from-warm-sand to-accent-gold" />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-all duration-500" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6">
                <h3 className="text-2xl font-semibold mb-2">
                  Signature Drinks
                </h3>
                <p className="text-text-secondary">
                  Crafted by award-winning baristas
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-background-light rounded-2xl p-8 border border-border-subtle"
          >
            <div className="w-12 h-12 bg-coffee-red/10 rounded-xl flex items-center justify-center mb-6">
              <Clock className="w-6 h-6 text-coffee-red" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Opening Hours</h4>
            <div className="space-y-2 text-text-secondary">
              <p>Mon - Fri: 7:00 AM - 9:00 PM</p>
              <p>Sat - Sun: 8:00 AM - 10:00 PM</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-background-light rounded-2xl p-8 border border-border-subtle"
          >
            <div className="w-12 h-12 bg-accent-gold/10 rounded-xl flex items-center justify-center mb-6">
              <MapPin className="w-6 h-6 text-accent-gold" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Locations</h4>
            <div className="space-y-2 text-text-secondary">
              <p>Downtown: 123 Coffee Street</p>
              <p>Uptown: 456 Brew Avenue</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-background-light rounded-2xl p-8 border border-border-subtle"
          >
            <div className="w-12 h-12 bg-soft-beige rounded-xl flex items-center justify-center mb-6">
              <Calendar className="w-6 h-6 text-text-primary" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Reservations</h4>
            <p className="text-text-secondary mb-4">
              Book your table in advance
            </p>
            <button className="text-coffee-red hover:underline font-medium">
              Reserve Now →
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
