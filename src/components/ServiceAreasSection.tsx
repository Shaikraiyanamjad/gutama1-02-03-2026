import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const areas = {
  Cities: ["Elizabeth", "Plainfield", "Rahway"],
  Town: ["Westfield"],
  Boroughs: ["Fanwood", "Garwood", "Kenilworth", "Mountainside", "New Providence", "Roselle", "Roselle Park"],
  Townships: ["Berkeley Heights", "Clark", "Cranford", "Hillside", "Linden", "Scotch Plains", "Springfield", "Union", "Winfield"],
};

const ServiceAreasSection = () => {
  return (
    <section id="areas" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary uppercase mb-4">
            Areas We Proudly Serve
          </h2>
          <p className="text-muted-foreground text-lg">Gutama Home Improvements, NJ</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {Object.entries(areas).map(([category, cities]) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-xl font-bold text-primary uppercase mb-4">{category}</h3>
              <ul className="space-y-2">
                {cities.map((city) => (
                  <li key={city} className="flex items-center gap-2 text-foreground">
                    <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm">{city}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="text-muted-foreground text-center max-w-3xl mx-auto text-sm leading-relaxed">
          We provide roofing and home restoration services throughout Gutama Home Improvements, NJ including Elizabeth, Plainfield, Rahway, Westfield, Linden, Cranford, and surrounding areas.
        </p>
      </div>
    </section>
  );
};

export default ServiceAreasSection;
