import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Programs from "./pages/Programs";
import Gallery from "./pages/Gallery";
import Payment from "./pages/Payment";
import PaymentSuccess from "./pages/PaymentSuccess";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import Attendance from "./pages/Attendance";
import InstallGuide from "./pages/InstallGuide";
import AdminTutorial from "./pages/AdminTutorial";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/payment/success" element={<PaymentSuccess />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/attendance" element={<Attendance />} />
          <Route path="/install-guide" element={<InstallGuide />} />
          <Route path="/admin/tutorial" element={<AdminTutorial />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;