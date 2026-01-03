import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminLogin = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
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
      const response = await axios.post(`${API}/admin/login`, formData);
      localStorage.setItem("admin_token", response.data.token);
      localStorage.setItem("admin_username", response.data.username);
      toast.success("Login successful!");
      navigate("/admin/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
      <div className="max-w-md w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]"
          data-testid="admin-login-form"
        >
          <h1 className="text-3xl font-anton uppercase text-center mb-6">
            Admin Login
          </h1>

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2" htmlFor="username">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                data-testid="admin-username-input"
                required
                value={formData.username}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                data-testid="admin-password-input"
                required
                value={formData.password}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            <button
              type="submit"
              data-testid="admin-login-button"
              disabled={loading}
              className="w-full bg-[#00E055] text-[#0A1128] font-anton uppercase tracking-wider px-8 py-4 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_#0A1128] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="mt-6 p-4 bg-gray-50 border border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Default credentials:
              <br />
              Username: <strong>admin</strong>
              <br />
              Password: <strong>admin123</strong>
            </p>
          </div>

          <div className="mt-4 text-center">
            <Link
              to="/admin/tutorial"
              className="text-sm text-[#00E055] hover:underline"
            >
              📖 Need help? View Admin Tutorial
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;