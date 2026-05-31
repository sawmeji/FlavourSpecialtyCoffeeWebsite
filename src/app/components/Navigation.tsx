import { motion } from "motion/react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
      className="fixed top-0 left-0 right-0 z-50 bg-background-light/80 backdrop-blur-xl border-b border-border-subtle"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-6">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3"
          >
            <img
              src="/src/imports/Flavor_Logo.png"
              alt="Flavour Specialty Coffee"
              className="h-12 w-12 object-contain"
            />
            <span
              className="text-xl tracking-tight"
              style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
            >
              Flavour Specialty Coffee
            </span>
          </motion.div>

          <div className="hidden lg:flex items-center gap-12">
            {[
              "Coffee Shop",
              "Coffee Beans",
              "Academy",
              "Brew Guide",
              "Journal",
            ].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                whileHover={{ y: -2 }}
                className="text-sm tracking-wide text-text-secondary hover:text-text-primary transition-colors duration-300"
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            {/* <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-coffee-red text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                0
              </span>
            </motion.button> */}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden pt-6 pb-4 flex flex-col gap-4"
          >
            {[
              "Coffee Shop",
              "Coffee Beans",
              "Academy",
              "Brew Guide",
              "Journal",
            ].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-base text-text-secondary hover:text-text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
