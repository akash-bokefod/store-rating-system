import { useForm } from "react-hook-form";
import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import AdminMiniNav from "../components/AdminMiniNav";

function AdminAddStore() {
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setError("");
      setSuccess("");

      const res = await api.post("/store", {
        name: data.name,
        email: data.email,
        address: data.address,
        owner_id: data.owner_id,
      });

      setSuccess(res.data.message || "Store created successfully");

      reset();

      // redirect after success
      setTimeout(() => {
        navigate("/admin/stores");
      }, 1200);

    } catch (err) {
      setError(err.response?.data?.message || "Failed to create store");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <Header />
      <AdminMiniNav />

      <div className="flex justify-center items-center p-6">

        <div className="w-full max-w-lg bg-white p-6 rounded-xl shadow">

          <h2 className="text-2xl font-bold text-center mb-6">
            Add New Store
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            {/* STORE NAME */}
            <div>
              <input
                type="text"
                placeholder="Store Name"
                {...register("name", {
                  required: "Store name is required",
                  minLength: {
                    value: 20,
                    message: "Min 20 characters required",
                  },
                  maxLength: {
                    value: 60,
                    message: "Max 60 characters allowed",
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
                placeholder="Store Email"
                {...register("email", {
                  required: "Email is required",
                })}
                className="w-full border px-3 py-2 rounded-lg"
              />
              {errors.email && (
                <p className="text-red-500 text-xs">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* ADDRESS */}
            <div>
              <textarea
                placeholder="Store Address"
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

            {/* OWNER ID */}
            <div>
              <input
                type="number"
                placeholder="Owner ID"
                {...register("owner_id", {
                  required: "Owner ID is required",
                })}
                className="w-full border px-3 py-2 rounded-lg"
              />
              {errors.owner_id && (
                <p className="text-red-500 text-xs">
                  {errors.owner_id.message}
                </p>
              )}
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              {isSubmitting ? "Creating..." : "Create Store"}
            </button>

            {/* SUCCESS MESSAGE */}
            {success && (
              <p className="text-green-600 text-sm text-center">
                {success}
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

export default AdminAddStore;