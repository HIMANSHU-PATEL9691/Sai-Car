import { Link } from "react-router-dom";

const brands = [
  { name: "Maruti Suzuki", logo: "https://www.carlogos.org/car-logos/maruti-suzuki-logo.png", count: 120 },
  { name: "Hyundai", logo: "https://www.carlogos.org/car-logos/hyundai-logo.png", count: 85 },
  { name: "Tata", logo: "https://www.carlogos.org/car-logos/tata-logo.png", count: 65 },
  { name: "Mahindra", logo: "https://www.carlogos.org/car-logos/mahindra-logo.png", count: 45 },
  { name: "Honda", logo: "https://www.carlogos.org/car-logos/honda-logo.png", count: 55 },
  { name: "Toyota", logo: "https://www.carlogos.org/car-logos/toyota-logo.png", count: 40 },
  { name: "Kia", logo: "https://www.carlogos.org/car-logos/kia-logo.png", count: 35 },
  { name: "Volkswagen", logo: "https://www.carlogos.org/car-logos/volkswagen-logo.png", count: 25 },
];

const BrandsSection = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Browse By Brand
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
            Popular Car Brands
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Find your favorite brand from our wide collection of quality cars
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              to={`/cars?brand=${encodeURIComponent(brand.name)}`}
              className="group flex flex-col items-center p-4 bg-card rounded-xl border border-border hover:border-primary hover:shadow-md transition-all duration-300"
            >
              <div className="w-16 h-16 flex items-center justify-center mb-2">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(brand.name)}&background=random&size=64`;
                  }}
                />
              </div>
              <span className="text-xs font-medium text-center text-foreground group-hover:text-primary transition-colors">
                {brand.name}
              </span>
              <span className="text-xs text-muted-foreground mt-1">
                {brand.count} Cars
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
