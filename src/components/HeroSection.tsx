import { motion } from "framer-motion";
import { Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-roofing.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Professional roofing workers installing shingles at sunset" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center py-32">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground uppercase leading-tight mb-6"
        >
          Reliable Roofing & Home Restoration You Can Trust
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-10 font-body"
        >
          Proudly Serving Gutama Home Improvements, NJ with Quality, Honesty & Pride.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-6 font-heading uppercase tracking-wide" asChild>
            <a href="tel:+19085551234" className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </Button>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 font-heading uppercase tracking-wide" asChild>
            <a href="#contact" className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Get Free Estimate
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
