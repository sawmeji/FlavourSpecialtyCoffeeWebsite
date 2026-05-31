import { motion } from "motion/react";
import { Calendar, ArrowRight, Clock } from "lucide-react";

const articles = [
  {
    category: "Brewing Tips",
    title: "The Ultimate Guide to Pour-Over Coffee Mastery",
    excerpt: "Learn the techniques used by world champions to create the perfect pour-over coffee at home.",
    date: "May 15, 2026",
    readTime: "8 min read",
  },
  {
    category: "Coffee Culture",
    title: "Exploring the Third Wave Coffee Movement",
    excerpt: "How specialty coffee is transforming the way we think about, source, and enjoy our daily brew.",
    date: "May 12, 2026",
    readTime: "6 min read",
  },
  {
    category: "Origin Stories",
    title: "Journey to Ethiopian Coffee Farms",
    excerpt: "An immersive look at the birthplace of coffee and the farmers who cultivate these exceptional beans.",
    date: "May 10, 2026",
    readTime: "10 min read",
  },
  {
    category: "Education",
    title: "What Makes a Great Barista?",
    excerpt: "Skills, mindset, and passion: the essential qualities that define excellence in coffee craftsmanship.",
    date: "May 8, 2026",
    readTime: "7 min read",
  },
];

export function NewsSection() {
  return (
    <section id="journal" className="py-24 lg:py-32 bg-white">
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
            Coffee Journal
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Insights, stories, and knowledge from the world of specialty coffee.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {articles.map((article, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-3xl overflow-hidden border border-border-subtle hover:shadow-xl transition-all duration-500"
            >
              <div className="h-64 bg-gradient-to-br from-soft-beige via-warm-sand to-accent-gold relative overflow-hidden">
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500" />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium">
                    {article.category}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-4 text-sm text-text-secondary mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-semibold mb-3 group-hover:text-coffee-red transition-colors">
                  {article.title}
                </h3>
                <p className="text-text-secondary leading-relaxed mb-6">
                  {article.excerpt}
                </p>

                <motion.button
                  whileHover={{ x: 4 }}
                  className="text-coffee-red font-medium flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  Read Article
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-text-primary text-white rounded-2xl hover:bg-text-primary/90 transition-colors"
          >
            View All Articles
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
