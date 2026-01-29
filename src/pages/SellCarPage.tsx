import { useState } from "react";
import { Car, Upload, CheckCircle } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

const brands = ["Maruti Suzuki", "Hyundai", "Tata", "Honda", "Toyota", "Kia", "Mahindra", "Volkswagen", "Other"];
const fuelTypes = ["Petrol", "Diesel", "CNG", "Electric", "Hybrid"];
const transmissions = ["Manual", "Automatic", "CVT", "AMT"];

const SellCarPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Details
    name: "",
    phone: "",
    email: "",
    city: "",
    // Car Details
    brand: "",
    model: "",
    variant: "",
    year: "",
    fuel: "",
    transmission: "",
    km: "",
    owners: "",
    color: "",
    expectedPrice: "",
    description: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Submitted Successfully!",
      description: "Our team will contact you within 24 hours with a valuation.",
    });
    setStep(3);
  };

  const years = Array.from({ length: 15 }, (_, i) => (new Date().getFullYear() - i).toString());

  return (
    <MainLayout>
      {/* Header */}
      <div className="bg-gradient-hero py-12 text-white">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold">Sell Your Car</h1>
          <p className="text-white/70 mt-2">Get the best price for your car with instant valuation</p>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${
                  step >= s
                    ? "bg-primary text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {step > s ? <CheckCircle className="h-5 w-5" /> : s}
              </div>
              <span className={`hidden sm:block text-sm ${step >= s ? "text-foreground" : "text-muted-foreground"}`}>
                {s === 1 ? "Personal Details" : s === 2 ? "Car Details" : "Confirmation"}
              </span>
              {s < 3 && <div className="w-12 h-0.5 bg-muted" />}
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          {step === 1 && (
            <div className="bg-card rounded-xl p-6 md:p-8 border animate-fade-in">
              <h2 className="text-xl font-semibold mb-6">Your Contact Details</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep(2);
                }}
                className="space-y-4"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      required
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      placeholder="Mumbai"
                      required
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full" size="lg">
                  Continue to Car Details
                </Button>
              </form>
            </div>
          )}

          {step === 2 && (
            <div className="bg-card rounded-xl p-6 md:p-8 border animate-fade-in">
              <h2 className="text-xl font-semibold mb-6">Car Details</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Brand *</Label>
                    <Select value={formData.brand} onValueChange={(v) => handleChange("brand", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Brand" />
                      </SelectTrigger>
                      <SelectContent className="bg-background">
                        {brands.map((brand) => (
                          <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="model">Model *</Label>
                    <Input
                      id="model"
                      value={formData.model}
                      onChange={(e) => handleChange("model", e.target.value)}
                      placeholder="e.g. Swift, Creta"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="variant">Variant</Label>
                    <Input
                      id="variant"
                      value={formData.variant}
                      onChange={(e) => handleChange("variant", e.target.value)}
                      placeholder="e.g. VXI, SX"
                    />
                  </div>
                  <div>
                    <Label>Year of Purchase *</Label>
                    <Select value={formData.year} onValueChange={(v) => handleChange("year", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Year" />
                      </SelectTrigger>
                      <SelectContent className="bg-background">
                        {years.map((year) => (
                          <SelectItem key={year} value={year}>{year}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label>Fuel Type *</Label>
                    <Select value={formData.fuel} onValueChange={(v) => handleChange("fuel", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Fuel" />
                      </SelectTrigger>
                      <SelectContent className="bg-background">
                        {fuelTypes.map((fuel) => (
                          <SelectItem key={fuel} value={fuel}>{fuel}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Transmission *</Label>
                    <Select value={formData.transmission} onValueChange={(v) => handleChange("transmission", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Type" />
                      </SelectTrigger>
                      <SelectContent className="bg-background">
                        {transmissions.map((trans) => (
                          <SelectItem key={trans} value={trans}>{trans}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="km">KM Driven *</Label>
                    <Input
                      id="km"
                      type="number"
                      value={formData.km}
                      onChange={(e) => handleChange("km", e.target.value)}
                      placeholder="25000"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label>Number of Owners *</Label>
                    <Select value={formData.owners} onValueChange={(v) => handleChange("owners", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent className="bg-background">
                        <SelectItem value="1">1st Owner</SelectItem>
                        <SelectItem value="2">2nd Owner</SelectItem>
                        <SelectItem value="3">3rd Owner</SelectItem>
                        <SelectItem value="4+">4+ Owners</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="color">Color</Label>
                    <Input
                      id="color"
                      value={formData.color}
                      onChange={(e) => handleChange("color", e.target.value)}
                      placeholder="White, Black, etc."
                    />
                  </div>
                  <div>
                    <Label htmlFor="expectedPrice">Expected Price (₹) *</Label>
                    <Input
                      id="expectedPrice"
                      type="number"
                      value={formData.expectedPrice}
                      onChange={(e) => handleChange("expectedPrice", e.target.value)}
                      placeholder="500000"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Additional Details</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    placeholder="Any modifications, service history, or additional details..."
                    rows={4}
                  />
                </div>

                {/* Photo Upload Placeholder */}
                <div>
                  <Label>Car Photos (Optional)</Label>
                  <div className="mt-2 border-2 border-dashed border-muted rounded-xl p-8 text-center">
                    <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Drag & drop photos or click to upload
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Max 5 photos, 5MB each
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                    Back
                  </Button>
                  <Button type="submit" className="flex-1" size="lg">
                    Submit Request
                  </Button>
                </div>
              </form>
            </div>
          )}

          {step === 3 && (
            <div className="bg-card rounded-xl p-8 border text-center animate-scale-in">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-green-500" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Request Submitted!</h2>
              <p className="text-muted-foreground mb-6">
                Thank you for choosing Shri Sai Cars. Our team will evaluate your car and 
                contact you within 24 hours with the best offer.
              </p>
              <div className="bg-muted/50 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-center gap-3">
                  <Car className="h-6 w-6 text-primary" />
                  <span className="font-medium">
                    {formData.brand} {formData.model} ({formData.year})
                  </span>
                </div>
              </div>
              <Button asChild size="lg">
                <a href="/">Go to Home</a>
              </Button>
            </div>
          )}
        </div>

        {/* Why Sell With Us */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">Why Sell Your Car With Us?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Best Price Guaranteed", desc: "We offer competitive market prices" },
              { title: "Instant Valuation", desc: "Get a quote within 24 hours" },
              { title: "Free Inspection", desc: "No charges for car evaluation" },
              { title: "Quick Payment", desc: "Receive payment same day" },
            ].map((item, idx) => (
              <div key={idx} className="bg-card rounded-xl p-6 border text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default SellCarPage;
