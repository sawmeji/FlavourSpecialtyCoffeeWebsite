import { motion } from "motion/react";
import { Award, Coffee, BookOpen, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const trainers = [
  {
    name: "Maria Santos",
    title: "Head Instructor & Master Barista",
    certifications: [
      "SCA Master Barista",
      "Q Grader",
      "Coffee Roasting Professional",
    ],
    specialization: "Espresso & Latte Art",
    experience: "15+ years",
    bio: "World Barista Championship finalist with expertise in specialty coffee preparation and sensory analysis.",
    rating: 4.9,
    students: 350,
  },
  {
    name: "James Chen",
    title: "Coffee Roasting Expert",
    certifications: ["SCA Roasting Professional", "Coffee Quality Institute"],
    specialization: "Roasting & Bean Science",
    experience: "12+ years",
    bio: "Former head roaster at award-winning micro-roasteries, specializing in light to medium roast profiles.",
    rating: 4.8,
    students: 280,
  },
  {
    name: "Sofia Rodriguez",
    title: "Sensory Skills Specialist",
    certifications: [
      "Q Grader",
      "SCA Sensory Professional",
      "Coffee Cupping Judge",
    ],
    specialization: "Cupping & Quality Control",
    experience: "10+ years",
    bio: "International coffee competition judge with deep knowledge of flavor profiling and quality assessment.",
    rating: 4.9,
    students: 220,
  },
  {
    name: "David Kim",
    title: "Barista Trainer & Consultant",
    certifications: ["SCA Authorized Trainer", "Barista Guild Member"],
    specialization: "Espresso Techniques",
    experience: "8+ years",
    bio: "Passionate educator helping aspiring baristas master extraction science and workflow efficiency.",
    rating: 4.7,
    students: 190,
  },
];

export function TrainerProfiles() {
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-gold/10 border border-accent-gold/20 mb-6">
            <Award className="w-4 h-4 text-accent-gold" />
            <span className="text-sm tracking-wide text-accent-gold font-medium">
              Expert Instructors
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
            Meet Our Master Trainers
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Learn from world-class coffee professionals with decades of combined
            experience and international certifications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-background-light rounded-3xl overflow-hidden border border-border-subtle hover:shadow-xl transition-all duration-500 group"
            >
              <div className="relative h-80 bg-gradient-to-br from-coffee-red/20 to-accent-gold/20 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-gradient-to-br from-coffee-red to-coffee-red/80 flex items-center justify-center text-white text-6xl font-bold shadow-2xl">
                    {trainer.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                  <Star className="w-4 h-4 text-accent-gold fill-accent-gold" />
                  <span className="font-semibold">{trainer.rating}</span>
                </div>
              </div>

              <div className="p-8">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold mb-1">{trainer.name}</h3>
                  <p className="text-coffee-red font-medium">{trainer.title}</p>
                </div>

                <p className="text-text-secondary mb-6 leading-relaxed">
                  {trainer.bio}
                </p>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-coffee-red/10 rounded-xl flex items-center justify-center">
                      <Coffee className="w-5 h-5 text-coffee-red" />
                    </div>
                    <div>
                      <div className="text-sm text-text-secondary">
                        Specialization
                      </div>
                      <div className="font-semibold">
                        {trainer.specialization}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent-gold/10 rounded-xl flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-accent-gold" />
                    </div>
                    <div>
                      <div className="text-sm text-text-secondary">
                        Experience
                      </div>
                      <div className="font-semibold">{trainer.experience}</div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-sm text-text-secondary mb-2">
                    Certifications
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {trainer.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="px-3 py-1 bg-white border border-border-subtle rounded-full text-sm"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-border-subtle">
                  <div className="text-sm text-text-secondary">
                    <span className="font-semibold text-text-primary">
                      {trainer.students}+
                    </span>{" "}
                    students trained
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-2 bg-coffee-red text-white rounded-xl hover:bg-coffee-red/90 transition-colors"
                  >
                    View Profile
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-text-secondary mb-6">
            All instructors are SCA certified with extensive industry experience
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 border-2 border-coffee-red text-coffee-red rounded-xl font-semibold hover:bg-coffee-red hover:text-white transition-all"
          >
            Meet All Instructors
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
