import { motion } from "motion/react";
import { ShoppingCart, Star } from "lucide-react";

interface ProductCardProps {
  name: string;
  origin: string;
  roast: string;
  price: number;
  flavorNotes: string[];
  rating: number;
  image?: string;
}

export function ProductCard({
  name,
  image,
  origin,
  roast,
  price,
  flavorNotes,
  rating,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      className="group bg-white rounded-3xl overflow-hidden border border-border-subtle hover:shadow-2xl hover:shadow-black/5 transition-all duration-500"
    >
      <div className="relative h-80 bg-gradient-to-br from-soft-beige via-warm-sand to-accent-gold overflow-hidden">
        <motion.div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500" />
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
          {roast}
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4">
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-accent-gold text-accent-gold" : "text-gray-300"}`}
                />
              ))}
              <span className="ml-2 text-sm text-text-secondary">{rating}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-semibold mb-1">{name}</h3>
          <p className="text-text-secondary text-sm">{origin}</p>
        </div>

        <div className="mb-4">
          <p className="text-sm text-text-secondary mb-2">Flavor Notes:</p>
          <div className="flex flex-wrap gap-2">
            {flavorNotes.map((note) => (
              <span
                key={note}
                className="px-3 py-1 bg-background-light rounded-full text-xs text-text-secondary"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
          <div>
            <span className="text-2xl font-bold">${price}</span>
            <span className="text-text-secondary text-sm ml-1">/ 250g</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 bg-coffee-red text-white rounded-xl hover:bg-coffee-red/90 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
