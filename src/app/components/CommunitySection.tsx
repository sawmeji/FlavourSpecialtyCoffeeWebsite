import { motion } from "motion/react";
import { Instagram, Heart, MessageCircle } from "lucide-react";

const communityPosts = [
  {
    likes: 234,
    comments: 18,
    caption: "Perfect latte art from our morning class",
  },
  {
    likes: 189,
    comments: 12,
    caption: "Ethiopian Yirgacheffe cupping session",
  },
  {
    likes: 312,
    comments: 25,
    caption: "Sunset coffee at our rooftop café",
  },
  {
    likes: 267,
    comments: 21,
    caption: "Fresh roasted beans ready to go",
  },
  {
    likes: 198,
    comments: 15,
    caption: "Advanced brewing workshop moments",
  },
  {
    likes: 245,
    comments: 19,
    caption: "Community coffee tasting event",
  },
];

export function CommunitySection() {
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-6">
            <Instagram className="w-4 h-4 text-purple-600" />
            <span className="text-sm tracking-wide text-purple-600 font-medium">@flavourcoffee</span>
          </div>
          <h2
            className="mb-6 tracking-tight"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 700,
            }}
          >
            Coffee Community
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Join our vibrant community of coffee lovers, baristas, and enthusiasts from around the world.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 mb-12">
          {communityPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className="w-full h-full bg-gradient-to-br from-soft-beige via-warm-sand to-accent-gold" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <p className="text-sm mb-3 line-clamp-2">{post.caption}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.comments}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <Instagram className="w-5 h-5 text-white" />
              </div>
            </motion.div>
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
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all inline-flex items-center gap-3"
          >
            <Instagram className="w-5 h-5" />
            Follow Us on Instagram
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
