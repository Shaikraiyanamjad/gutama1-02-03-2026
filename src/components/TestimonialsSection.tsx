import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  { name: "Maria G.", review: "They replaced our entire roof in two days. Professional, clean, and affordable. Highly recommend!" },
  { name: "John D.", review: "Best roofing company in Gutama Home Improvements. They showed up on time, did excellent work, and left no mess behind." },
  { name: "Robert S.", review: "Had our kitchen remodeled and it looks incredible. The crew was respectful and the quality is top-notch." },
  { name: "Sandra L.", review: "We got a free estimate and they beat every other quote. Fast, honest and very skilled workers." },
  { name: "Carlos M.", review: "They power washed our entire driveway and it looks brand new. Amazing results at a great price." },
];

const TestimonialsSection = () => {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-5xl font-bold text-primary uppercase mb-14"
        >
          What Our Customers Say
        </motion.h2>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-lg text-foreground italic mb-6">"{t.review}"</p>
              <p className="font-heading text-primary font-bold uppercase">{t.name}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => setIndex((index - 1 + testimonials.length) % testimonials.length)}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIndex((index + 1) % testimonials.length)}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
