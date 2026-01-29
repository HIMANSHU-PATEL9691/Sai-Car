import { Link } from "react-router-dom";
import { ArrowRight, Fuel, Gauge, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Mock featured cars data
const featuredCars = [
  {
    id: 1,
    name: "Maruti Swift VXI",
    brand: "Maruti Suzuki",
    price: 485000,
    year: 2021,
    km: 25000,
    fuel: "Petrol",
    transmission: "Manual",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&h=350&fit=crop",
    featured: true,
  },
  {
    id: 2,
    name: "Hyundai i20 Asta",
    brand: "Hyundai",
    price: 725000,
    year: 2022,
    km: 15000,
    fuel: "Petrol",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=500&h=350&fit=crop",
    featured: true,
  },
  {
    id: 3,
    name: "Tata Nexon XZ+",
    brand: "Tata",
    price: 895000,
    year: 2023,
    km: 8000,
    fuel: "Diesel",
    transmission: "Manual",
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=500&h=350&fit=crop",
    featured: false,
  },
  {
    id: 4,
    name: "Honda City ZX",
    brand: "Honda",
    price: 1150000,
    year: 2022,
    km: 20000,
    fuel: "Petrol",
    transmission: "CVT",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=500&h=350&fit=crop",
    featured: true,
  },
];

const FeaturedCarsSection = () => {
  const formatPrice = (price: number) => {
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} Lakh`;
    }
    return `₹${price.toLocaleString("en-IN")}`;
  };

  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
              Our Collection
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
              Featured Cars
            </h2>
            <p className="text-muted-foreground mt-2 max-w-lg">
              Handpicked quality vehicles at the best prices. All cars are thoroughly inspected.
            </p>
          </div>
          <Button asChild variant="outline" className="w-fit">
            <Link to="/cars">
              View All Cars <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Cars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCars.map((car) => (
            <Link
              key={car.id}
              to={`/cars/${car.id}`}
              className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover-lift"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {car.featured && (
                  <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
                    Featured
                  </Badge>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="text-xs text-muted-foreground mb-1">{car.brand}</div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                  {car.name}
                </h3>

                {/* Specs */}
                <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {car.year}
                  </span>
                  <span className="flex items-center gap-1">
                    <Gauge className="h-3 w-3" />
                    {(car.km / 1000).toFixed(0)}k km
                  </span>
                  <span className="flex items-center gap-1">
                    <Fuel className="h-3 w-3" />
                    {car.fuel}
                  </span>
                </div>

                {/* Price */}
                <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">
                    {formatPrice(car.price)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {car.transmission}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCarsSection;
