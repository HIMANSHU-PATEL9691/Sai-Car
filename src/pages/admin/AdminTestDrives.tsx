import { useState } from "react";
import { Search, Phone, MessageCircle, Check, X, Calendar } from "lucide-react";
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

const testDrivesData = [
  { id: 1, name: "Sneha Desai", phone: "+91 98765 43210", car: "Tata Nexon XZ+", date: "2024-01-29", time: "3:00 PM", status: "confirmed" },
  { id: 2, name: "Vikram Singh", phone: "+91 98765 43211", car: "Kia Seltos HTX", date: "2024-01-30", time: "11:00 AM", status: "pending" },
  { id: 3, name: "Anjali Mehta", phone: "+91 98765 43212", car: "Maruti Baleno Alpha", date: "2024-01-30", time: "4:00 PM", status: "pending" },
  { id: 4, name: "Rohit Verma", phone: "+91 98765 43213", car: "Honda City ZX", date: "2024-01-28", time: "2:00 PM", status: "completed" },
];

const AdminTestDrives = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [testDrives, setTestDrives] = useState(testDrivesData);

  const filteredTestDrives = testDrives.filter(
    (td) =>
      td.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      td.car.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const updateStatus = (id: number, status: string) => {
    setTestDrives((prev) =>
      prev.map((td) => (td.id === id ? { ...td, status } : td))
    );
    toast({
      title: "Status Updated",
      description: `Test drive marked as ${status}`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "secondary";
      case "confirmed":
        return "default";
      case "completed":
        return "outline";
      case "cancelled":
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
          <h1 className="text-2xl font-bold">Test Drive Bookings</h1>
          <p className="text-muted-foreground">Manage test drive appointments</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-card rounded-lg border p-4">
            <div className="text-2xl font-bold">{testDrives.filter((t) => t.status === "pending").length}</div>
            <div className="text-sm text-muted-foreground">Pending</div>
          </div>
          <div className="bg-card rounded-lg border p-4">
            <div className="text-2xl font-bold">{testDrives.filter((t) => t.status === "confirmed").length}</div>
            <div className="text-sm text-muted-foreground">Confirmed</div>
          </div>
          <div className="bg-card rounded-lg border p-4">
            <div className="text-2xl font-bold">{testDrives.filter((t) => t.status === "completed").length}</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </div>
          <div className="bg-card rounded-lg border p-4">
            <div className="text-2xl font-bold">{testDrives.length}</div>
            <div className="text-sm text-muted-foreground">Total</div>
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
                <TableHead>Date & Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTestDrives.map((td) => (
                <TableRow key={td.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{td.name}</div>
                      <div className="text-sm text-muted-foreground">{td.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{td.car}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{td.date}, {td.time}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(td.status)}>{td.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" asChild>
                        <a href={`tel:${td.phone}`}>
                          <Phone className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button size="icon" variant="ghost" asChild>
                        <a href={`https://wa.me/${td.phone.replace(/\s/g, "")}`} target="_blank">
                          <MessageCircle className="h-4 w-4" />
                        </a>
                      </Button>
                      {td.status === "pending" && (
                        <Button size="icon" variant="ghost" onClick={() => updateStatus(td.id, "confirmed")}>
                          <Check className="h-4 w-4 text-green-500" />
                        </Button>
                      )}
                      {td.status === "confirmed" && (
                        <Button size="icon" variant="ghost" onClick={() => updateStatus(td.id, "completed")}>
                          <Check className="h-4 w-4 text-green-500" />
                        </Button>
                      )}
                      {td.status !== "completed" && td.status !== "cancelled" && (
                        <Button size="icon" variant="ghost" onClick={() => updateStatus(td.id, "cancelled")}>
                          <X className="h-4 w-4 text-destructive" />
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

export default AdminTestDrives;
