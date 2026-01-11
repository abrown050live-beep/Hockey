import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("registrations");
  const [registrations, setRegistrations] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newPhoto, setNewPhoto] = useState({ url: "", caption: "" });

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      navigate("/admin/login");
      return;
    }
    fetchRegistrations();
    fetchPhotos();
  }, [navigate]);

  const getAuthHeaders = () => {
    const token = localStorage.getItem("admin_token");
    return {
      Authorization: `Bearer ${token}`,
    };
  };

  const fetchRegistrations = async () => {
    try {
      const response = await axios.get(`${API}/registrations`, {
        headers: getAuthHeaders(),
      });
      setRegistrations(response.data);
    } catch (error) {
      console.error("Error fetching registrations:", error);
    }
  };

  const fetchPhotos = async () => {
    try {
      const response = await axios.get(`${API}/gallery`);
      setPhotos(response.data);
    } catch (error) {
      console.error("Error fetching photos:", error);
    }
  };

  const handleAddPhoto = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        `${API}/gallery`,
        newPhoto,
        { headers: getAuthHeaders() }
      );
      toast.success("Photo added successfully!");
      setNewPhoto({ url: "", caption: "" });
      fetchPhotos();
    } catch (error) {
      console.error("Error adding photo:", error);
      toast.error("Failed to add photo");
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePhoto = async (photoId) => {
    if (!window.confirm("Are you sure you want to delete this photo?")) {
      return;
    }

    try {
      await axios.delete(`${API}/gallery/${photoId}`, {
        headers: getAuthHeaders(),
      });
      toast.success("Photo deleted successfully!");
      fetchPhotos();
    } catch (error) {
      console.error("Error deleting photo:", error);
      toast.error("Failed to delete photo");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_username");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section
        className="bg-[#0A1128] text-white py-8"
        data-testid="admin-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-anton uppercase tracking-wide">
            Admin Dashboard
          </h1>
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/admin/attendance")}
              data-testid="admin-attendance-button"
              className="bg-[#00E055] text-[#0A1128] font-anton uppercase px-6 py-2 hover:bg-[#00c24a] transition-colors"
            >
              Attendance
            </button>
            <button
              onClick={handleLogout}
              data-testid="admin-logout-button"
              className="bg-transparent border-2 border-white text-white font-anton uppercase px-6 py-2 hover:bg-white hover:text-[#0A1128] transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-2 mb-8 border-b-2 border-gray-200" data-testid="admin-tabs">
          <button
            onClick={() => setActiveTab("registrations")}
            data-testid="tab-registrations"
            className={`px-6 py-3 font-anton uppercase text-sm ${
              activeTab === "registrations"
                ? "border-b-4 border-[#00E055] text-[#0A1128]"
                : "text-gray-500 hover:text-[#0A1128]"
            }`}
          >
            Registrations ({registrations.length})
          </button>
          <button
            onClick={() => setActiveTab("gallery")}
            data-testid="tab-gallery"
            className={`px-6 py-3 font-anton uppercase text-sm ${
              activeTab === "gallery"
                ? "border-b-4 border-[#00E055] text-[#0A1128]"
                : "text-gray-500 hover:text-[#0A1128]"
            }`}
          >
            Gallery ({photos.length})
          </button>
        </div>

        {activeTab === "registrations" && (
          <div data-testid="registrations-tab">
            <h2 className="text-2xl font-anton uppercase mb-6">All Registrations</h2>
            {registrations.length === 0 ? (
              <p className="text-gray-500" data-testid="no-registrations">No registrations yet.</p>
            ) : (
              <div className="space-y-4">
                {registrations.map((reg) => (
                  <div
                    key={reg.id}
                    data-testid={`registration-${reg.id}`}
                    className="bg-white border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)]"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-anton uppercase text-lg mb-3 border-b border-gray-200 pb-2">
                          Parent Information
                        </h3>
                        <p>
                          <strong>Name:</strong> {reg.parent_name} {reg.parent_surname}
                        </p>
                        <p>
                          <strong>Email:</strong> {reg.parent_email}
                        </p>
                        <p>
                          <strong>Phone:</strong> {reg.parent_phone}
                        </p>
                      </div>
                      <div>
                        <h3 className="font-anton uppercase text-lg mb-3 border-b border-gray-200 pb-2">
                          Child Information
                        </h3>
                        <p>
                          <strong>Name:</strong> {reg.child.name} {reg.child.surname}
                        </p>
                        <p>
                          <strong>Age:</strong> {reg.child.age}
                        </p>
                        <p>
                          <strong>ID:</strong> {reg.child.id_number}
                        </p>
                        <p>
                          <strong>School:</strong> {reg.child.school || "N/A"}
                        </p>
                        <p>
                          <strong>Position:</strong> {reg.child.preferred_position || "N/A"}
                        </p>
                        <p>
                          <strong>Medical:</strong> {reg.child.medical_info}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <span
                        className={`inline-block px-3 py-1 text-xs font-anton uppercase ${
                          reg.payment_status === "paid"
                            ? "bg-[#00E055] text-[#0A1128]"
                            : "bg-gray-300 text-gray-700"
                        }`}
                      >
                        Payment: {reg.payment_status}
                      </span>
                      <span className="ml-4 text-sm text-gray-500">
                        Registered: {new Date(reg.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "gallery" && (
          <div data-testid="gallery-tab">
            <h2 className="text-2xl font-anton uppercase mb-6">Photo Gallery Management</h2>

            <div className="bg-white border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] mb-8">
              <h3 className="font-anton uppercase text-lg mb-4">Add New Photo</h3>
              <form onSubmit={handleAddPhoto} data-testid="add-photo-form">
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2" htmlFor="photo-url">
                    Photo URL *
                  </label>
                  <input
                    type="url"
                    id="photo-url"
                    data-testid="photo-url-input"
                    required
                    value={newPhoto.url}
                    onChange={(e) => setNewPhoto({ ...newPhoto, url: e.target.value })}
                    className="input-field"
                    placeholder="https://example.com/photo.jpg"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2" htmlFor="photo-caption">
                    Caption (optional)
                  </label>
                  <input
                    type="text"
                    id="photo-caption"
                    data-testid="photo-caption-input"
                    value={newPhoto.caption}
                    onChange={(e) => setNewPhoto({ ...newPhoto, caption: e.target.value })}
                    className="input-field"
                    placeholder="Photo description"
                  />
                </div>
                <button
                  type="submit"
                  data-testid="add-photo-button"
                  disabled={loading}
                  className="bg-[#00E055] text-[#0A1128] font-anton uppercase tracking-wider px-8 py-3 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_#0A1128] disabled:opacity-50"
                >
                  {loading ? "Adding..." : "Add Photo"}
                </button>
              </form>
            </div>

            <h3 className="font-anton uppercase text-lg mb-4">Current Photos</h3>
            {photos.length === 0 ? (
              <p className="text-gray-500" data-testid="no-photos">No photos yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {photos.map((photo) => (
                  <div
                    key={photo.id}
                    data-testid={`admin-photo-${photo.id}`}
                    className="relative bg-white border-2 border-black overflow-hidden"
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption || "Gallery photo"}
                      className="w-full h-64 object-cover"
                    />
                    <div className="p-3">
                      {photo.caption && (
                        <p className="text-sm text-gray-600 mb-2">{photo.caption}</p>
                      )}
                      <button
                        onClick={() => handleDeletePhoto(photo.id)}
                        data-testid={`delete-photo-${photo.id}`}
                        className="w-full bg-red-600 text-white font-anton uppercase text-xs px-4 py-2 hover:bg-red-700 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;