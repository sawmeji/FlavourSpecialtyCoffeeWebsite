import { motion } from "motion/react";
import { GraduationCap, Award, BookOpen, Users } from "lucide-react";

const courses = [
  {
    title: "Professional Barista Training",
    duration: "8 Weeks",
    level: "Beginner to Advanced",
    description:
      "Master espresso extraction, milk steaming, and latte art techniques.",
    icon: GraduationCap,
  },
  {
    title: "Coffee Roasting Fundamentals",
    duration: "4 Weeks",
    level: "Intermediate",
    description:
      "Learn the science and art of roasting specialty coffee beans.",
    icon: BookOpen,
  },
  {
    title: "Sensory & Cupping Skills",
    duration: "3 Weeks",
    level: "All Levels",
    description: "Develop your palate and coffee tasting expertise.",
    icon: Award,
  },
  {
    title: "Latte Art Mastery",
    duration: "2 Weeks",
    level: "Intermediate",
    description: "Create stunning latte art designs with precision and style.",
    icon: Users,
  },
];

export function AcademySection() {
  return (
    <section id="academy" className="py-24 lg:py-32 bg-background-light">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coffee-red/10 border border-coffee-red/20 mb-6">
            <GraduationCap className="w-4 h-4 text-coffee-red" />
            <span className="text-sm tracking-wide text-coffee-red font-medium">
              Coffee Academy
            </span>
          </div>
          <h2
            className="mb-6 tracking-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 700,
            }}
          >
            Master the Art of Coffee
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            World-class education from certified instructors. Build your coffee
            career with SCA-recognized certifications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-3xl p-8 border border-border-subtle hover:shadow-xl transition-all duration-500"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-coffee-red/10 rounded-2xl flex items-center justify-center">
                  <course.icon className="w-7 h-7 text-coffee-red" />
                </div>
                <div className="text-right">
                  <div className="text-sm text-text-secondary mb-1">
                    {course.duration}
                  </div>
                  <div className="text-xs px-3 py-1 bg-accent-gold/10 text-accent-gold rounded-full inline-block">
                    {course.level}
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-semibold mb-3">{course.title}</h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                {course.description}
              </p>

              <div className="flex items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-6 py-3 bg-coffee-red text-white rounded-xl hover:bg-coffee-red/90 transition-colors"
                >
                  Enroll Now
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 border-2 border-border-subtle rounded-xl hover:border-accent-gold transition-colors"
                >
                  Details
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-coffee-red to-coffee-red/80 rounded-3xl p-8 lg:p-12 text-dark"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                Get SCA Certified
              </h3>
              <p className="text-dark/90 text-lg mb-6">
                Our programs are aligned with Specialty Coffee Association (SCA)
                standards. Earn globally recognized certifications.
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white text-coffee-red rounded-xl font-semibold hover:bg-dark/90 transition-colors"
              >
                View Certification Programs
              </motion.button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-dark/80">Graduates</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-4xl font-bold mb-2">95%</div>
                <div className="text-dark/80">Pass Rate</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-4xl font-bold mb-2">15+</div>
                <div className="text-dark/80">Expert Instructors</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-4xl font-bold mb-2">12</div>
                <div className="text-dark/80">Courses</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
