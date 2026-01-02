import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Payment = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [registrationId, setRegistrationId] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("monthly");
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    // Get registration ID from localStorage
    const storedId = localStorage.getItem("registration_id");
    if (storedId) {
      setRegistrationId(storedId);
    }
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    try {
      const response = await axios.get(`${API}/programs`);
      setPrograms(response.data);
    } catch (error) {
      console.error("Error fetching programs:", error);
    }
  };

  const handlePayment = async () => {
    if (!registrationId) {
      toast.error("No registration found. Please register first.");
      navigate("/register");
      return;
    }

    setLoading(true);

    try {
      const originUrl = window.location.origin;
      const response = await axios.post(`${API}/payments/checkout/session`, {
        registration_id: registrationId,
        package_type: selectedPackage,
        origin_url: originUrl,
      });

      if (response.data.url) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast.error("Payment initiation failed. Please try again.");
      setLoading(false);
    }
  };

  const monthlyProgram = programs.find((p) => p.type === "monthly");

  return (
    <div className="min-h-screen bg-gray-50">
      <section
        className="bg-[#0A1128] text-white py-20"
        data-testid="payment-hero"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-anton uppercase tracking-wide mb-4">
            Complete Payment
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl">
            Proceed to secure checkout for your monthly training program.
          </p>
        </div>
      </section>

      <section className="py-20" data-testid="payment-options">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] mb-8">
            <h2 className="text-2xl font-anton uppercase mb-6">Monthly Training Program</h2>

            {monthlyProgram && (
              <div
                data-testid="payment-option-monthly"
                className="p-6 border-2 border-[#00E055] bg-[#00E055]/10 mb-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-anton uppercase mb-2">
                      {monthlyProgram.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">
                      {monthlyProgram.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-anton text-[#0A1128]">
                      R{monthlyProgram.price.toFixed(2)}
                    </div>
                    <div className="text-sm text-gray-500">per month</div>
                  </div>
                </div>
                <ul className="text-sm text-gray-600 space-y-2 mb-4">
                  {monthlyProgram.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-[#00E055] mr-2">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              onClick={handlePayment}
              data-testid="proceed-payment-button"
              disabled={loading}
              className="w-full bg-[#00E055] text-[#0A1128] font-anton uppercase tracking-wider px-8 py-4 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_#0A1128] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Processing..." : "Proceed to Payment"}
            </button>

            <p className="text-center text-sm text-gray-500 mt-4">
              Secure payment powered by Stripe
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Payment;