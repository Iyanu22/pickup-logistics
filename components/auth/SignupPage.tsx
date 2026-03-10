"use client";
import { useState } from "react";
import Navbar from "../Navbar";

type Role = "individual" | "ecommerce" | "smedan";
export default function SignupPage() {
  const [role, setRole] = useState<Role>("ecommerce");
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-md mx-auto mt-10 px-4 pb-20">
        {/* Heading */}
        <h1 className="text-2xl font-bold text-gray-800">Create Account</h1>
        <p className="text-sm text-gray-500 mt-1">
          Start managing your shipments more efficiently today.
        </p>
        {/* Role Selector */}
        <div className="flex gap-6 mt-4">
          {(["individual", "ecommerce", "smedan"] as Role[]).map((r) => (
            <label
              key={r}
              className="flex items-center gap-2 cursor-pointer capitalize text-sm"
            >
              <input
                type="radio"
                name="role"
                value={r}
                checked={role === r}
                onChange={() => setRole(r)}
                className="accent-orange-500"
              />
              {r === "ecommerce"
                ? "E-commerce"
                : r.charAt(0).toUpperCase() + r.slice(1)}
            </label>
          ))}
        </div>
        {/* Form page*/}
        <div className="flex flex-col gap-4 mt-6">
          <InputField label="Full name" />
          <InputField label="Email address" type="email" />

          {/* Double columns */}
          <div className="grid grid-cols-2 gap-4">
            <InputField label="Phone number" type="tel" />
            <InputField label="Company Name" />
          </div>
          <InputField label="Home Address" />
          <InputField label="Zip or postal code" />
          {/* Dropdown List for Country */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">
              Select your country
            </label>
            <select className="border border-gray-300 rounded px-3"></select>
          </div>
        </div>
      </div>
    </div>
  );
  function InputField({
    label,
    type = "text",
  }: {
    label: string;
    type?: string;
  }) {
    return (
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <input
          type={type}
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      </div>
    );
  }
}
