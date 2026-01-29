import { useState } from "react";
import { Plus, Search, Edit, Trash2, Eye, MoreVertical } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

// Mock data
const carsData = [
  { id: 1, name: "Maruti Swift VXI", brand: "Maruti Suzuki", price: 485000, year: 2021, status: "active", featured: true, image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=100&h=80&fit=crop" },
  { id: 2, name: "Hyundai i20 Asta", brand: "Hyundai", price: 725000, year: 2022, status: "active", featured: true, image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=100&h=80&fit=crop" },
  { id: 3, name: "Tata Nexon XZ+", brand: "Tata", price: 895000, year: 2023, status: "active", featured: false, image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=100&h=80&fit=crop" },
  { id: 4, name: "Honda City ZX", brand: "Honda", price: 1150000, year: 2022, status: "sold", featured: false, image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=100&h=80&fit=crop" },
  { id: 5, name: "Kia Seltos HTX", brand: "Kia", price: 1180000, year: 2022, status: "active", featured: true, image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=100&h=80&fit=crop" },
];

const AdminCars = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const formatPrice = (price: number) => `₹${(price / 100000).toFixed(2)} L`;

  const filteredCars = carsData.filter(
    (car) =>
      car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddCar = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Car Added!",
      description: "The car has been added to your inventory.",
    });
    setIsAddDialogOpen(false);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Car Inventory</h1>
            <p className="text-muted-foreground">Manage your car listings</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add New Car
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-background max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Car</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddCar} className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Brand</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Brand" />
                      </SelectTrigger>
                      <SelectContent className="bg-background">
                        <SelectItem value="maruti">Maruti Suzuki</SelectItem>
                        <SelectItem value="hyundai">Hyundai</SelectItem>
                        <SelectItem value="tata">Tata</SelectItem>
                        <SelectItem value="honda">Honda</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Model</Label>
                    <Input placeholder="e.g. Swift" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Year</Label>
                    <Input type="number" placeholder="2023" />
                  </div>
                  <div>
                    <Label>Price (₹)</Label>
                    <Input type="number" placeholder="500000" />
                  </div>
                  <div>
                    <Label>KM Driven</Label>
                    <Input type="number" placeholder="25000" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Fuel Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent className="bg-background">
                        <SelectItem value="petrol">Petrol</SelectItem>
                        <SelectItem value="diesel">Diesel</SelectItem>
                        <SelectItem value="cng">CNG</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Transmission</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent className="bg-background">
                        <SelectItem value="manual">Manual</SelectItem>
                        <SelectItem value="automatic">Automatic</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea placeholder="Describe the car..." rows={3} />
                </div>
                <div className="flex gap-2 justify-end">
                  <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Add Car</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <div className="flex gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search cars..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-card rounded-lg border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Car</TableHead>
                <TableHead>Brand</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Year</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead className="w-[80px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCars.map((car) => (
                <TableRow key={car.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={car.image} alt={car.name} className="w-16 h-12 rounded object-cover" />
                      <span className="font-medium">{car.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{car.brand}</TableCell>
                  <TableCell className="font-medium">{formatPrice(car.price)}</TableCell>
                  <TableCell>{car.year}</TableCell>
                  <TableCell>
                    <Badge variant={car.status === "active" ? "default" : "secondary"}>
                      {car.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {car.featured && <Badge variant="outline">Featured</Badge>}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-background">
                        <DropdownMenuItem>
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminCars;
