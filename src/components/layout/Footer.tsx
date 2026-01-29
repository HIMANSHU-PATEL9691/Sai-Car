import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const quickLinks = [
    { name: "Buy Cars", path: "/cars" },
    { name: "Sell Your Car", path: "/sell-car" },
    { name: "EMI Calculator", path: "/emi-calculator" },
    { name: "Compare Cars", path: "/compare" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const carBrands = [
    "Maruti Suzuki",
    "Hyundai",
    "Tata",
    "Mahindra",
    "Honda",
    "Toyota",
    "Kia",
    "Volkswagen",
  ];

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container-custom section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <img src={logo} alt="Shri Sai Cars" className="h-16 w-auto brightness-0 invert" />
            <p className="text-background/70 text-sm leading-relaxed">
              Shri Sai Cars is your trusted destination for quality pre-owned and new cars. 
              With years of experience, we provide the best deals with complete transparency.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/919876543210"
                className="p-2 rounded-full bg-background/10 hover:bg-green-600 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-background/70 hover:text-secondary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Brands */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Popular Brands</h4>
            <ul className="space-y-2">
              {carBrands.map((brand) => (
                <li key={brand}>
                  <Link
                    to={`/cars?brand=${encodeURIComponent(brand)}`}
                    className="text-background/70 hover:text-secondary transition-colors text-sm"
                  >
                    {brand}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-start gap-3 text-background/70 hover:text-secondary transition-colors text-sm"
                >
                  <Phone className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>+91 98765 43210<br />+91 98765 43211</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@shrisaicars.com"
                  className="flex items-start gap-3 text-background/70 hover:text-secondary transition-colors text-sm"
                >
                  <Mail className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>info@shrisaicars.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-background/70 text-sm">
                  <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>
                    Shri Sai Cars, Main Road,<br />
                    Near Bus Stand, Mumbai,<br />
                    Maharashtra - 400001
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container-custom py-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/60">
          <p>© {new Date().getFullYear()} Shri Sai Cars. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-background transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-background transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
