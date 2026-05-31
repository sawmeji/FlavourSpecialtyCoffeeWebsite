import { motion } from "motion/react";
import { ProductCard } from "./ProductCard";
import { Filter } from "lucide-react";

const coffeeProducts = [
  {
    name: "Ethiopian Yirgacheffe",
    image: "/src/imports/BeanProduct.png",
    origin: "Ethiopia, Yirgacheffe",
    roast: "Light Roast",
    price: 24,
    flavorNotes: ["Floral", "Citrus", "Bergamot"],
    rating: 4.8,
  },
  {
    name: "Colombian Supremo",
    image: "/src/imports/BeanProduct.png",
    origin: "Colombia, Huila",
    roast: "Medium Roast",
    price: 22,
    flavorNotes: ["Caramel", "Nuts", "Chocolate"],
    rating: 4.7,
  },
  {
    name: "Brazilian Santos",
    image: "/src/imports/BeanProduct.png",
    origin: "Brazil, Minas Gerais",
    roast: "Dark Roast",
    price: 20,
    flavorNotes: ["Cocoa", "Nutty", "Smooth"],
    rating: 4.6,
  },
  {
    name: "Kenya AA",
    image: "/src/imports/BeanProduct.png",
    origin: "Kenya, Nyeri",
    roast: "Medium Roast",
    price: 26,
    flavorNotes: ["Blackcurrant", "Wine", "Bright"],
    rating: 4.9,
  },
  {
    name: "Myanmar Golden",
    image: "/src/imports/BeanProduct.png",
    origin: "Myanmar, Shan State",
    roast: "Light Roast",
    price: 28,
    flavorNotes: ["Honey", "Jasmine", "Peach"],
    rating: 4.8,
  },
  {
    name: "Sumatra Mandheling",
    image: "/src/imports/BeanProduct.png",
    origin: "Indonesia, Sumatra",
    roast: "Dark Roast",
    price: 23,
    flavorNotes: ["Earthy", "Herbal", "Full-bodied"],
    rating: 4.5,
  },
];

export function CoffeeBeansSection() {
  return (
    <section id="coffee-beans" className="py-24 lg:py-32 bg-background-light">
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
            Rio Grande Coffee Roasters
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Hand-selected specialty beans from the world's finest coffee
            regions. Roasted to perfection.
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap gap-3">
            {["All", "Light Roast", "Medium Roast", "Dark Roast"].map(
              (filter) => (
                <motion.button
                  key={filter}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-xl border-2 transition-all duration-300 ${
                    filter === "All"
                      ? "bg-coffee-red text-dark border-coffee-red"
                      : "bg-white text-text-secondary border-border-subtle hover:border-accent-gold"
                  }`}
                >
                  {filter}
                </motion.button>
              ),
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-6 py-3 bg-white rounded-xl border-2 border-border-subtle hover:border-accent-gold transition-all"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </motion.button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coffeeProducts.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-text-primary text-white rounded-2xl hover:bg-text-primary/90 transition-colors"
          >
            View All Coffees
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
