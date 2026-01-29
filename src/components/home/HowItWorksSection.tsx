import { Search, Car, FileCheck, Key } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Search & Select",
    description: "Browse our wide collection and find the car that matches your needs and budget",
  },
  {
    icon: Car,
    step: "02",
    title: "Inspect & Test Drive",
    description: "Visit our showroom, inspect the car in person and take a test drive",
  },
  {
    icon: FileCheck,
    step: "03",
    title: "Documentation",
    description: "Quick and hassle-free paperwork with our expert team assistance",
  },
  {
    icon: Key,
    step: "04",
    title: "Drive Home",
    description: "Complete the payment and drive home your dream car the same day",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="section-padding bg-gradient-hero text-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Simple Process
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            How It Works
          </h2>
          <p className="text-white/70 mt-3 max-w-xl mx-auto">
            Buying your dream car is now simpler than ever with our streamlined 4-step process
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting Line - Desktop Only */}
          <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-0.5 bg-white/20" />
          
          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              {/* Step Number */}
              <div className="relative z-10 mx-auto w-32 h-32 rounded-full bg-white/10 flex items-center justify-center mb-6 backdrop-blur-sm border border-white/20">
                <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center">
                  <step.icon className="h-10 w-10 text-primary" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-sm">
                  {step.step}
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
