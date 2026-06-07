import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

function ChangePassword() {
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await api.put("/auth/update-password", {
        oldPassword,
        newPassword,
      });

      setMessage(res.data.message || "Password updated successfully");

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <Header />

      <div className="flex items-center justify-center p-6">

        <div className="w-full max-w-md bg-white rounded-xl shadow p-6">

          <h2 className="text-2xl font-bold text-center mb-6">
            Change Password
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* OLD PASSWORD */}
            <div>
              <label className="text-sm text-gray-600">
                Old Password
              </label>

              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-green-500 outline-none"
                required
              />
            </div>

            {/* NEW PASSWORD */}
            <div>
              <label className="text-sm text-gray-600">
                New Password
              </label>

              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-green-500 outline-none"
                required
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="text-sm text-gray-600">
                Confirm Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-green-500 outline-none"
                required
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>

            {/* SUCCESS MESSAGE */}
            {message && (
              <p className="text-green-600 text-sm text-center">
                {message}
              </p>
            )}

            {/* ERROR MESSAGE */}
            {error && (
              <p className="text-red-500 text-sm text-center">
                {error}
              </p>
            )}

          </form>

        </div>

      </div>

    </div>
  );
}

export default ChangePassword;