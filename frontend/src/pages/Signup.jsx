import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { api } from "../services/api";

function Signup() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onsubmit = async (data) => {
    try {
      await api.post("/auth/signup", data);
      alert("Account created successfully");

      navigate("/");
    } catch (err) {
      console.log(err);

      alert(
        err.response?.data?.message ||
        "Signup failed"
      );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <form
        onSubmit={handleSubmit(onsubmit)}
        className="w-full max-w-md bg-white p-6 rounded-xl shadow-md space-y-4"
      >

        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-2xl font-bold">
            Sign Up
          </h1>

          <p className="text-sm text-gray-500">
            Create your account
          </p>
        </div>

        {/* NAME */}
        <div>
          <input
            type="text"
            placeholder="Full Name"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 3,
                message:
                  "Name must be at least 3  characters",
              },
              maxLength: {
                value: 60,
                message:
                  "Name cannot exceed 60 characters",
              },
            })}
            className="w-full border px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {errors.name && (
            <p className="text-xs text-red-500 mt-1">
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
                value: /^\S+@\S+\.\S+$/,
                message: "Invalid email",
              },
            })}
            className="w-full border px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {errors.email && (
            <p className="text-xs text-red-500 mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* ADDRESS */}
        <div>
          <textarea
            rows="3"
            placeholder="Address"
            {...register("address", {
              required: "Address is required",
              maxLength: {
                value: 400,
                message:
                  "Address cannot exceed 400 characters",
              },
            })}
            className="w-full border px-3 py-2 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {errors.address && (
            <p className="text-xs text-red-500 mt-1">
              {errors.address.message}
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
              pattern: {
                value:
                  /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/,
                message:
                  "8-16 chars, 1 uppercase & 1 special character required",
              },
            })}
            className="w-full border px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {errors.password && (
            <p className="text-xs text-red-500 mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
        >
          {isSubmitting
            ? "Creating Account..."
            : "Sign Up"}
        </button>

        {/* LOGIN LINK */}
        <p className="text-xs text-center text-gray-500">
          Already have an account?{" "}
          <Link
            to="/"
            className="text-green-600 font-medium"
          >
            Login
          </Link>
        </p>

      </form>
    </div>
  );
}

export default Signup;
