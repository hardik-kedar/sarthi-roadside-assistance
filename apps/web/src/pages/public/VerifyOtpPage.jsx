import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import apiClient from "../../services/api-client";
import { useAuthStore } from "../../store/auth-store";

import { getRoleDashboardRoute } from "../../utils/role-redirect";

export default function VerifyOtpPage() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Temporary phone from login step
  const phone = sessionStorage.getItem(
    "sarthi_phone"
  );

  // Enterprise auth store
  const login = useAuthStore(
    (state) => state.login
  );

  // Safety: no phone = restart flow
  useEffect(() => {
    if (!phone) {
      navigate("/login", {
        replace: true,
      });
    }
  }, [phone, navigate]);

  const handleVerifyOtp = async () => {
    if (!otp || !phone) {
      alert(
        "Missing OTP or phone number"
      );
      return;
    }

    try {
      setLoading(true);

      const response =
        await apiClient.post(
          "/auth/verify-otp",
          {
            phone,
            otp,
          }
        );

      const data =
        response.data?.data ||
        response.data;

      const accessToken =
        data?.accessToken;

      const refreshToken =
        data?.refreshToken;

      const user =
        data?.user;

      if (
        !accessToken ||
        !user?.role
      ) {
        throw new Error(
          "Invalid authentication response"
        );
      }

      // Persist session
      login({
        user,
        accessToken,
        refreshToken,
      });

      // Cleanup temporary OTP step storage
      sessionStorage.removeItem(
        "sarthi_phone"
      );

      // Redirect by role
      navigate(
        getRoleDashboardRoute(
          user.role
        ),
        {
          replace: true,
        }
      );
    } catch (error) {
      console.error(
        "OTP verification failed:",
        error
      );

      alert(
        "Invalid or expired OTP"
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
          Verify OTP
        </h1>

        <p className="mt-2 text-sarthi-400">
          Enter the OTP sent to{" "}
          {phone ||
            "your phone"}
        </p>

        {/* OTP Input */}
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={(e) =>
            setOtp(
              e.target.value.replace(
                /\D/g,
                ""
              )
            )
          }
          className="mt-6 w-full rounded-xl border border-sarthi-600 bg-sarthi-700 px-4 py-3 text-center text-2xl tracking-[0.5em] text-sarthi-200 outline-none placeholder:text-sarthi-400"
        />

        {/* Verify CTA */}
        <button
          onClick={
            handleVerifyOtp
          }
          disabled={
            loading ||
            otp.length !== 6
          }
          className="mt-6 w-full rounded-xl bg-sarthi-200 px-4 py-3 font-bold text-sarthi-900 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading
            ? "Verifying..."
            : "Verify OTP"}
        </button>

        {/* Change Number */}
        <button
          onClick={() => {
            sessionStorage.removeItem(
              "sarthi_phone"
            );

            navigate(
              "/login"
            );
          }}
          className="mt-4 w-full rounded-xl border border-sarthi-600 px-4 py-3 text-sarthi-300 transition hover:bg-sarthi-700"
        >
          Change Phone Number
        </button>
      </div>
    </div>
  );
}