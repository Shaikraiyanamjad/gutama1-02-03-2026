import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

import imgRemodeling from "@/assets/service-remodeling.jpg";
import imgPainting from "@/assets/service-painting.jpg";
import imgFoam from "@/assets/service-foam-roofing.jpg";
import imgShingles from "@/assets/service-shingles.jpg";
import imgTorch from "@/assets/service-torch-down.jpg";
import imgTar from "@/assets/service-tar-gravel.jpg";
import imgBitumen from "@/assets/service-bitumen.jpg";
import imgSunTunnel from "@/assets/service-sun-tunnel.jpg";
import imgComposition from "@/assets/service-composition.jpg";
import imgPowerWash from "@/assets/service-power-washing.jpg";
import imgYard from "@/assets/service-yard.jpg";

const services = [
  { title: "General Remodeling", desc: "Complete kitchen, bathroom and home remodeling with expert craftsmanship.", img: imgRemodeling },
  { title: "Interior & Exterior Painting", desc: "Professional painting services to transform your home inside and out.", img: imgPainting },
  { title: "Flat Foam Roofing", desc: "Durable spray foam roofing for flat and low-slope commercial roofs.", img: imgFoam },
  { title: "Shingles Installation", desc: "Expert asphalt shingle installation for long-lasting roof protection.", img: imgShingles },
  { title: "Torch Down Roofing", desc: "Heat-applied membrane roofing for superior waterproofing.", img: imgTorch },
  { title: "Tar & Gravel Roofing", desc: "Traditional built-up roofing systems for flat commercial roofs.", img: imgTar },
  { title: "Modified Bitumen Roofing", desc: "Reinforced roofing membranes for maximum durability and flexibility.", img: imgBitumen },
  { title: "Sun Tunnels Installation", desc: "Bring natural light into dark rooms with tubular skylight systems.", img: imgSunTunnel },
  { title: "Residential Composition Shingles", desc: "Architectural shingles that combine beauty with weather resistance.", img: imgComposition },
  { title: "Power Washing", desc: "Restore driveways, siding and decks with professional pressure washing.", img: imgPowerWash },
  { title: "General Yard Services", desc: "Lawn care, landscaping and property maintenance you can rely on.", img: imgYard },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary uppercase mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From roofing to remodeling, we deliver quality results on every project.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="overflow-hidden h-52">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-xl font-bold text-primary uppercase mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.desc}
                </p>
                <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90 font-heading uppercase tracking-wide" asChild>
                  <a href="#contact">Get Free Estimate</a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
