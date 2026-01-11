import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    parent_name: "",
    parent_surname: "",
    parent_email: "",
    parent_phone: "",
    child_name: "",
    child_surname: "",
    child_age: "",
    child_id_number: "",
    child_medical_info: "",
    child_preferred_position: "",
    child_school: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const registrationData = {
        parent_name: formData.parent_name,
        parent_surname: formData.parent_surname,
        parent_email: formData.parent_email,
        parent_phone: formData.parent_phone,
        child: {
          name: formData.child_name,
          surname: formData.child_surname,
          age: parseInt(formData.child_age),
          id_number: formData.child_id_number,
          medical_info: formData.child_medical_info,
          preferred_position: formData.child_preferred_position,
          school: formData.child_school,
        },
      };

      const response = await axios.post(`${API}/registrations`, registrationData);
      toast.success("Registration successful!");
      
      // Store registration ID and navigate to payment
      localStorage.setItem("registration_id", response.data.id);
      setTimeout(() => {
        navigate("/payment");
      }, 1000);
    } catch (error) {
      console.error("Registration error:", error);
      toast.error("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section
        className="bg-[#0A1128] text-white py-20"
        data-testid="register-hero"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-anton uppercase tracking-wide mb-4">
            Register Your Child
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl">
            Join our academy and start the journey to hockey excellence.
          </p>
        </div>
      </section>

      <section className="py-20" data-testid="register-form-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Annual Registration Fee Notice */}
          <div className="bg-[#00E055] text-[#0A1128] border-2 border-black p-6 mb-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
            <h2 className="text-2xl font-anton uppercase mb-3">Annual Registration Fee</h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg mb-2">
                  <strong>One-time annual registration fee:</strong> R250.00
                </p>
                <p className="text-sm">
                  This covers registration and administration for the year.
                </p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-anton">R250</div>
                <div className="text-sm">per year</div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            data-testid="registration-form"
            className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]"
          >
            <h2 className="text-2xl font-anton uppercase mb-6 border-b-2 border-[#00E055] pb-2">
              Parent Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="parent_name">
                  Parent Name *
                </label>
                <input
                  type="text"
                  id="parent_name"
                  name="parent_name"
                  data-testid="parent-name-input"
                  required
                  value={formData.parent_name}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="parent_surname">
                  Parent Surname *
                </label>
                <input
                  type="text"
                  id="parent_surname"
                  name="parent_surname"
                  data-testid="parent-surname-input"
                  required
                  value={formData.parent_surname}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="parent_email">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="parent_email"
                  name="parent_email"
                  data-testid="parent-email-input"
                  required
                  value={formData.parent_email}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="parent_phone">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="parent_phone"
                  name="parent_phone"
                  data-testid="parent-phone-input"
                  required
                  value={formData.parent_phone}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>

            <h2 className="text-2xl font-anton uppercase mb-6 border-b-2 border-[#00E055] pb-2">
              Child Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="child_name">
                  Child Name *
                </label>
                <input
                  type="text"
                  id="child_name"
                  name="child_name"
                  data-testid="child-name-input"
                  required
                  value={formData.child_name}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="child_surname">
                  Child Surname *
                </label>
                <input
                  type="text"
                  id="child_surname"
                  name="child_surname"
                  data-testid="child-surname-input"
                  required
                  value={formData.child_surname}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="child_age">
                  Age *
                </label>
                <input
                  type="number"
                  id="child_age"
                  name="child_age"
                  data-testid="child-age-input"
                  required
                  min="5"
                  max="18"
                  value={formData.child_age}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="child_id_number">
                  ID Number *
                </label>
                <input
                  type="text"
                  id="child_id_number"
                  name="child_id_number"
                  data-testid="child-id-input"
                  required
                  value={formData.child_id_number}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="child_school">
                  School Attending *
                </label>
                <input
                  type="text"
                  id="child_school"
                  name="child_school"
                  data-testid="child-school-input"
                  required
                  placeholder="Enter school name"
                  value={formData.child_school}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="child_preferred_position">
                  Preferred Position *
                </label>
                <select
                  id="child_preferred_position"
                  name="child_preferred_position"
                  data-testid="child-position-input"
                  required
                  value={formData.child_preferred_position}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select a position</option>
                  <option value="Goalkeeper">Goalkeeper</option>
                  <option value="Fullback">Fullback (Defender)</option>
                  <option value="Halfback">Halfback (Midfielder)</option>
                  <option value="Inner">Inner (Inside Forward)</option>
                  <option value="Wing">Wing (Outside Forward)</option>
                  <option value="Centre Forward">Centre Forward (Striker)</option>
                  <option value="Sweeper">Sweeper</option>
                  <option value="Not Sure">Not Sure Yet</option>
                </select>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium mb-2" htmlFor="child_medical_info">
                Medical Information *
              </label>
              <textarea
                id="child_medical_info"
                name="child_medical_info"
                data-testid="child-medical-input"
                required
                rows="4"
                placeholder="Please provide any allergies, medical conditions, or important health information..."
                value={formData.child_medical_info}
                onChange={handleChange}
                className="textarea-field"
              />
            </div>

            <button
              type="submit"
              data-testid="registration-submit-button"
              disabled={loading}
              className="w-full bg-[#00E055] text-[#0A1128] font-anton uppercase tracking-wider px-8 py-4 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_#0A1128] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Complete Registration"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Register;