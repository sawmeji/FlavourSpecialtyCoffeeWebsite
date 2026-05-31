import { motion } from "motion/react";
import { Coffee, Timer, Thermometer, Droplets } from "lucide-react";

const brewMethods = [
  {
    name: "V60",
    time: "2:30 - 3:00",
    temp: "92-96°C",
    ratio: "1:15",
    grind: "Medium-Fine",
    icon: Coffee,
  },
  {
    name: "Espresso",
    time: "25-30s",
    temp: "93-95°C",
    ratio: "1:2",
    grind: "Fine",
    icon: Coffee,
  },
  {
    name: "AeroPress",
    time: "1:30 - 2:00",
    temp: "80-85°C",
    ratio: "1:14",
    grind: "Fine-Medium",
    icon: Coffee,
  },
  {
    name: "French Press",
    time: "4:00",
    temp: "93-96°C",
    ratio: "1:12",
    grind: "Coarse",
    icon: Coffee,
  },
  {
    name: "Cold Brew",
    time: "12-24h",
    temp: "Room Temp",
    ratio: "1:8",
    grind: "Extra Coarse",
    icon: Droplets,
  },
];

export function BrewGuide() {
  return (
    <section id="brew-guide" className="py-24 lg:py-32 bg-background-light">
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
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 700,
            }}
          >
            Brew Guides
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Master every brewing method with our step-by-step visual guides.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {brewMethods.map((method, index) => (
            <motion.div
              key={method.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-3xl p-8 border border-border-subtle hover:shadow-xl transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-coffee-red to-coffee-red/80 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <method.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-semibold mb-6">{method.name}</h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-background-light rounded-xl flex items-center justify-center">
                    <Timer className="w-5 h-5 text-text-secondary" />
                  </div>
                  <div>
                    <div className="text-xs text-text-secondary">Brew Time</div>
                    <div className="font-semibold">{method.time}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-background-light rounded-xl flex items-center justify-center">
                    <Thermometer className="w-5 h-5 text-text-secondary" />
                  </div>
                  <div>
                    <div className="text-xs text-text-secondary">Temperature</div>
                    <div className="font-semibold">{method.temp}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-background-light rounded-xl flex items-center justify-center">
                    <Droplets className="w-5 h-5 text-text-secondary" />
                  </div>
                  <div>
                    <div className="text-xs text-text-secondary">Coffee:Water Ratio</div>
                    <div className="font-semibold">{method.ratio}</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border-subtle">
                  <div className="text-xs text-text-secondary mb-1">Grind Size</div>
                  <div className="font-semibold">{method.grind}</div>
                </div>
              </div>

              <motion.button
                whileHover={{ x: 4 }}
                className="mt-6 text-coffee-red font-medium flex items-center gap-2 group-hover:gap-3 transition-all"
              >
                View Full Guide →
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-coffee-red to-coffee-red/90 rounded-3xl p-8 lg:p-12 text-white overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h3 className="text-3xl lg:text-4xl font-bold mb-4">
              Download Our Complete Brew Guide
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl">
              Get our comprehensive PDF guide with detailed recipes, troubleshooting tips, and professional techniques for all brewing methods.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white text-coffee-red rounded-xl font-semibold hover:bg-white/90 transition-colors"
              >
                Download Free Guide
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
              >
                Watch Video Tutorials
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
