import { useForm } from "react-hook-form";
import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import AdminMiniNav from "../components/AdminMiniNav";

function AdminAddUser() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setServerError("");
      setSuccessMsg("");

      const res = await api.post("/auth/admin/create-user", {
        name: data.name,
        email: data.email,
        password: data.password,
        address: data.address,
        role: data.role,
      });

      setSuccessMsg(res.data.message || "User created successfully");

      reset();

      setTimeout(() => {
        navigate("/admin/users");
      }, 1500);

    } catch (err) {
      setServerError(
        err.response?.data?.message || "Failed to create user"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <Header />
      <AdminMiniNav />

      <div className="flex justify-center items-center p-6">

        <div className="w-full max-w-lg bg-white p-6 rounded-xl shadow">

          <h2 className="text-2xl font-bold text-center mb-6">
            Add New User
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            {/* NAME */}
            <div>
              <input
                type="text"
                placeholder="Full Name"
                {...register("name", {
                  required: "Name is required",
                  minLength: {
                    value: 3,
                    message: "Minimum 3 characters required",
                  },
                  maxLength: {
                    value: 60,
                    message: "Maximum 60 characters allowed",
                  },
                })}
                className="w-full border px-3 py-2 rounded-lg"
              />
              {errors.name && (
                <p className="text-red-500 text-xs">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <input
                type="email"
                placeholder="Email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email format",
                  },
                })}
                className="w-full border px-3 py-2 rounded-lg"
              />
              {errors.email && (
                <p className="text-red-500 text-xs">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <input
                type="password"
                placeholder="Password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 8,
                    message: "Min 8 characters required",
                  },
                  maxLength: {
                    value: 16,
                    message: "Max 16 characters allowed",
                  },
                  pattern: {
                    value: /^(?=.*[A-Z])(?=.*[!@#$%^&*])/,
                    message:
                      "Must include 1 uppercase & 1 special character",
                  },
                })}
                className="w-full border px-3 py-2 rounded-lg"
              />
              {errors.password && (
                <p className="text-red-500 text-xs">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* ADDRESS */}
            <div>
              <textarea
                placeholder="Address"
                {...register("address", {
                  required: "Address is required",
                  maxLength: {
                    value: 400,
                    message: "Max 400 characters allowed",
                  },
                })}
                className="w-full border px-3 py-2 rounded-lg"
              />
              {errors.address && (
                <p className="text-red-500 text-xs">
                  {errors.address.message}
                </p>
              )}
            </div>

            {/* ROLE */}
            <div>
              <select
                {...register("role", {
                  required: "Role is required",
                })}
                className="w-full border px-3 py-2 rounded-lg"
              >
                <option value="">Select Role</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
                <option value="store_owner">Store Owner</option>
              </select>

              {errors.role && (
                <p className="text-red-500 text-xs">
                  {errors.role.message}
                </p>
              )}
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
            >
              {isSubmitting ? "Creating..." : "Create User"}
            </button>

            {/* SUCCESS */}
            {successMsg && (
              <p className="text-green-600 text-sm text-center">
                {successMsg}
              </p>
            )}

            {/* ERROR */}
            {serverError && (
              <p className="text-red-500 text-sm text-center">
                {serverError}
              </p>
            )}

          </form>

        </div>

      </div>

    </div>
  );
}

export default AdminAddUser;