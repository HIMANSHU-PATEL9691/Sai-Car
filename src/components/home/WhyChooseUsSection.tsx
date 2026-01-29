import { Shield, ThumbsUp, Award, Clock, Banknote, Headphones } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Verified Cars",
    description: "Every car undergoes 200+ point inspection before listing",
  },
  {
    icon: ThumbsUp,
    title: "Best Prices",
    description: "Competitive pricing with complete transparency, no hidden charges",
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "All cars come with quality certification and guarantee",
  },
  {
    icon: Clock,
    title: "Quick Process",
    description: "Simple and fast documentation, drive home same day",
  },
  {
    icon: Banknote,
    title: "Easy Finance",
    description: "Tie-ups with leading banks for hassle-free car loans",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Dedicated customer support for all your queries",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
            The Shri Sai Cars Advantage
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            We're committed to providing you with the best car buying experience with trust, 
            transparency, and exceptional service.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <feature.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
