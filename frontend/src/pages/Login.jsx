
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../components/auth/AuthLayout";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

const Login = () => {
  const navigate = useNavigate();

  const [loginRole, setLoginRole] = useState("admin");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleRoleChange = (role) => {
    setLoginRole(role);
    setFormData({
      email: "",
      password: "",
    });
    setError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your login credentials.");
      return;
    }

    // Temporary navigation until backend authentication is implemented.
    navigate("/", {
      state: {
        role: loginRole,
        email: formData.email,
      },
    });
  };

  const isAdmin = loginRole === "admin";

  return (
    <AuthLayout>
      {/* Login Heading */}
      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.25em] text-[#9B7847] sm:text-xs">
          Welcome back
        </p>

        <h1 className="font-serif text-3xl font-medium tracking-tight text-[#29251F] sm:text-4xl xl:text-5xl">
          {isAdmin ? "Admin Sign in" : "Employee Sign in"}
        </h1>

        <p className="mt-2 text-xs leading-5 text-[#827B71] sm:mt-3 sm:text-sm sm:leading-6">
          {isAdmin
            ? "Welcome back! Sign in to manage your jewellery business."
            : "Welcome back! Enter your employee credentials to continue."}
        </p>
      </div>

      {/* Login Role Selector */}
      <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl border border-[#ebe8e1] bg-[#f5f3ee] p-1.5 sm:mt-7">
        <button
          type="button"
          onClick={() => handleRoleChange("admin")}
          aria-pressed={isAdmin}
          className={`rounded-lg px-3 py-3 text-xs font-medium transition-all duration-200 sm:text-sm ${
            isAdmin
              ? "bg-white text-[#9B7847] shadow-sm ring-1 ring-[#ebe8e1]"
              : "text-[#827B71] hover:bg-white/60 hover:text-[#29251F]"
          }`}
        >
          Sign in as Admin
        </button>

        <button
          type="button"
          onClick={() => handleRoleChange("employee")}
          aria-pressed={!isAdmin}
          className={`rounded-lg px-3 py-3 text-xs font-medium transition-all duration-200 sm:text-sm ${
            !isAdmin
              ? "bg-white text-[#9B7847] shadow-sm ring-1 ring-[#ebe8e1]"
              : "text-[#827B71] hover:bg-white/60 hover:text-[#29251F]"
          }`}
        >
          Sign in as Employee
        </button>
      </div>

      {/* Login Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-5 space-y-4 sm:mt-7 sm:space-y-5"
      >
        <Input
          label={isAdmin ? "Email Address" : "Employee ID / Email"}
          name="email"
          type="text"
          placeholder={
            isAdmin
              ? "you@example.com"
              : "Enter your employee ID or email"
          }
          value={formData.email}
          onChange={handleChange}
          autoComplete="username"
          required
        />

        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          autoComplete="current-password"
          required
        />

        {/* Validation Error */}
        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 sm:px-4 sm:py-3 sm:text-sm"
          >
            {error}
          </p>
        )}

        {/* Submit Button */}
        <Button type="submit" fullWidth className="py-3">
          {isAdmin ? "Sign In as Admin" : "Sign In as Employee"}
          <span aria-hidden="true"> →</span>
        </Button>
      </form>

      {/* Footer Information */}
      <p className="mt-5 text-center text-[11px] leading-5 text-[#a19a8f] sm:mt-6 sm:text-xs">
        {isAdmin
          ? "Administrator access to Jewellery Management System."
          : "Use the employee ID and password provided by your administrator."}
      </p>
    </AuthLayout>
  );
};

export default Login;
