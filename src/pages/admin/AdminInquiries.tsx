import { useState } from "react";
import { Search, Phone, MessageCircle, Check, X } from "lucide-react";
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
import { toast } from "@/hooks/use-toast";

const inquiriesData = [
  { id: 1, name: "Rahul Sharma", phone: "+91 98765 43210", email: "rahul@email.com", car: "Maruti Swift VXI", message: "Interested in this car. Please share best price.", status: "new", date: "2024-01-28" },
  { id: 2, name: "Priya Patel", phone: "+91 98765 43211", email: "priya@email.com", car: "Hyundai Creta SX", message: "Is this car available? Want to visit showroom.", status: "contacted", date: "2024-01-28" },
  { id: 3, name: "Amit Kumar", phone: "+91 98765 43212", email: "amit@email.com", car: "Honda City ZX", message: "Looking for Honda City with sunroof. Is this one available?", status: "new", date: "2024-01-27" },
  { id: 4, name: "Sneha Desai", phone: "+91 98765 43213", email: "sneha@email.com", car: "Tata Nexon XZ+", message: "What is the final price? Any discount available?", status: "closed", date: "2024-01-26" },
];

const AdminInquiries = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [inquiries, setInquiries] = useState(inquiriesData);

  const filteredInquiries = inquiries.filter(
    (inq) =>
      inq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.car.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const updateStatus = (id: number, status: string) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
    toast({
      title: "Status Updated",
      description: `Inquiry marked as ${status}`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "default";
      case "contacted":
        return "secondary";
      case "closed":
        return "outline";
      default:
        return "default";
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Inquiries</h1>
          <p className="text-muted-foreground">Manage customer inquiries</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-card rounded-lg border p-4">
            <div className="text-2xl font-bold">{inquiries.filter((i) => i.status === "new").length}</div>
            <div className="text-sm text-muted-foreground">New Inquiries</div>
          </div>
          <div className="bg-card rounded-lg border p-4">
            <div className="text-2xl font-bold">{inquiries.filter((i) => i.status === "contacted").length}</div>
            <div className="text-sm text-muted-foreground">Contacted</div>
          </div>
          <div className="bg-card rounded-lg border p-4">
            <div className="text-2xl font-bold">{inquiries.filter((i) => i.status === "closed").length}</div>
            <div className="text-sm text-muted-foreground">Closed</div>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or car..."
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
                <TableHead>Message</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInquiries.map((inq) => (
                <TableRow key={inq.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{inq.name}</div>
                      <div className="text-sm text-muted-foreground">{inq.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{inq.car}</TableCell>
                  <TableCell className="max-w-xs">
                    <p className="text-sm text-muted-foreground truncate">{inq.message}</p>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(inq.status)}>{inq.status}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{inq.date}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" asChild>
                        <a href={`tel:${inq.phone}`}>
                          <Phone className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button size="icon" variant="ghost" asChild>
                        <a href={`https://wa.me/${inq.phone.replace(/\s/g, "")}`} target="_blank">
                          <MessageCircle className="h-4 w-4" />
                        </a>
                      </Button>
                      {inq.status === "new" && (
                        <Button size="icon" variant="ghost" onClick={() => updateStatus(inq.id, "contacted")}>
                          <Check className="h-4 w-4 text-green-500" />
                        </Button>
                      )}
                      {inq.status !== "closed" && (
                        <Button size="icon" variant="ghost" onClick={() => updateStatus(inq.id, "closed")}>
                          <X className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      )}
                    </div>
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

export default AdminInquiries;
