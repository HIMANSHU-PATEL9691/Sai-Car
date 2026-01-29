import { Car, Users, MessageSquare, Calendar, TrendingUp, IndianRupee, FileText, Eye } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const stats = [
  { icon: Car, label: "Total Cars", value: "142", change: "+12 this month", color: "text-blue-500" },
  { icon: MessageSquare, label: "New Inquiries", value: "28", change: "+5 today", color: "text-green-500" },
  { icon: Calendar, label: "Test Drives", value: "15", change: "3 pending", color: "text-orange-500" },
  { icon: FileText, label: "Sell Requests", value: "8", change: "2 new", color: "text-purple-500" },
];

const recentInquiries = [
  { id: 1, name: "Rahul Sharma", phone: "+91 98765 43210", car: "Maruti Swift VXI", time: "2 hours ago", status: "new" },
  { id: 2, name: "Priya Patel", phone: "+91 98765 43211", car: "Hyundai Creta SX", time: "5 hours ago", status: "contacted" },
  { id: 3, name: "Amit Kumar", phone: "+91 98765 43212", car: "Honda City ZX", time: "1 day ago", status: "new" },
];

const recentTestDrives = [
  { id: 1, name: "Sneha Desai", car: "Tata Nexon XZ+", date: "Today, 3:00 PM", status: "confirmed" },
  { id: 2, name: "Vikram Singh", car: "Kia Seltos HTX", date: "Tomorrow, 11:00 AM", status: "pending" },
  { id: 3, name: "Anjali Mehta", car: "Maruti Baleno", date: "Jan 30, 4:00 PM", status: "pending" },
];

const topCars = [
  { id: 1, name: "Maruti Swift VXI", views: 245, inquiries: 12, image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=100&h=80&fit=crop" },
  { id: 2, name: "Hyundai Creta SX", views: 198, inquiries: 8, image: "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=100&h=80&fit=crop" },
  { id: 3, name: "Honda City ZX", views: 156, inquiries: 6, image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=100&h=80&fit=crop" },
];

const AdminDashboard = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Welcome */}
        <div>
          <h1 className="text-2xl font-bold">Welcome back, Admin!</h1>
          <p className="text-muted-foreground">Here's what's happening with your showroom today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <Card key={idx}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Inquiries */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Recent Inquiries</CardTitle>
              <Button asChild variant="outline" size="sm">
                <Link to="/admin/inquiries">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentInquiries.map((inquiry) => (
                  <div key={inquiry.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{inquiry.name}</p>
                        <p className="text-xs text-muted-foreground">{inquiry.car}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={inquiry.status === "new" ? "default" : "secondary"}>
                        {inquiry.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{inquiry.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Test Drives */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Test Drives</CardTitle>
              <Button asChild variant="outline" size="sm">
                <Link to="/admin/test-drives">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTestDrives.map((td) => (
                  <div key={td.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-sm">{td.name}</p>
                      <Badge variant={td.status === "confirmed" ? "default" : "secondary"}>
                        {td.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{td.car}</p>
                    <p className="text-xs text-primary font-medium mt-1">{td.date}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performing Cars */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Top Performing Cars</CardTitle>
            <Button asChild variant="outline" size="sm">
              <Link to="/admin/cars">Manage Cars</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-muted-foreground border-b">
                    <th className="pb-3 font-medium">Car</th>
                    <th className="pb-3 font-medium">Views</th>
                    <th className="pb-3 font-medium">Inquiries</th>
                    <th className="pb-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {topCars.map((car) => (
                    <tr key={car.id} className="border-b last:border-0">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <img src={car.image} alt={car.name} className="w-16 h-12 rounded object-cover" />
                          <span className="font-medium text-sm">{car.name}</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-1 text-sm">
                          <Eye className="h-4 w-4 text-muted-foreground" />
                          {car.views}
                        </div>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-1 text-sm">
                          <MessageSquare className="h-4 w-4 text-muted-foreground" />
                          {car.inquiries}
                        </div>
                      </td>
                      <td className="py-4">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
