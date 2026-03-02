import { motion } from "framer-motion";
import imgRemodeling from "@/assets/service-remodeling.jpg";
import imgShingles from "@/assets/service-shingles.jpg";
import imgPainting from "@/assets/service-painting.jpg";
import imgComposition from "@/assets/service-composition.jpg";
import imgPowerWash from "@/assets/service-power-washing.jpg";
import imgFoam from "@/assets/service-foam-roofing.jpg";

const gallery = [
  { img: imgShingles, label: "Shingle Installation" },
  { img: imgRemodeling, label: "Kitchen Remodel" },
  { img: imgPainting, label: "Exterior Painting" },
  { img: imgComposition, label: "Composition Roof" },
  { img: imgPowerWash, label: "Power Washing" },
  { img: imgFoam, label: "Foam Roofing" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-5xl font-bold text-primary text-center uppercase mb-14"
        >
          Our Work
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gallery.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-lg aspect-[4/3] cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-colors duration-300 flex items-end">
                <span className="font-heading text-lg font-bold text-primary-foreground uppercase p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
