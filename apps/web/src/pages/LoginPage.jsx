import { useState } from "react";
import { useNavigate } from "react-router-dom";

import apiClient from "../../services/api-client";

export default function LoginPage() {
  const [phone, setPhone] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const navigate = useNavigate();

  const handleRequestOtp =
    async () => {
      // Basic India mobile validation
      if (
        !/^[6-9]\d{9}$/.test(
          phone
        )
      ) {
        alert(
          "Enter a valid 10-digit phone number"
        );
        return;
      }

      try {
        setLoading(true);

        await apiClient.post(
          "/auth/request-otp",
          {
            phone,
          }
        );

        // Temporary onboarding step
        sessionStorage.setItem(
          "sarthi_phone",
          phone
        );

        navigate(
          "/verify-otp",
          {
            replace: true,
          }
        );
      } catch (error) {
        console.error(
          "OTP request failed:",
          error
        );

        alert(
          "Failed to send OTP"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="flex min-h-screen items-center justify-center bg-sarthi-900 px-6 text-sarthi-200">
      
      <div className="w-full max-w-md rounded-3xl border border-sarthi-700 bg-sarthi-800 p-8 shadow-2xl">
        
        {/* Header */}
        <h1 className="text-3xl font-bold">
          Login / Sign Up
        </h1>

        <p className="mt-2 text-sarthi-400">
          Enter your mobile number to continue with Sarthi.
        </p>

        {/* Phone */}
        <input
          type="tel"
          inputMode="numeric"
          maxLength={10}
          placeholder="Enter 10-digit mobile number"
          value={phone}
          onChange={(e) =>
            setPhone(
              e.target.value.replace(
                /\D/g,
                ""
              )
            )
          }
          className="mt-6 w-full rounded-xl border border-sarthi-600 bg-sarthi-700 px-4 py-3 text-lg text-sarthi-200 outline-none placeholder:text-sarthi-400"
        />

        {/* CTA */}
        <button
          onClick={
            handleRequestOtp
          }
          disabled={
            loading ||
            phone.length !== 10
          }
          className="mt-6 w-full rounded-xl bg-sarthi-200 px-4 py-3 font-bold text-sarthi-900 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading
            ? "Sending OTP..."
            : "Send OTP"}
        </button>

        {/* Legal */}
        <p className="mt-4 text-center text-xs text-sarthi-400">
          By continuing, you agree to Sarthi’s Terms and Safety policies.
        </p>
      </div>
    </div>
  );
}