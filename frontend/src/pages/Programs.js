import { useState, useEffect } from "react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Programs = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    try {
      const response = await axios.get(`${API}/programs`);
      setPrograms(response.data);
    } catch (error) {
      console.error("Error fetching programs:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="programs-loading">
        <div className="text-2xl font-anton">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section
        className="bg-[#0A1128] text-white py-20"
        data-testid="programs-hero"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-anton uppercase tracking-wide mb-4">
            Our Programs
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl">
            Choose the training program that fits your goals and schedule.
          </p>
        </div>
      </section>

      <section className="py-20" data-testid="programs-list">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Annual Registration Fee Banner */}
          <div className="bg-[#00E055] text-[#0A1128] border-2 border-black p-6 mb-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="text-2xl font-anton uppercase mb-2">Annual Registration Fee</h3>
              <p className="text-lg">
                <strong>R250.00 per year</strong> - Covers registration, administration and insurance
              </p>
              <p className="text-sm mt-2">
                Plus monthly training fees below
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program) => (
              <div
                key={program.id}
                data-testid={`program-card-${program.type}`}
                className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.1)] transition-shadow"
              >
                <div className="mb-4">
                  <span className="inline-block bg-[#00E055] text-[#0A1128] font-anton uppercase text-sm px-4 py-1">
                    {program.type === "one_on_one" ? "1-ON-1" : program.type}
                  </span>
                </div>
                <h2 className="text-2xl font-anton uppercase mb-3">
                  {program.title}
                </h2>
                <p className="text-gray-600 mb-6">{program.description}</p>
                <div className="mb-6">
                  <div className="flex items-baseline mb-2">
                    <span className="text-4xl font-anton text-[#0A1128]">
                      R{program.price.toFixed(2)}
                    </span>
                    <span className="text-gray-500 ml-2">/ {program.duration}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {program.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-[#00E055] mr-2">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="/register"
                  data-testid={`program-register-${program.type}`}
                  className="block w-full bg-[#00E055] text-[#0A1128] font-anton uppercase tracking-wider px-8 py-4 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_#0A1128] text-center"
                >
                  Register Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;