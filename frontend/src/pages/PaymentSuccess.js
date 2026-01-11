import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("checking");
  const [paymentDetails, setPaymentDetails] = useState(null);
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    if (sessionId) {
      pollPaymentStatus(sessionId, 0);
    } else {
      setStatus("error");
    }
  }, [sessionId]);

  const pollPaymentStatus = async (sessionId, attempts) => {
    const maxAttempts = 5;
    const pollInterval = 2000;

    if (attempts >= maxAttempts) {
      setStatus("timeout");
      return;
    }

    try {
      const response = await axios.get(
        `${API}/payments/checkout/status/${sessionId}`
      );
      const data = response.data;
      setPaymentDetails(data);

      if (data.payment_status === "paid") {
        setStatus("success");
        localStorage.removeItem("registration_id");
      } else if (data.status === "expired") {
        setStatus("expired");
      } else {
        setTimeout(() => pollPaymentStatus(sessionId, attempts + 1), pollInterval);
      }
    } catch (error) {
      console.error("Error checking payment status:", error);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] text-center"
          data-testid="payment-status-container"
        >
          {status === "checking" && (
            <div data-testid="payment-checking">
              <div className="text-5xl mb-4">⌛</div>
              <h1 className="text-3xl font-anton uppercase mb-4">
                Processing Payment
              </h1>
              <p className="text-gray-600">Please wait while we confirm your payment...</p>
            </div>
          )}

          {status === "success" && (
            <div data-testid="payment-success">
              <div className="text-5xl mb-4">✓</div>
              <h1 className="text-3xl font-anton uppercase mb-4 text-[#00E055]">
                Payment Successful!
              </h1>
              <p className="text-gray-600 mb-6">
                Thank you for your payment. Your registration is now complete!
              </p>
              {paymentDetails && (
                <div className="bg-gray-50 p-4 mb-6 text-left">
                  <p className="text-sm">
                    <strong>Amount:</strong> {paymentDetails.currency.toUpperCase()}{" "}
                    {(paymentDetails.amount_total / 100).toFixed(2)}
                  </p>
                  <p className="text-sm">
                    <strong>Status:</strong> {paymentDetails.payment_status}
                  </p>
                </div>
              )}
              <button
                onClick={() => navigate("/")} 
                data-testid="payment-success-home-button"
                className="bg-[#00E055] text-[#0A1128] font-anton uppercase tracking-wider px-8 py-4 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_#0A1128]"
              >
                Return Home
              </button>
            </div>
          )}

          {status === "expired" && (
            <div data-testid="payment-expired">
              <div className="text-5xl mb-4">⚠️</div>
              <h1 className="text-3xl font-anton uppercase mb-4">
                Session Expired
              </h1>
              <p className="text-gray-600 mb-6">
                Your payment session has expired. Please try again.
              </p>
              <button
                onClick={() => navigate("/payment")}
                data-testid="payment-expired-retry-button"
                className="bg-[#00E055] text-[#0A1128] font-anton uppercase tracking-wider px-8 py-4 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_#0A1128]"
              >
                Try Again
              </button>
            </div>
          )}

          {status === "error" && (
            <div data-testid="payment-error">
              <div className="text-5xl mb-4">❌</div>
              <h1 className="text-3xl font-anton uppercase mb-4">Error</h1>
              <p className="text-gray-600 mb-6">
                There was an error processing your payment. Please contact support.
              </p>
              <button
                onClick={() => navigate("/")}
                data-testid="payment-error-home-button"
                className="bg-[#00E055] text-[#0A1128] font-anton uppercase tracking-wider px-8 py-4 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_#0A1128]"
              >
                Return Home
              </button>
            </div>
          )}

          {status === "timeout" && (
            <div data-testid="payment-timeout">
              <div className="text-5xl mb-4">⌛</div>
              <h1 className="text-3xl font-anton uppercase mb-4">Timeout</h1>
              <p className="text-gray-600 mb-6">
                Payment status check timed out. Please check your email for confirmation.
              </p>
              <button
                onClick={() => navigate("/")}
                data-testid="payment-timeout-home-button"
                className="bg-[#00E055] text-[#0A1128] font-anton uppercase tracking-wider px-8 py-4 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_#0A1128]"
              >
                Return Home
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;