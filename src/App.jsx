import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import ProtectedRoute from "./components/common/ProtectedRoute";
import AdminRoute from "./components/common/AdminRoute";

// Main Pages (1-5)
import Home from "./pages/main/Home";
import AboutUs from "./pages/main/AboutUs";
import OurServices from "./pages/main/OurServices";
import Industries from "./pages/main/Industries";
import ContactUs from "./pages/main/ContactUs";

// Service Pages (6-15)
import WebDevelopment from "./pages/services/WebDevelopment";
import SoftwareDevelopment from "./pages/services/SoftwareDevelopment";
import MobileAppDevelopment from "./pages/services/MobileAppDevelopment";
import AndroidAppDevelopment from "./pages/services/AndroidAppDevelopment";
import IosAppDevelopment from "./pages/services/IosAppDevelopment";
import CloudComputing from "./pages/services/CloudComputing";
import AiMachineLearning from "./pages/services/AiMachineLearning";
import UiUxDesign from "./pages/services/UiUxDesign";
import EcommerceDevelopment from "./pages/services/EcommerceDevelopment";
import CrmErpDevelopment from "./pages/services/CrmErpDevelopment";

// Company Pages (16-20)
import Portfolio from "./pages/company/Portfolio";
import CaseStudies from "./pages/company/CaseStudies";
import OurProjects from "./pages/company/OurProjects";
import OurTeam from "./pages/company/OurTeam";
import Careers from "./pages/company/Careers";

// Additional Pages (21-25)
import BlogListing from "./pages/additional/BlogListing";
import BlogDetails from "./pages/additional/BlogDetails";
import Testimonials from "./pages/additional/Testimonials";
import Faqs from "./pages/additional/Faqs";
import RequestQuote from "./pages/additional/RequestQuote";

// Auth Pages (26-28+)
import { AuthProvider } from "./context/AuthContext";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import VerifyOtp from "./pages/auth/VerifyOtp";
import ResetPassword from "./pages/auth/ResetPassword";
import UserDashboard from "./pages/auth/UserDashboard";

// Admin Pages (29-30+)
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageInquiries from "./pages/admin/ManageInquiries";
import ManageBlogs from "./pages/admin/ManageBlogs";
import ManageProjects from "./pages/admin/ManageProjects";
import ManageTestimonials from "./pages/admin/ManageTestimonials";
import ManageCareers from "./pages/admin/ManageCareers";
import ManageUsers from "./pages/admin/ManageUsers";

function AppShell() {
  const location = useLocation();
  const isFullWidth =
    location.pathname === "/" ||
    location.pathname === "/about" ||
    location.pathname === "/services" ||
    location.pathname.startsWith("/services/") ||
    location.pathname === "/industries" ||
    location.pathname === "/contact" ||
    location.pathname === "/portfolio" ||
    location.pathname === "/case-studies" ||
    location.pathname === "/projects" ||
    location.pathname === "/team" ||
    location.pathname === "/careers" ||
    location.pathname === "/blogs" ||
    location.pathname.startsWith("/blogs/") ||
    location.pathname === "/testimonials" ||
    location.pathname === "/faqs" ||
    location.pathname === "/request-quote" ||
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/admin");

  const authRoutes = [
    "/login",
    "/admin/login",
    "/register",
    "/forgot-password",
    "/verify-otp",
    "/reset-password",
  ];
  const isAuthRoute = authRoutes.includes(location.pathname);

  const isDashboardRoute = location.pathname.startsWith("/dashboard");
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
      {!isDashboardRoute && !isAdminRoute && <Navbar />}
      <main
        className={
          isAuthRoute || isFullWidth
            ? "flex-1 w-full"
            : "flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12"
        }
      >
        <Routes>
          {/* Main */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/services" element={<OurServices />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/contact" element={<ContactUs />} />

          {/* Services */}
          <Route path="/services/web-development" element={<WebDevelopment />} />
          <Route path="/services/software-development" element={<SoftwareDevelopment />} />
          <Route path="/services/mobile-app-development" element={<MobileAppDevelopment />} />
          <Route path="/services/android-app-development" element={<AndroidAppDevelopment />} />
          <Route path="/services/ios-app-development" element={<IosAppDevelopment />} />
          <Route path="/services/cloud-computing" element={<CloudComputing />} />
          <Route path="/services/ai-machine-learning" element={<AiMachineLearning />} />
          <Route path="/services/ui-ux-design" element={<UiUxDesign />} />
          <Route path="/services/ecommerce-development" element={<EcommerceDevelopment />} />
          <Route path="/services/crm-erp-development" element={<CrmErpDevelopment />} />

          {/* Company */}
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/projects" element={<OurProjects />} />
          <Route path="/team" element={<OurTeam />} />
          <Route path="/careers" element={<Careers />} />

          {/* Additional */}
          <Route path="/blogs" element={<BlogListing />} />
          <Route path="/blogs/:slug" element={<BlogDetails />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/request-quote" element={<RequestQuote />} />

          {/* Auth */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/projects"
            element={
              <ProtectedRoute>
                <UserDashboard initialTab="projects" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/quotes"
            element={
              <ProtectedRoute>
                <UserDashboard initialTab="quotes" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/settings"
            element={
              <ProtectedRoute>
                <UserDashboard initialTab="settings" />
              </ProtectedRoute>
            }
          />

          {/* Admin (Protected — Admin Role Only) */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/inquiries"
            element={
              <AdminRoute>
                <ManageInquiries />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/blogs"
            element={
              <AdminRoute>
                <ManageBlogs />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/projects"
            element={
              <AdminRoute>
                <ManageProjects />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/testimonials"
            element={
              <AdminRoute>
                <ManageTestimonials />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/careers"
            element={
              <AdminRoute>
                <ManageCareers />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <AdminRoute>
                <ManageUsers />
              </AdminRoute>
            }
          />
        </Routes>
      </main>
      {!isAuthRoute && !isDashboardRoute && !isAdminRoute && <Footer />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
