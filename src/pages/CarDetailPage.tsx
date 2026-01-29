import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  Gauge, 
  Fuel, 
  Settings, 
  Users, 
  Palette,
  Phone,
  MessageCircle,
  Share2,
  Heart,
  Shield,
  CheckCircle
} from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

// Mock car data
const carData: Record<string, {
  id: number;
  name: string;
  brand: string;
  model: string;
  variant: string;
  price: number;
  year: number;
  month: string;
  km: number;
  fuel: string;
  transmission: string;
  owners: number;
  color: string;
  insurance: string;
  condition: string;
  description: string;
  features: string[];
  images: string[];
}> = {
  "1": {
    id: 1,
    name: "Maruti Swift VXI",
    brand: "Maruti Suzuki",
    model: "Swift",
    variant: "VXI",
    price: 485000,
    year: 2021,
    month: "June",
    km: 25000,
    fuel: "Petrol",
    transmission: "Manual",
    owners: 1,
    color: "Pearl White",
    insurance: "Valid till Dec 2025",
    condition: "Excellent",
    description: "Well maintained single owner car with full service history. All documents up to date. New tyres and battery replaced recently.",
    features: ["Power Steering", "Power Windows", "Central Locking", "AC", "Bluetooth", "USB Charging", "Rear Parking Sensors", "ABS", "Airbags"],
    images: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop",
    ],
  },
};

// Default car for other IDs
const defaultCar = {
  id: 2,
  name: "Premium Car",
  brand: "Premium Brand",
  model: "Model X",
  variant: "Top",
  price: 750000,
  year: 2022,
  month: "March",
  km: 15000,
  fuel: "Petrol",
  transmission: "Automatic",
  owners: 1,
  color: "Silver",
  insurance: "Valid till Jun 2025",
  condition: "Excellent",
  description: "A premium car in excellent condition with all features.",
  features: ["Power Steering", "Power Windows", "Central Locking", "AC", "Bluetooth", "Sunroof"],
  images: [
    "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=800&h=600&fit=crop",
  ],
};

const CarDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const car = carData[id || ""] || defaultCar;
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isTestDriveOpen, setIsTestDriveOpen] = useState(false);

  const formatPrice = (price: number) => {
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} Lakh`;
    }
    return `₹${price.toLocaleString("en-IN")}`;
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % car.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + car.images.length) % car.images.length);
  };

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inquiry Sent!",
      description: "Our team will contact you shortly.",
    });
    setIsInquiryOpen(false);
  };

  const handleTestDrive = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Test Drive Booked!",
      description: "We'll confirm your slot via phone.",
    });
    setIsTestDriveOpen(false);
  };

  const specs = [
    { icon: Calendar, label: "Year", value: `${car.month} ${car.year}` },
    { icon: Gauge, label: "KM Driven", value: `${car.km.toLocaleString()} km` },
    { icon: Fuel, label: "Fuel Type", value: car.fuel },
    { icon: Settings, label: "Transmission", value: car.transmission },
    { icon: Users, label: "Owners", value: `${car.owners}${car.owners === 1 ? "st" : car.owners === 2 ? "nd" : "rd"} Owner` },
    { icon: Palette, label: "Color", value: car.color },
  ];

  return (
    <MainLayout>
      <div className="container-custom py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link to="/cars" className="hover:text-primary">Cars</Link>
          <span>/</span>
          <span className="text-foreground">{car.name}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-2 space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-muted">
              <img
                src={car.images[currentImageIndex]}
                alt={car.name}
                className="w-full h-full object-cover"
              />
              
              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-lg"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-lg"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Image Counter */}
              <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {car.images.length}
              </div>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className="bg-secondary text-secondary-foreground">Featured</Badge>
                <Badge className="bg-green-500 text-white">{car.condition}</Badge>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {car.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    idx === currentImageIndex ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Tabs: Overview, Features, etc. */}
            <Tabs defaultValue="overview" className="mt-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="specs">Specifications</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-4">
                <div className="bg-card rounded-xl p-6 border">
                  <h3 className="font-semibold text-lg mb-4">About This Car</h3>
                  <p className="text-muted-foreground leading-relaxed">{car.description}</p>
                  
                  <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
                    {specs.map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <spec.icon className="h-5 w-5 text-primary" />
                        <div>
                          <div className="text-xs text-muted-foreground">{spec.label}</div>
                          <div className="font-medium text-sm">{spec.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="features" className="mt-4">
                <div className="bg-card rounded-xl p-6 border">
                  <h3 className="font-semibold text-lg mb-4">Car Features</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {car.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="specs" className="mt-4">
                <div className="bg-card rounded-xl p-6 border">
                  <h3 className="font-semibold text-lg mb-4">Full Specifications</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Brand</span>
                      <span className="font-medium">{car.brand}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Model</span>
                      <span className="font-medium">{car.model}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Variant</span>
                      <span className="font-medium">{car.variant}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Insurance</span>
                      <span className="font-medium">{car.insurance}</span>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right: Price & Actions */}
          <div className="space-y-4">
            {/* Price Card */}
            <div className="bg-card rounded-xl p-6 border sticky top-24">
              <div className="text-sm text-muted-foreground">{car.brand}</div>
              <h1 className="text-2xl font-bold text-foreground mb-2">{car.name}</h1>
              
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-bold text-primary">{formatPrice(car.price)}</span>
              </div>

              {/* Quick Specs */}
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="outline">{car.year}</Badge>
                <Badge variant="outline">{car.km.toLocaleString()} km</Badge>
                <Badge variant="outline">{car.fuel}</Badge>
                <Badge variant="outline">{car.transmission}</Badge>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Dialog open={isInquiryOpen} onOpenChange={setIsInquiryOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full" size="lg">
                      <Phone className="mr-2 h-5 w-5" />
                      Get Best Price
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-background">
                    <DialogHeader>
                      <DialogTitle>Inquire About This Car</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleInquiry} className="space-y-4 mt-4">
                      <div>
                        <Label htmlFor="inq-name">Your Name</Label>
                        <Input id="inq-name" placeholder="Enter your name" required />
                      </div>
                      <div>
                        <Label htmlFor="inq-phone">Phone Number</Label>
                        <Input id="inq-phone" type="tel" placeholder="+91 XXXXX XXXXX" required />
                      </div>
                      <div>
                        <Label htmlFor="inq-message">Message (Optional)</Label>
                        <Textarea id="inq-message" placeholder="Any specific questions?" />
                      </div>
                      <Button type="submit" className="w-full">Send Inquiry</Button>
                    </form>
                  </DialogContent>
                </Dialog>

                <Dialog open={isTestDriveOpen} onOpenChange={setIsTestDriveOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full" size="lg">
                      Book Test Drive
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-background">
                    <DialogHeader>
                      <DialogTitle>Book a Test Drive</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleTestDrive} className="space-y-4 mt-4">
                      <div>
                        <Label htmlFor="td-name">Your Name</Label>
                        <Input id="td-name" placeholder="Enter your name" required />
                      </div>
                      <div>
                        <Label htmlFor="td-phone">Phone Number</Label>
                        <Input id="td-phone" type="tel" placeholder="+91 XXXXX XXXXX" required />
                      </div>
                      <div>
                        <Label htmlFor="td-date">Preferred Date</Label>
                        <Input id="td-date" type="date" required />
                      </div>
                      <Button type="submit" className="w-full">Book Now</Button>
                    </form>
                  </DialogContent>
                </Dialog>

                <Button
                  variant="secondary"
                  className="w-full bg-green-500 hover:bg-green-600 text-white"
                  size="lg"
                  asChild
                >
                  <a
                    href={`https://wa.me/919876543210?text=Hi! I'm interested in ${car.name} (ID: ${car.id}) priced at ${formatPrice(car.price)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>

              {/* Share & Save */}
              <div className="flex gap-2 mt-4 pt-4 border-t">
                <Button variant="ghost" size="sm" className="flex-1">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
                <Button variant="ghost" size="sm" className="flex-1">
                  <Heart className="mr-2 h-4 w-4" />
                  Save
                </Button>
              </div>

              {/* Trust Badge */}
              <div className="mt-4 pt-4 border-t flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-5 w-5 text-green-500" />
                <span>Verified & Inspected</span>
              </div>
            </div>

            {/* EMI Calculator Link */}
            <div className="bg-muted/50 rounded-xl p-4 text-center">
              <p className="text-sm text-muted-foreground mb-2">
                EMI starting from ₹{Math.round(car.price / 60).toLocaleString()}/month
              </p>
              <Button variant="link" asChild>
                <Link to="/emi-calculator">Calculate EMI →</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default CarDetailPage;
