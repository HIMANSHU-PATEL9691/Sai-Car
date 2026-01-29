import { Award, Users, Car, ThumbsUp, Target, Eye } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AboutPage = () => {
  const stats = [
    { icon: Car, value: "500+", label: "Cars Sold" },
    { icon: Users, value: "10K+", label: "Happy Customers" },
    { icon: Award, value: "14+", label: "Years Experience" },
    { icon: ThumbsUp, value: "98%", label: "Satisfaction Rate" },
  ];

  const team = [
    {
      name: "Rajesh Sai",
      role: "Founder & CEO",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Priya Sharma",
      role: "Sales Manager",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Amit Kumar",
      role: "Finance Head",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      name: "Sneha Patel",
      role: "Customer Relations",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  return (
    <MainLayout>
      {/* Hero */}
      <div className="bg-gradient-hero py-16 md:py-24 text-white">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Shri Sai Cars</h1>
            <p className="text-lg text-white/80">
              Your trusted partner in finding the perfect car since 2010. We are committed to 
              providing quality vehicles with complete transparency and exceptional service.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container-custom -mt-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-card rounded-xl p-6 text-center shadow-lg border">
              <stat.icon className="h-8 w-8 mx-auto text-primary mb-2" />
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Our Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                14 Years of Trust & Excellence
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Shri Sai Cars was founded in 2010 with a simple mission: to make car buying 
                  a transparent, enjoyable, and trustworthy experience. What started as a small 
                  showroom has now grown into one of the most trusted names in the used car market.
                </p>
                <p>
                  Over the years, we have helped thousands of families find their perfect vehicle. 
                  Our commitment to quality, fair pricing, and customer satisfaction has earned us 
                  a reputation that speaks for itself.
                </p>
                <p>
                  Every car in our inventory undergoes a rigorous 200+ point inspection to ensure 
                  you get nothing but the best. We believe in building long-term relationships 
                  with our customers, not just making a sale.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop"
                alt="Shri Sai Cars Showroom"
                className="rounded-xl shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-secondary text-white p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold">Since</div>
                <div className="text-4xl font-bold">2010</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-xl p-8 border">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide quality pre-owned and new vehicles at competitive prices while 
                maintaining complete transparency and trust. We aim to make car ownership 
                accessible to everyone with our flexible financing options and exceptional service.
              </p>
            </div>
            <div className="bg-card rounded-xl p-8 border">
              <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                <Eye className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become India's most trusted destination for buying and selling cars. 
                We envision a future where every car buyer feels confident and satisfied 
                with their purchase, backed by our quality assurance and customer support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
              Our Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
              Meet The Experts
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Our dedicated team is committed to providing you with the best car buying experience
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <div key={idx} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your Dream Car?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Visit our showroom or browse our collection online. Our team is ready to help you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90">
              <Link to="/cars">Browse Cars</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default AboutPage;
