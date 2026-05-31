import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Professional Barista",
    content: "The academy transformed my coffee career. The instructors are world-class and the curriculum is comprehensive. I'm now working at a top specialty café.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Coffee Shop Owner",
    content: "Their beans are exceptional. Our customers consistently rave about the quality. The partnership has elevated our café's reputation significantly.",
    rating: 5,
  },
  {
    name: "Emily Thompson",
    role: "Home Brewing Enthusiast",
    content: "The brew guides and interactive tools helped me master pour-over coffee at home. Now I can make café-quality coffee every morning.",
    rating: 5,
  },
  {
    name: "David Park",
    role: "Academy Graduate",
    content: "From zero to certified barista in 8 weeks. The hands-on training and supportive community made all the difference in my learning journey.",
    rating: 5,
  },
  {
    name: "Lisa Anderson",
    role: "Coffee Lover",
    content: "The coffee shop atmosphere is unmatched. It's my favorite place to work and enjoy exceptional specialty coffee. The staff truly cares about quality.",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Roasting Workshop Student",
    content: "Learning the art of coffee roasting was a dream come true. The instructors share their expertise generously and the facilities are top-notch.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 lg:py-32 bg-background-light">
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
            What Our Community Says
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Stories from coffee lovers, students, and professionals who are part of our ecosystem.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-3xl p-8 border border-border-subtle hover:shadow-xl transition-all duration-500 relative"
            >
              <div className="absolute top-8 right-8 opacity-10">
                <Quote className="w-16 h-16 text-coffee-red" />
              </div>

              <div className="flex items-center gap-1 mb-4 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent-gold text-accent-gold" />
                ))}
              </div>

              <p className="text-text-secondary leading-relaxed mb-6 relative z-10">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-soft-beige to-accent-gold rounded-full" />
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-text-secondary">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-br from-soft-beige to-warm-sand rounded-3xl p-8 lg:p-12 text-center"
        >
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">Share Your Coffee Story</h3>
          <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            We'd love to hear about your experience with Flavour Coffee. Your feedback helps us grow and serve you better.
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-coffee-red text-white rounded-xl font-semibold hover:bg-coffee-red/90 transition-colors"
          >
            Leave a Review
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
