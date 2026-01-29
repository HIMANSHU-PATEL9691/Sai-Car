import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center bg-gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-6 animate-fade-in">
            <div className="inline-block px-4 py-2 bg-secondary/20 rounded-full text-secondary text-sm font-medium">
              🚗 Trusted Car Dealer Since 2010
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Find Your Perfect
              <span className="text-secondary block mt-2">Dream Car</span>
            </h1>
            <p className="text-lg text-white/80 max-w-lg">
              Discover the best deals on quality pre-owned and new cars. 
              With 500+ verified cars and transparent pricing, your dream car is just a click away.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-white">
                <Link to="/cars">
                  Browse All Cars <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-foreground">
                <Link to="/sell-car">Sell Your Car</Link>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-secondary">500+</div>
                <div className="text-sm text-white/60">Cars Available</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary">10K+</div>
                <div className="text-sm text-white/60">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary">14+</div>
                <div className="text-sm text-white/60">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Right - Search Box */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl animate-scale-in">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Find Your Car
            </h3>
            <div className="space-y-4">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select Brand" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  <SelectItem value="maruti">Maruti Suzuki</SelectItem>
                  <SelectItem value="hyundai">Hyundai</SelectItem>
                  <SelectItem value="tata">Tata</SelectItem>
                  <SelectItem value="mahindra">Mahindra</SelectItem>
                  <SelectItem value="honda">Honda</SelectItem>
                  <SelectItem value="toyota">Toyota</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select Budget" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  <SelectItem value="0-3">Under ₹3 Lakh</SelectItem>
                  <SelectItem value="3-5">₹3 - ₹5 Lakh</SelectItem>
                  <SelectItem value="5-8">₹5 - ₹8 Lakh</SelectItem>
                  <SelectItem value="8-12">₹8 - ₹12 Lakh</SelectItem>
                  <SelectItem value="12+">Above ₹12 Lakh</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Fuel Type" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  <SelectItem value="petrol">Petrol</SelectItem>
                  <SelectItem value="diesel">Diesel</SelectItem>
                  <SelectItem value="cng">CNG</SelectItem>
                  <SelectItem value="electric">Electric</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Transmission" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  <SelectItem value="manual">Manual</SelectItem>
                  <SelectItem value="automatic">Automatic</SelectItem>
                </SelectContent>
              </Select>

              <Button asChild className="w-full" size="lg">
                <Link to="/cars">
                  <Search className="mr-2 h-5 w-5" />
                  Search Cars
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
