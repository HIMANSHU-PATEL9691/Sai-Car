import { Link } from "react-router-dom";
import { Car, Wrench, RefreshCcw, FileText, Banknote, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Car,
    title: "Buy Cars",
    description: "Wide range of verified pre-owned and new cars at best prices",
    link: "/cars",
    cta: "Browse Cars",
  },
  {
    icon: RefreshCcw,
    title: "Sell Your Car",
    description: "Get the best price for your car with instant valuation",
    link: "/sell-car",
    cta: "Sell Now",
  },
  {
    icon: Banknote,
    title: "Car Finance",
    description: "Easy EMI options with tie-ups from leading banks",
    link: "/emi-calculator",
    cta: "Calculate EMI",
  },
  {
    icon: FileText,
    title: "RC Transfer",
    description: "Complete documentation and RC transfer assistance",
    link: "/contact",
    cta: "Know More",
  },
  {
    icon: Shield,
    title: "Car Insurance",
    description: "Comprehensive insurance solutions for your vehicle",
    link: "/contact",
    cta: "Get Quote",
  },
  {
    icon: Wrench,
    title: "Car Service",
    description: "Expert maintenance and repair services for all brands",
    link: "/contact",
    cta: "Book Service",
  },
];

const ServicesSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
            Complete Car Solutions
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            From buying to selling, financing to servicing - we provide end-to-end 
            solutions for all your automotive needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-xl bg-card border border-border overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Background Accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-4 text-white shadow-lg">
                  <service.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>
                <Button asChild variant="link" className="p-0 h-auto text-primary">
                  <Link to={service.link}>
                    {service.cta} →
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
