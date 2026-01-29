import { useState } from "react";
import { Search, Phone, MessageCircle, Eye, Check, X } from "lucide-react";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";

const sellRequestsData = [
  { 
    id: 1, 
    name: "Rahul Sharma", 
    phone: "+91 98765 43210", 
    city: "Mumbai",
    brand: "Maruti Suzuki", 
    model: "Swift", 
    variant: "VXI",
    year: "2019", 
    km: "45000",
    fuel: "Petrol",
    expectedPrice: "350000",
    status: "new", 
    date: "2024-01-28" 
  },
  { 
    id: 2, 
    name: "Priya Patel", 
    phone: "+91 98765 43211", 
    city: "Pune",
    brand: "Hyundai", 
    model: "i10", 
    variant: "Sportz",
    year: "2018", 
    km: "55000",
    fuel: "Petrol",
    expectedPrice: "280000",
    status: "evaluated", 
    date: "2024-01-27" 
  },
];

const AdminSellRequests = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [requests, setRequests] = useState(sellRequestsData);
  const [selectedRequest, setSelectedRequest] = useState<typeof sellRequestsData[0] | null>(null);

  const filteredRequests = requests.filter(
    (req) =>
      req.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.model.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const updateStatus = (id: number, status: string) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status } : req))
    );
    toast({
      title: "Status Updated",
      description: `Request marked as ${status}`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "default";
      case "evaluated":
        return "secondary";
      case "accepted":
        return "default";
      case "rejected":
        return "destructive";
      default:
        return "default";
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Sell Car Requests</h1>
          <p className="text-muted-foreground">Manage customer sell requests</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-card rounded-lg border p-4">
            <div className="text-2xl font-bold">{requests.filter((r) => r.status === "new").length}</div>
            <div className="text-sm text-muted-foreground">New</div>
          </div>
          <div className="bg-card rounded-lg border p-4">
            <div className="text-2xl font-bold">{requests.filter((r) => r.status === "evaluated").length}</div>
            <div className="text-sm text-muted-foreground">Evaluated</div>
          </div>
          <div className="bg-card rounded-lg border p-4">
            <div className="text-2xl font-bold">{requests.filter((r) => r.status === "accepted").length}</div>
            <div className="text-sm text-muted-foreground">Accepted</div>
          </div>
          <div className="bg-card rounded-lg border p-4">
            <div className="text-2xl font-bold">{requests.length}</div>
            <div className="text-sm text-muted-foreground">Total</div>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or model..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Table */}
        <div className="bg-card rounded-lg border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Car</TableHead>
                <TableHead>Expected Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((req) => (
                <TableRow key={req.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{req.name}</div>
                      <div className="text-sm text-muted-foreground">{req.city}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{req.brand} {req.model}</div>
                      <div className="text-sm text-muted-foreground">{req.year} • {req.km} km</div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">₹{parseInt(req.expectedPrice).toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(req.status)}>{req.status}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{req.date}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" onClick={() => setSelectedRequest(req)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" asChild>
                        <a href={`tel:${req.phone}`}>
                          <Phone className="h-4 w-4" />
                        </a>
                      </Button>
                      {req.status === "new" && (
                        <Button size="icon" variant="ghost" onClick={() => updateStatus(req.id, "evaluated")}>
                          <Check className="h-4 w-4 text-green-500" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Detail Dialog */}
        <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
          <DialogContent className="bg-background">
            <DialogHeader>
              <DialogTitle>Sell Request Details</DialogTitle>
            </DialogHeader>
            {selectedRequest && (
              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Customer</div>
                    <div className="font-medium">{selectedRequest.name}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Phone</div>
                    <div className="font-medium">{selectedRequest.phone}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">City</div>
                    <div className="font-medium">{selectedRequest.city}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Expected Price</div>
                    <div className="font-medium">₹{parseInt(selectedRequest.expectedPrice).toLocaleString()}</div>
                  </div>
                </div>
                <div className="border-t pt-4">
                  <div className="text-sm font-medium mb-2">Car Details</div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>Brand: <span className="font-medium">{selectedRequest.brand}</span></div>
                    <div>Model: <span className="font-medium">{selectedRequest.model}</span></div>
                    <div>Variant: <span className="font-medium">{selectedRequest.variant}</span></div>
                    <div>Year: <span className="font-medium">{selectedRequest.year}</span></div>
                    <div>KM Driven: <span className="font-medium">{selectedRequest.km}</span></div>
                    <div>Fuel: <span className="font-medium">{selectedRequest.fuel}</span></div>
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button className="flex-1" onClick={() => { updateStatus(selectedRequest.id, "accepted"); setSelectedRequest(null); }}>
                    Accept
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => { updateStatus(selectedRequest.id, "rejected"); setSelectedRequest(null); }}>
                    Reject
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminSellRequests;
