import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTABanner = () => {
  return (
    <section className="py-16 bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-5xl font-bold uppercase mb-4"
        >
          Need Roofing or Home Restoration?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl mb-8 font-body"
        >
          Call Today for a FREE Estimate!
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-xl px-10 py-7 font-heading uppercase tracking-wide"
            asChild
          >
            <a href="tel:+19085551234" className="flex items-center gap-3">
              <Phone className="w-6 h-6" />
              (908) 555-1234
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
