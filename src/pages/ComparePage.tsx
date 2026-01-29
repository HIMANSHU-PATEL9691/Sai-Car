import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftRight, X, Fuel, Gauge, Calendar, Settings, Users } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock cars for comparison
const carsData = [
  { id: "1", name: "Maruti Swift VXI", brand: "Maruti Suzuki", price: 485000, year: 2021, km: 25000, fuel: "Petrol", transmission: "Manual", engine: "1197 cc", power: "82 bhp", mileage: "21.21 kmpl", seats: 5, image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop" },
  { id: "2", name: "Hyundai i20 Asta", brand: "Hyundai", price: 725000, year: 2022, km: 15000, fuel: "Petrol", transmission: "Automatic", engine: "1197 cc", power: "88 bhp", mileage: "18.6 kmpl", seats: 5, image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400&h=300&fit=crop" },
  { id: "3", name: "Tata Nexon XZ+", brand: "Tata", price: 895000, year: 2023, km: 8000, fuel: "Diesel", transmission: "Manual", engine: "1497 cc", power: "110 bhp", mileage: "21.5 kmpl", seats: 5, image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=400&h=300&fit=crop" },
  { id: "4", name: "Honda City ZX", brand: "Honda", price: 1150000, year: 2022, km: 20000, fuel: "Petrol", transmission: "CVT", engine: "1498 cc", power: "121 bhp", mileage: "17.8 kmpl", seats: 5, image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400&h=300&fit=crop" },
  { id: "5", name: "Kia Seltos HTX", brand: "Kia", price: 1180000, year: 2022, km: 12000, fuel: "Petrol", transmission: "Manual", engine: "1497 cc", power: "115 bhp", mileage: "16.5 kmpl", seats: 5, image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&h=300&fit=crop" },
];

const ComparePage = () => {
  const [selectedCars, setSelectedCars] = useState<string[]>(["1", "2"]);

  const formatPrice = (price: number) => {
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} Lakh`;
    }
    return `₹${price.toLocaleString("en-IN")}`;
  };

  const handleSelectCar = (index: number, carId: string) => {
    const newSelection = [...selectedCars];
    newSelection[index] = carId;
    setSelectedCars(newSelection);
  };

  const addCarSlot = () => {
    if (selectedCars.length < 3) {
      setSelectedCars([...selectedCars, ""]);
    }
  };

  const removeCarSlot = (index: number) => {
    if (selectedCars.length > 2) {
      const newSelection = selectedCars.filter((_, i) => i !== index);
      setSelectedCars(newSelection);
    }
  };

  const getCarById = (id: string) => carsData.find((car) => car.id === id);

  const comparisonSpecs = [
    { label: "Price", key: "price", format: formatPrice, icon: null },
    { label: "Year", key: "year", icon: Calendar },
    { label: "KM Driven", key: "km", format: (v: number) => `${v.toLocaleString()} km`, icon: Gauge },
    { label: "Fuel Type", key: "fuel", icon: Fuel },
    { label: "Transmission", key: "transmission", icon: Settings },
    { label: "Engine", key: "engine", icon: null },
    { label: "Power", key: "power", icon: null },
    { label: "Mileage", key: "mileage", icon: null },
    { label: "Seats", key: "seats", icon: Users },
  ];

  return (
    <MainLayout>
      {/* Header */}
      <div className="bg-primary py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold text-white">Compare Cars</h1>
          <p className="text-white/70 mt-2">Compare features, specs, and prices side by side</p>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Car Selection */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {selectedCars.map((carId, index) => (
            <div key={index} className="relative">
              {selectedCars.length > 2 && (
                <button
                  onClick={() => removeCarSlot(index)}
                  className="absolute -top-2 -right-2 z-10 w-6 h-6 rounded-full bg-destructive text-white flex items-center justify-center"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <Select value={carId} onValueChange={(v) => handleSelectCar(index, v)}>
                <SelectTrigger className="h-auto p-4">
                  {carId ? (
                    <div className="flex items-center gap-3">
                      <img
                        src={getCarById(carId)?.image}
                        alt=""
                        className="w-16 h-12 rounded object-cover"
                      />
                      <div className="text-left">
                        <div className="font-medium text-sm">{getCarById(carId)?.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {formatPrice(getCarById(carId)?.price || 0)}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">Select a car</span>
                  )}
                </SelectTrigger>
                <SelectContent className="bg-background">
                  {carsData
                    .filter((car) => !selectedCars.includes(car.id) || car.id === carId)
                    .map((car) => (
                      <SelectItem key={car.id} value={car.id}>
                        <div className="flex items-center gap-3">
                          <img
                            src={car.image}
                            alt=""
                            className="w-12 h-9 rounded object-cover"
                          />
                          <div>
                            <div className="font-medium text-sm">{car.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {formatPrice(car.price)}
                            </div>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          ))}
          
          {selectedCars.length < 3 && (
            <Button variant="outline" onClick={addCarSlot} className="h-24">
              + Add Car
            </Button>
          )}
        </div>

        {/* Comparison Table */}
        <div className="bg-card rounded-xl border overflow-hidden">
          {/* Car Images */}
          <div className="grid border-b" style={{ gridTemplateColumns: `200px repeat(${selectedCars.length}, 1fr)` }}>
            <div className="p-4 bg-muted/50 font-medium flex items-center">
              <ArrowLeftRight className="h-5 w-5 mr-2" />
              Compare
            </div>
            {selectedCars.map((carId, index) => {
              const car = getCarById(carId);
              return (
                <div key={index} className="p-4 text-center border-l">
                  {car ? (
                    <>
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                      <h3 className="font-semibold">{car.name}</h3>
                      <p className="text-sm text-muted-foreground">{car.brand}</p>
                      <Button asChild variant="link" size="sm" className="mt-2">
                        <Link to={`/cars/${car.id}`}>View Details</Link>
                      </Button>
                    </>
                  ) : (
                    <div className="h-32 flex items-center justify-center text-muted-foreground">
                      Select a car
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Specs Rows */}
          {comparisonSpecs.map((spec, idx) => (
            <div
              key={spec.key}
              className={`grid ${idx % 2 === 0 ? "bg-muted/30" : ""}`}
              style={{ gridTemplateColumns: `200px repeat(${selectedCars.length}, 1fr)` }}
            >
              <div className="p-4 font-medium flex items-center gap-2">
                {spec.icon && <spec.icon className="h-4 w-4 text-muted-foreground" />}
                {spec.label}
              </div>
              {selectedCars.map((carId, index) => {
                const car = getCarById(carId);
                const value = car ? (car as any)[spec.key] : "-";
                const displayValue = spec.format && car ? spec.format(value) : value;
                
                return (
                  <div
                    key={index}
                    className={`p-4 text-center border-l ${
                      spec.key === "price" ? "font-bold text-primary text-lg" : ""
                    }`}
                  >
                    {displayValue || "-"}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <p className="text-muted-foreground mb-4">
            Need help deciding? Our experts are here to assist you.
          </p>
          <Button asChild size="lg">
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </MainLayout>
  );
};

export default ComparePage;
