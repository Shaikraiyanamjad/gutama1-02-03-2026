import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-14">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl font-bold uppercase mb-4">Gutama Home Improvements Roofing</h3>
            <p className="text-background/70 text-sm leading-relaxed">
              Proudly serving Gutama Home Improvements, NJ with quality roofing and home restoration services.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold uppercase mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>Roofing Installation</li>
              <li>General Remodeling</li>
              <li>Interior & Exterior Painting</li>
              <li>Power Washing</li>
              <li>Yard Services</li>
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4 className="font-heading text-lg font-bold uppercase mb-4">Service Areas</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>Elizabeth</li>
              <li>Plainfield</li>
              <li>Cranford</li>
              <li>Westfield</li>
              <li>Union</li>
              <li>Linden</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-bold uppercase mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+19733424134" className="hover:text-background transition-colors">973 342 4134</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@gutamahomeimprovements</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Gutama Home Improvements, NJ</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-6 text-center text-sm text-background/50">
          <p>© {new Date().getFullYear()} Gutama Home Improvements Roofing & Home Restoration. All rights reserved.</p>
          <p className="mt-1">Proudly Serving Gutama Home Improvements, NJ</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
