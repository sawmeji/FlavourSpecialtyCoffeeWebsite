import { motion } from "motion/react";
import { ArrowRight, Coffee } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background-light via-soft-beige/30 to-warm-sand/20">
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #111111 1px, transparent 0)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 py-32 lg:py-48">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.6, 0.05, 0.01, 0.9],
            }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-border-subtle mb-8"
            >
              <Coffee className="w-4 h-4 text-coffee-red" />
              <span className="text-sm tracking-wide text-text-secondary">
                Specialty Coffee Ecosystem
              </span>
            </motion.div>

            <h1
              className="mb-8 leading-[0.9] tracking-tight"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3.5rem, 8vw, 7.5rem)",
                fontWeight: 900,
              }}
            >
              Where Coffee
              <br />
              Becomes
              <br />
              <span className="text-coffee-red">Art</span>
            </h1>

            <p className="text-lg lg:text-xl text-text-secondary mb-12 leading-relaxed max-w-xl">
              A premium coffee ecosystem blending luxury café culture, specialty
              beans, and world-class barista education into one immersive
              experience.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group px-8 py-4 bg-coffee-red text-text-primary rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg shadow-coffee-red/20 hover:shadow-xl hover:shadow-coffee-red/30"
              >
                <span className="font-medium">Shop Coffee Beans</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white text-text-primary rounded-2xl border-2 border-border-subtle hover:border-accent-gold transition-all duration-300"
              >
                <span className="font-medium">Explore Academy</span>
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{
              duration: 1.2,
              delay: 0.4,
              ease: [0.6, 0.05, 0.01, 0.9],
            }}
            className="relative"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotateZ: [0, 2, 0, -2, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative rounded-[2rem] overflow-hidden shadow-2xl"
            >
              <img
                src="/src/imports/Flavor_Logo.png"
                alt="Flavour Coffee"
                className="w-full h-auto object-cover rounded-[2rem]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>

            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -inset-8 bg-gradient-to-r from-coffee-red/20 to-accent-gold/20 blur-3xl -z-10 rounded-full"
            />
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-text-secondary/30 flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 bg-text-secondary/50 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
