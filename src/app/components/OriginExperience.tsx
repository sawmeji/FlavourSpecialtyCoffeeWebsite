import { motion } from "motion/react";
import { MapPin, Users, Mountain } from "lucide-react";

const origins = [
  {
    name: "Ethiopia",
    region: "Yirgacheffe",
    description: "The birthplace of coffee. Floral, bright, and complex.",
    color: "from-amber-100 to-amber-200",
    icon: Mountain,
  },
  {
    name: "Colombia",
    region: "Huila",
    description: "Balanced sweetness with nutty chocolate notes.",
    color: "from-emerald-100 to-emerald-200",
    icon: Mountain,
  },
  {
    name: "Brazil",
    region: "Minas Gerais",
    description: "Rich, full-bodied with low acidity.",
    color: "from-yellow-100 to-yellow-200",
    icon: Mountain,
  },
  {
    name: "Myanmar",
    region: "Shan State",
    description: "Delicate, honey-sweet with floral aromatics.",
    color: "from-rose-100 to-rose-200",
    icon: Mountain,
  },
  {
    name: "Kenya",
    region: "Nyeri",
    description: "Wine-like acidity with blackcurrant sweetness.",
    color: "from-red-100 to-red-200",
    icon: Mountain,
  },
];

export function OriginExperience() {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%">
          <pattern id="origin-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="50" cy="50" r="1" fill="#111111" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#origin-pattern)" />
        </svg>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10">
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
            Coffee Origins
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Journey through the world's most celebrated coffee regions. Each origin tells a unique story.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {origins.map((origin, index) => (
            <motion.div
              key={origin.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-white rounded-3xl overflow-hidden border border-border-subtle hover:shadow-2xl transition-all duration-500"
            >
              <div className={`h-48 bg-gradient-to-br ${origin.color} relative overflow-hidden`}>
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 bg-white/20"
                />
                <div className="absolute bottom-4 right-4">
                  <origin.icon className="w-16 h-16 text-white/30" />
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-text-secondary text-sm mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>{origin.region}</span>
                </div>
                <h3 className="text-2xl font-semibold mb-3">{origin.name}</h3>
                <p className="text-text-secondary leading-relaxed">
                  {origin.description}
                </p>
                <motion.button
                  whileHover={{ x: 4 }}
                  className="mt-4 text-coffee-red font-medium flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  Explore Region →
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-br from-soft-beige to-warm-sand rounded-3xl p-8 lg:p-12"
        >
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-coffee-red" />
              </div>
              <h4 className="text-3xl font-bold mb-2">50+</h4>
              <p className="text-text-secondary">Partner Farmers</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mountain className="w-8 h-8 text-accent-gold" />
              </div>
              <h4 className="text-3xl font-bold mb-2">15+</h4>
              <p className="text-text-secondary">Coffee Regions</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-text-primary" />
              </div>
              <h4 className="text-3xl font-bold mb-2">8</h4>
              <p className="text-text-secondary">Countries</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
