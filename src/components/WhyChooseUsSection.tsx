import { motion } from "framer-motion";
import { Shield, FileCheck, DollarSign, Clock, Users, Gem } from "lucide-react";

const reasons = [
  { icon: Shield, title: "Licensed & Insured", desc: "Fully licensed and insured for your peace of mind." },
  { icon: FileCheck, title: "Free Estimates", desc: "No-obligation estimates on all projects." },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Competitive rates without sacrificing quality." },
  { icon: Clock, title: "Fast & Reliable", desc: "On-time project completion you can count on." },
  { icon: Users, title: "Experienced Crew", desc: "Skilled professionals with years of experience." },
  { icon: Gem, title: "Quality Materials", desc: "We use only top-grade materials on every job." },
];

const WhyChooseUsSection = () => {
  return (
    <section id="why-us" className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-5xl font-bold text-center uppercase mb-14"
        >
          Why Choose Us
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                <r.icon className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase mb-2">{r.title}</h3>
              <p className="text-primary-foreground/80 text-sm">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
