import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Attendance = () => {
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState([]);
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRecord, setNewRecord] = useState({
    date: new Date().toISOString().split("T")[0],
    status: "present",
    notes: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      navigate("/admin/login");
      return;
    }
    fetchRegistrations();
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
      const paidRegistrations = response.data.filter(
        (reg) => reg.payment_status === "paid"
      );
      setRegistrations(paidRegistrations);
    } catch (error) {
      console.error("Error fetching registrations:", error);
    }
  };

  const fetchAttendance = async (registrationId) => {
    try {
      const [recordsRes, statsRes] = await Promise.all([
        axios.get(`${API}/attendance/${registrationId}`),
        axios.get(`${API}/attendance/stats/${registrationId}`),
      ]);
      setAttendanceRecords(recordsRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error("Error fetching attendance:", error);
    }
  };

  const handleSelectRegistration = (registration) => {
    setSelectedRegistration(registration);
    fetchAttendance(registration.id);
    setShowAddForm(false);
  };

  const handleAddAttendance = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const childName = `${selectedRegistration.child.name} ${selectedRegistration.child.surname}`;
      await axios.post(
        `${API}/attendance`,
        {
          registration_id: selectedRegistration.id,
          child_name: childName,
          date: newRecord.date,
          status: newRecord.status,
          notes: newRecord.notes || null,
        },
        { headers: getAuthHeaders() }
      );

      toast.success("Attendance recorded!");
      setNewRecord({
        date: new Date().toISOString().split("T")[0],
        status: "present",
        notes: "",
      });
      setShowAddForm(false);
      fetchAttendance(selectedRegistration.id);
    } catch (error) {
      console.error("Error adding attendance:", error);
      toast.error("Failed to record attendance");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAttendance = async (attendanceId) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    try {
      await axios.delete(`${API}/attendance/${attendanceId}`, {
        headers: getAuthHeaders(),
      });
      toast.success("Attendance record deleted!");
      fetchAttendance(selectedRegistration.id);
    } catch (error) {
      console.error("Error deleting attendance:", error);
      toast.error("Failed to delete record");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0A1128] text-white py-8" data-testid="attendance-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-anton uppercase tracking-wide">
            Attendance Management
          </h1>
          <button
            onClick={() => navigate("/admin/dashboard")}
            data-testid="back-to-dashboard-button"
            className="bg-[#00E055] text-[#0A1128] font-anton uppercase px-6 py-2 hover:bg-[#00c24a] transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white border-2 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
              <h2 className="text-xl font-anton uppercase mb-4">
                Active Students
              </h2>
              {registrations.length === 0 ? (
                <p className="text-gray-500" data-testid="no-students">
                  No active students yet.
                </p>
              ) : (
                <div className="space-y-2">
                  {registrations.map((reg) => (
                    <button
                      key={reg.id}
                      data-testid={`student-${reg.id}`}
                      onClick={() => handleSelectRegistration(reg)}
                      className={`w-full text-left p-3 border-2 transition-all ${
                        selectedRegistration?.id === reg.id
                          ? "border-[#00E055] bg-[#00E055]/10"
                          : "border-gray-200 hover:border-[#00E055]/50"
                      }`}
                    >
                      <p className="font-medium">
                        {reg.child.name} {reg.child.surname}
                      </p>
                      <p className="text-sm text-gray-500">Age: {reg.child.age}</p>
                      {reg.child.school && (
                        <p className="text-sm text-gray-500">School: {reg.child.school}</p>
                      )}
                      {reg.child.preferred_position && (
                        <p className="text-sm text-[#00E055]">Position: {reg.child.preferred_position}</p>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            {!selectedRegistration ? (
              <div
                className="bg-white border-2 border-black p-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] text-center"
                data-testid="no-selection"
              >
                <p className="text-gray-500 text-lg">
                  Select a student to view and manage attendance
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {stats && (
                  <div className="bg-white border-2 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]" data-testid="attendance-stats">
                    <h2 className="text-xl font-anton uppercase mb-4">
                      Attendance Statistics - {stats.child_name}
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-gray-50">
                        <p className="text-3xl font-anton text-[#0A1128]">
                          {stats.total_sessions}
                        </p>
                        <p className="text-sm text-gray-600">Total Sessions</p>
                      </div>
                      <div className="text-center p-4 bg-green-50">
                        <p className="text-3xl font-anton text-green-600">
                          {stats.present}
                        </p>
                        <p className="text-sm text-gray-600">Present</p>
                      </div>
                      <div className="text-center p-4 bg-red-50">
                        <p className="text-3xl font-anton text-red-600">
                          {stats.absent}
                        </p>
                        <p className="text-sm text-gray-600">Absent</p>
                      </div>
                      <div className="text-center p-4 bg-yellow-50">
                        <p className="text-3xl font-anton text-yellow-600">
                          {stats.late}
                        </p>
                        <p className="text-sm text-gray-600">Late</p>
                      </div>
                    </div>
                    <div className="mt-4 p-4 bg-[#00E055]/10 border-2 border-[#00E055]">
                      <p className="text-center">
                        <span className="text-2xl font-anton text-[#0A1128]">
                          {stats.attendance_rate}%
                        </span>
                        <span className="text-sm text-gray-600 ml-2">
                          Attendance Rate
                        </span>
                      </p>
                    </div>
                  </div>
                )}

                <div className="bg-white border-2 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-anton uppercase">
                      Attendance Records
                    </h2>
                    <button
                      onClick={() => setShowAddForm(!showAddForm)}
                      data-testid="toggle-add-form-button"
                      className="bg-[#00E055] text-[#0A1128] font-anton uppercase text-sm px-6 py-2 hover:bg-[#00c24a] transition-colors"
                    >
                      {showAddForm ? "Cancel" : "+ Add Record"}
                    </button>
                  </div>

                  {showAddForm && (
                    <form
                      onSubmit={handleAddAttendance}
                      data-testid="add-attendance-form"
                      className="mb-6 p-4 bg-gray-50 border-2 border-gray-200"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Date *
                          </label>
                          <input
                            type="date"
                            data-testid="attendance-date-input"
                            required
                            value={newRecord.date}
                            onChange={(e) =>
                              setNewRecord({ ...newRecord, date: e.target.value })
                            }
                            className="input-field"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Status *
                          </label>
                          <select
                            data-testid="attendance-status-select"
                            required
                            value={newRecord.status}
                            onChange={(e) =>
                              setNewRecord({ ...newRecord, status: e.target.value })
                            }
                            className="input-field"
                          >
                            <option value="present">Present</option>
                            <option value="absent">Absent</option>
                            <option value="late">Late</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Notes
                          </label>
                          <input
                            type="text"
                            data-testid="attendance-notes-input"
                            value={newRecord.notes}
                            onChange={(e) =>
                              setNewRecord({ ...newRecord, notes: e.target.value })
                            }
                            className="input-field"
                            placeholder="Optional notes"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        data-testid="submit-attendance-button"
                        disabled={loading}
                        className="w-full bg-[#00E055] text-[#0A1128] font-anton uppercase px-6 py-3 hover:bg-[#00c24a] transition-colors disabled:opacity-50"
                      >
                        {loading ? "Recording..." : "Record Attendance"}
                      </button>
                    </form>
                  )}

                  {attendanceRecords.length === 0 ? (
                    <p className="text-gray-500 text-center py-8" data-testid="no-records">
                      No attendance records yet.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {attendanceRecords.map((record) => (
                        <div
                          key={record.id}
                          data-testid={`attendance-record-${record.id}`}
                          className="flex justify-between items-center p-4 border-2 border-gray-200"
                        >
                          <div className="flex-1">
                            <p className="font-medium">
                              {new Date(record.date).toLocaleDateString("en-ZA", {
                                weekday: "short",
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </p>
                            {record.notes && (
                              <p className="text-sm text-gray-600">{record.notes}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-4">
                            <span
                              className={`px-3 py-1 text-xs font-anton uppercase ${
                                record.status === "present"
                                  ? "bg-green-100 text-green-700"
                                  : record.status === "absent"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}
                            >
                              {record.status}
                            </span>
                            <button
                              onClick={() => handleDeleteAttendance(record.id)}
                              data-testid={`delete-attendance-${record.id}`}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
