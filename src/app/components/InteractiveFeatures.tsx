import { motion } from "motion/react";
import { Sparkles, Calculator, Heart, BookOpen } from "lucide-react";
import { useState } from "react";

export function InteractiveFeatures() {
  const [selectedFlavor, setSelectedFlavor] = useState<string | null>(null);

  const flavorProfiles = [
    { name: "Fruity", color: "from-red-400 to-pink-400" },
    { name: "Floral", color: "from-purple-400 to-pink-400" },
    { name: "Nutty", color: "from-amber-400 to-orange-400" },
    { name: "Chocolate", color: "from-amber-600 to-amber-800" },
    { name: "Spicy", color: "from-orange-500 to-red-500" },
    { name: "Caramel", color: "from-yellow-600 to-amber-600" },
  ];

  return (
    <section className="py-24 lg:py-32 bg-white">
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
            Interactive Coffee Tools
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Discover your perfect coffee match with our AI-powered tools and calculators.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-soft-beige to-warm-sand rounded-3xl p-8 lg:p-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-coffee-red" />
              </div>
              <h3 className="text-2xl font-semibold">AI Coffee Finder</h3>
            </div>
            <p className="text-text-secondary mb-8 leading-relaxed">
              Answer a few questions and let our AI recommend the perfect coffee based on your taste preferences.
            </p>

            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-medium mb-3">Select Your Flavor Preference:</label>
                <div className="grid grid-cols-3 gap-3">
                  {flavorProfiles.map((flavor) => (
                    <motion.button
                      key={flavor.name}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedFlavor(flavor.name)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        selectedFlavor === flavor.name
                          ? 'border-coffee-red bg-white'
                          : 'border-white/50 bg-white/50 hover:border-white'
                      }`}
                    >
                      <div className={`h-12 rounded-lg bg-gradient-to-br ${flavor.color} mb-2`} />
                      <div className="text-sm font-medium">{flavor.name}</div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-6 py-4 bg-coffee-red text-white rounded-xl font-semibold hover:bg-coffee-red/90 transition-colors"
            >
              Find My Perfect Coffee
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-accent-gold/20 to-accent-gold/10 rounded-3xl p-8 lg:p-12 border border-accent-gold/30"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Calculator className="w-6 h-6 text-accent-gold" />
              </div>
              <h3 className="text-2xl font-semibold">Brew Calculator</h3>
            </div>
            <p className="text-text-secondary mb-8 leading-relaxed">
              Perfect your brew ratio every time. Calculate the ideal coffee-to-water ratio for any brewing method.
            </p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Coffee Amount (g)</label>
                <input
                  type="number"
                  placeholder="18"
                  className="w-full px-4 py-3 bg-white rounded-xl border-2 border-border-subtle focus:border-accent-gold outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Brew Method</label>
                <select className="w-full px-4 py-3 bg-white rounded-xl border-2 border-border-subtle focus:border-accent-gold outline-none transition-colors">
                  <option>Espresso (1:2)</option>
                  <option>Pour Over (1:15)</option>
                  <option>French Press (1:12)</option>
                  <option>AeroPress (1:14)</option>
                </select>
              </div>
              <div className="bg-white rounded-xl p-6 border-2 border-accent-gold/30">
                <div className="text-sm text-text-secondary mb-1">Recommended Water</div>
                <div className="text-3xl font-bold text-accent-gold">36 ml</div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="bg-background-light rounded-2xl p-6 border border-border-subtle"
          >
            <div className="w-12 h-12 bg-coffee-red/10 rounded-xl flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-coffee-red" />
            </div>
            <h4 className="text-xl font-semibold mb-2">Flavor Matcher</h4>
            <p className="text-text-secondary text-sm mb-4">
              Find coffees that pair perfectly with your favorite foods.
            </p>
            <button className="text-coffee-red text-sm font-medium hover:underline">
              Try Now →
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="bg-background-light rounded-2xl p-6 border border-border-subtle"
          >
            <div className="w-12 h-12 bg-accent-gold/10 rounded-xl flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-accent-gold" />
            </div>
            <h4 className="text-xl font-semibold mb-2">Coffee Journal</h4>
            <p className="text-text-secondary text-sm mb-4">
              Track your brewing experiments and tasting notes.
            </p>
            <button className="text-accent-gold text-sm font-medium hover:underline">
              Start Journaling →
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="bg-background-light rounded-2xl p-6 border border-border-subtle"
          >
            <div className="w-12 h-12 bg-text-primary/10 rounded-xl flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-text-primary" />
            </div>
            <h4 className="text-xl font-semibold mb-2">Roast Comparison</h4>
            <p className="text-text-secondary text-sm mb-4">
              Compare different roast levels and find your favorite.
            </p>
            <button className="text-text-primary text-sm font-medium hover:underline">
              Compare Now →
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
