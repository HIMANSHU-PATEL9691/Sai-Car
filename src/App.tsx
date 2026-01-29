import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "@/components/ScrollToTop";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CarsPage from "./pages/CarsPage";
import CarDetailPage from "./pages/CarDetailPage";
import SellCarPage from "./pages/SellCarPage";
import EMICalculatorPage from "./pages/EMICalculatorPage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import ComparePage from "./pages/ComparePage";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminCars from "./pages/admin/AdminCars";
import AdminInquiries from "./pages/admin/AdminInquiries";
import AdminTestDrives from "./pages/admin/AdminTestDrives";
import AdminSellRequests from "./pages/admin/AdminSellRequests";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        <BrowserRouter>
          {/* ✅ Scroll to top on route change */}
          <ScrollToTop />

          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/cars" element={<CarsPage />} />
            <Route path="/cars/:id" element={<CarDetailPage />} />
            <Route path="/sell-car" element={<SellCarPage />} />
            <Route path="/emi-calculator" element={<EMICalculatorPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/compare" element={<ComparePage />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/cars" element={<AdminCars />} />
            <Route path="/admin/inquiries" element={<AdminInquiries />} />
            <Route path="/admin/test-drives" element={<AdminTestDrives />} />
            <Route path="/admin/sell-requests" element={<AdminSellRequests />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
