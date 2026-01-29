import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Filter, Grid, List, Fuel, Gauge, Calendar, X } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

// Mock cars data
const allCars = [
  { id: 1, name: "Maruti Swift VXI", brand: "Maruti Suzuki", price: 485000, year: 2021, km: 25000, fuel: "Petrol", transmission: "Manual", image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&h=350&fit=crop", featured: true, condition: "used" },
  { id: 2, name: "Hyundai i20 Asta", brand: "Hyundai", price: 725000, year: 2022, km: 15000, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=500&h=350&fit=crop", featured: true, condition: "used" },
  { id: 3, name: "Tata Nexon XZ+", brand: "Tata", price: 895000, year: 2023, km: 8000, fuel: "Diesel", transmission: "Manual", image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=500&h=350&fit=crop", featured: false, condition: "used" },
  { id: 4, name: "Honda City ZX", brand: "Honda", price: 1150000, year: 2022, km: 20000, fuel: "Petrol", transmission: "CVT", image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=500&h=350&fit=crop", featured: true, condition: "used" },
  { id: 5, name: "Maruti Baleno Alpha", brand: "Maruti Suzuki", price: 695000, year: 2022, km: 18000, fuel: "Petrol", transmission: "Manual", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&h=350&fit=crop", featured: false, condition: "used" },
  { id: 6, name: "Hyundai Creta SX", brand: "Hyundai", price: 1250000, year: 2023, km: 5000, fuel: "Diesel", transmission: "Automatic", image: "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=500&h=350&fit=crop", featured: true, condition: "new" },
  { id: 7, name: "Kia Seltos HTX", brand: "Kia", price: 1180000, year: 2022, km: 12000, fuel: "Petrol", transmission: "Manual", image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=500&h=350&fit=crop", featured: false, condition: "used" },
  { id: 8, name: "Toyota Fortuner", brand: "Toyota", price: 3500000, year: 2021, km: 35000, fuel: "Diesel", transmission: "Automatic", image: "https://images.unsplash.com/photo-1625231334168-25ee69f329a9?w=500&h=350&fit=crop", featured: true, condition: "used" },
  { id: 9, name: "Mahindra XUV700", brand: "Mahindra", price: 1850000, year: 2023, km: 3000, fuel: "Diesel", transmission: "Automatic", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&h=350&fit=crop", featured: true, condition: "new" },
  { id: 10, name: "Volkswagen Polo GT", brand: "Volkswagen", price: 650000, year: 2020, km: 28000, fuel: "Petrol", transmission: "Manual", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&h=350&fit=crop", featured: false, condition: "used" },
  { id: 11, name: "Tata Harrier XZ", brand: "Tata", price: 1650000, year: 2022, km: 15000, fuel: "Diesel", transmission: "Manual", image: "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=500&h=350&fit=crop", featured: false, condition: "used" },
  { id: 12, name: "Honda Amaze VX", brand: "Honda", price: 585000, year: 2021, km: 22000, fuel: "Petrol", transmission: "CVT", image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=500&h=350&fit=crop", featured: false, condition: "used" },
];

const brands = ["All", "Maruti Suzuki", "Hyundai", "Tata", "Honda", "Toyota", "Kia", "Mahindra", "Volkswagen"];
const fuelTypes = ["All", "Petrol", "Diesel", "CNG", "Electric"];
const transmissions = ["All", "Manual", "Automatic", "CVT"];

const CarsPage = () => {
  const [searchParams] = useSearchParams();
  const brandFromUrl = searchParams.get("brand") || "All";
  
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState(brandFromUrl);
  const [selectedFuel, setSelectedFuel] = useState("All");
  const [selectedTransmission, setSelectedTransmission] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [sortBy, setSortBy] = useState("featured");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const formatPrice = (price: number) => {
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} Lakh`;
    }
    return `₹${price.toLocaleString("en-IN")}`;
  };

  // Filter cars
  const filteredCars = allCars.filter((car) => {
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBrand = selectedBrand === "All" || car.brand === selectedBrand;
    const matchesFuel = selectedFuel === "All" || car.fuel === selectedFuel;
    const matchesTransmission = selectedTransmission === "All" || car.transmission === selectedTransmission;
    const matchesPrice = car.price >= priceRange[0] * 100000 && car.price <= priceRange[1] * 100000;
    
    return matchesSearch && matchesBrand && matchesFuel && matchesTransmission && matchesPrice;
  });

  // Sort cars
  const sortedCars = [...filteredCars].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "year-new":
        return b.year - a.year;
      case "km-low":
        return a.km - b.km;
      default:
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
  });

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedBrand("All");
    setSelectedFuel("All");
    setSelectedTransmission("All");
    setPriceRange([0, 50]);
  };

  const activeFiltersCount = [
    selectedBrand !== "All",
    selectedFuel !== "All",
    selectedTransmission !== "All",
    priceRange[0] > 0 || priceRange[1] < 50,
  ].filter(Boolean).length;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Brand Filter */}
      <div>
        <Label className="text-sm font-medium mb-3 block">Brand</Label>
        <div className="space-y-2">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrand === brand}
                onCheckedChange={() => setSelectedBrand(brand)}
              />
              <label htmlFor={`brand-${brand}`} className="text-sm cursor-pointer">
                {brand}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <Label className="text-sm font-medium mb-3 block">
          Price Range: ₹{priceRange[0]} - ₹{priceRange[1]} Lakh
        </Label>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          min={0}
          max={50}
          step={1}
          className="mt-4"
        />
      </div>

      {/* Fuel Type */}
      <div>
        <Label className="text-sm font-medium mb-3 block">Fuel Type</Label>
        <div className="space-y-2">
          {fuelTypes.map((fuel) => (
            <div key={fuel} className="flex items-center space-x-2">
              <Checkbox
                id={`fuel-${fuel}`}
                checked={selectedFuel === fuel}
                onCheckedChange={() => setSelectedFuel(fuel)}
              />
              <label htmlFor={`fuel-${fuel}`} className="text-sm cursor-pointer">
                {fuel}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div>
        <Label className="text-sm font-medium mb-3 block">Transmission</Label>
        <div className="space-y-2">
          {transmissions.map((trans) => (
            <div key={trans} className="flex items-center space-x-2">
              <Checkbox
                id={`trans-${trans}`}
                checked={selectedTransmission === trans}
                onCheckedChange={() => setSelectedTransmission(trans)}
              />
              <label htmlFor={`trans-${trans}`} className="text-sm cursor-pointer">
                {trans}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <Button variant="outline" onClick={clearFilters} className="w-full">
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <MainLayout>
      {/* Page Header */}
      <div className="bg-primary py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold text-white">Browse Our Cars</h1>
          <p className="text-white/70 mt-2">Find your perfect car from our collection of {allCars.length}+ vehicles</p>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Search and Sort Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search cars by name or brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            {/* Mobile Filter Button */}
            <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge className="ml-2 bg-primary text-primary-foreground">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent className="bg-background">
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="year-new">Year: Newest First</SelectItem>
                <SelectItem value="km-low">KM: Lowest First</SelectItem>
              </SelectContent>
            </Select>

            {/* View Toggle */}
            <div className="hidden md:flex border rounded-md">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="icon"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="icon"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 bg-card rounded-xl p-6 border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Filters</h3>
                {activeFiltersCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="h-4 w-4 mr-1" /> Clear
                  </Button>
                )}
              </div>
              <FilterContent />
            </div>
          </aside>

          {/* Cars Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <p className="text-muted-foreground text-sm">
                Showing {sortedCars.length} cars
              </p>
            </div>

            {sortedCars.length === 0 ? (
              <div className="text-center py-12 bg-card rounded-xl">
                <p className="text-muted-foreground">No cars found matching your criteria.</p>
                <Button variant="link" onClick={clearFilters}>
                  Clear filters
                </Button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedCars.map((car) => (
                  <Link
                    key={car.id}
                    to={`/cars/${car.id}`}
                    className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover-lift"
                  >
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
                      {car.condition === "new" && (
                        <Badge className="absolute top-3 right-3 bg-green-500 text-white">
                          New
                        </Badge>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="text-xs text-muted-foreground mb-1">{car.brand}</div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {car.name}
                      </h3>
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
            ) : (
              <div className="space-y-4">
                {sortedCars.map((car) => (
                  <Link
                    key={car.id}
                    to={`/cars/${car.id}`}
                    className="group flex bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
                  >
                    <div className="relative w-48 md:w-64 shrink-0 overflow-hidden">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs text-muted-foreground">{car.brand}</span>
                          {car.featured && (
                            <Badge className="bg-secondary text-secondary-foreground text-xs">Featured</Badge>
                          )}
                        </div>
                        <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                          {car.name}
                        </h3>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {car.year}
                          </span>
                          <span className="flex items-center gap-1">
                            <Gauge className="h-4 w-4" />
                            {car.km.toLocaleString()} km
                          </span>
                          <span className="flex items-center gap-1">
                            <Fuel className="h-4 w-4" />
                            {car.fuel}
                          </span>
                          <span>{car.transmission}</span>
                        </div>
                      </div>
                      <div className="mt-4">
                        <span className="text-xl font-bold text-primary">
                          {formatPrice(car.price)}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default CarsPage;
