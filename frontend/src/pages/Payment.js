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
  const [selectedPackage, setSelectedPackage] = useState("group");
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

  const groupProgram = programs.find((p) => p.type === "group");
  const oneOnOneProgram = programs.find((p) => p.type === "one_on_one");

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
            Select your training program and make payment via bank transfer.
          </p>
        </div>
      </section>

      <section className="py-20" data-testid="payment-options">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Annual Registration Fee Info */}
          <div className="bg-[#00E055] text-[#0A1128] border-2 border-black p-6 mb-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-anton uppercase mb-2">Annual Registration Fee</h3>
                <p className="text-sm">
                  <strong>R250.00</strong> - Covers registration and administration for the year
                </p>
              </div>
              <div className="text-3xl font-anton">R250</div>
            </div>
          </div>

          <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] mb-8">
            <h2 className="text-2xl font-anton uppercase mb-6">Select Training Program</h2>

            <div className="space-y-4 mb-8">
              {groupProgram && (
                <div
                  data-testid="payment-option-group"
                  onClick={() => setSelectedPackage("group")}
                  className={`p-6 border-2 cursor-pointer transition-all ${
                    selectedPackage === "group"
                      ? "border-[#00E055] bg-[#00E055]/10"
                      : "border-gray-300 hover:border-[#00E055]/50"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-start flex-1">
                      <input
                        type="radio"
                        name="package"
                        value="group"
                        checked={selectedPackage === "group"}
                        onChange={(e) => setSelectedPackage(e.target.value)}
                        className="mt-1 mr-3"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-anton uppercase mb-2">
                          {groupProgram.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3">
                          {groupProgram.description}
                        </p>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {groupProgram.features.slice(0, 3).map((feature, index) => (
                            <li key={index}>✓ {feature}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-2xl font-anton text-[#0A1128]">
                        R{groupProgram.price.toFixed(2)}
                      </div>
                      <div className="text-sm text-gray-500">per month</div>
                    </div>
                  </div>
                </div>
              )}

              {oneOnOneProgram && (
                <div
                  data-testid="payment-option-one-on-one"
                  onClick={() => setSelectedPackage("one_on_one")}
                  className={`p-6 border-2 cursor-pointer transition-all relative ${
                    selectedPackage === "one_on_one"
                      ? "border-[#00E055] bg-[#00E055]/10"
                      : "border-gray-300 hover:border-[#00E055]/50"
                  }`}
                >
                  <div className="absolute top-0 right-0 bg-[#00E055] text-[#0A1128] px-3 py-1 text-xs font-anton uppercase">
                    PERSONALIZED
                  </div>
                  <div className="flex justify-between items-start">
                    <div className="flex items-start flex-1">
                      <input
                        type="radio"
                        name="package"
                        value="one_on_one"
                        checked={selectedPackage === "one_on_one"}
                        onChange={(e) => setSelectedPackage(e.target.value)}
                        className="mt-1 mr-3"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-anton uppercase mb-2">
                          {oneOnOneProgram.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3">
                          {oneOnOneProgram.description}
                        </p>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {oneOnOneProgram.features.slice(0, 3).map((feature, index) => (
                            <li key={index}>✓ {feature}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-2xl font-anton text-[#0A1128]">
                        R{oneOnOneProgram.price.toFixed(2)}
                      </div>
                      <div className="text-sm text-gray-500">per month</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
            <h2 className="text-2xl font-anton uppercase mb-6 text-center">
              Banking Details
            </h2>

            <div className="bg-gray-50 border-2 border-gray-200 p-6 mb-6" data-testid="banking-details">
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b border-gray-300">
                  <span className="font-medium">Bank:</span>
                  <span className="text-right">FNB</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-300">
                  <span className="font-medium">Account Holder:</span>
                  <span className="text-right">Siyabonga Fafa Mashiane</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-300">
                  <span className="font-medium">Account Number:</span>
                  <span className="text-right font-anton text-lg">62231499824</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium">Account Type:</span>
                  <span className="text-right">Savings Account</span>
                </div>
              </div>
            </div>

            <div className="bg-[#00E055]/10 border-2 border-[#00E055] p-6">
              <h3 className="font-anton uppercase text-lg mb-3 text-[#0A1128]">
                Important: Payment Reference
              </h3>
              <p className="text-sm text-gray-700 mb-3">
                When making your payment, please use the following reference format:
              </p>
              <div className="bg-white border border-gray-300 p-4 mb-3">
                <p className="font-medium text-center">
                  Child's Name, Surname and Month
                </p>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                <strong>Example:</strong> Alice Johnson January
              </p>
              
              <div className="bg-white border-2 border-black p-4 mb-3">
                <h4 className="font-anton uppercase mb-2">Payment Breakdown:</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Annual Registration Fee:</span>
                    <span className="font-medium">R250.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly Training ({selectedPackage === "group" ? "Group" : "One-on-One"}):</span>
                    <span className="font-medium">{selectedPackage === "group" ? "R500.00" : "R700.00"}</span>
                  </div>
                  <div className="border-t-2 border-black pt-2 mt-2 flex justify-between font-anton text-lg">
                    <span>TOTAL FIRST PAYMENT:</span>
                    <span className="text-[#00E055]">{selectedPackage === "group" ? "R750.00" : "R950.00"}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  *From month 2 onwards, only pay monthly training fee ({selectedPackage === "group" ? "R500" : "R700"})
                </p>
              </div>
              
              <p className="text-xs text-gray-500 mt-4">
                After making the payment, please Whatsapp the pop to Coach Fafa on 076 671 3244.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Payment;