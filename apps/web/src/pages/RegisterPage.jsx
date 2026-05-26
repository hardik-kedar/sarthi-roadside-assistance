import {
  ArrowLeft,
  LockKeyhole,
  Mail,
  User2,
} from "lucide-react";

import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

import {
  ROLES,
  ROUTES,
} from "../constants/routes";

import { useAuthStore } from "../store/auth-store";

const roleOptions = [
  {
    value: ROLES.USER,
    label: "User",
    helper:
      "I need roadside help",
  },

  {
    value: ROLES.MECHANIC,
    label: "Mechanic",
    helper:
      "I provide rescue service",
  },
];

export default function RegisterPage() {
  const navigate =
    useNavigate();

  const register =
    useAuthStore(
      (state) =>
        state.register
    );

  const login =
    useAuthStore(
      (state) =>
        state.login
    );

  const getDashboardRoute =
    useAuthStore(
      (state) =>
        state.getDashboardRoute
    );

  const loading =
    useAuthStore(
      (state) =>
        state.loading
    );

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: ROLES.USER,
    });

  const [error, setError] =
    useState("");

  const handleChange = (
    field,
    value
  ) => {
    setForm((prev) => ({
      ...prev,

      [field]: value,
    }));
  };

  const handleSubmit =
    async (event) => {
      event.preventDefault();

      setError("");

      if (
        !form.name ||
        !form.email ||
        !form.password
      ) {
        setError(
          "Please fill all required fields."
        );

        return;
      }

      if (
        form.password.length <
        6
      ) {
        setError(
          "Password must be at least 6 characters."
        );

        return;
      }

      if (
        form.password !==
        form.confirmPassword
      ) {
        setError(
          "Passwords do not match."
        );

        return;
      }

      try {
        /* REGISTER */
        await register({
          name: form.name,

          email:
            form.email.toLowerCase(),

          password:
            form.password,

          role: form.role,
        });

        /* AUTO LOGIN */
        await login({
          email:
            form.email.toLowerCase(),

          password:
            form.password,

          role: form.role,
        });

        navigate(
          getDashboardRoute()
        );
      } catch (error) {
        setError(
          error?.message ||
            error?.error ||
            "Registration failed"
        );
      }
    };

  return (
    <main className="min-h-screen bg-[#0A0F18] px-4 py-6 text-white sm:px-6 lg:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-48px)] max-w-6xl items-center">
        <div className="grid w-full gap-5 lg:grid-cols-[1.05fr_0.95fr]">

          {/* LEFT */}
          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-2xl sm:p-8 lg:p-10">

            <Link
              to={
                ROUTES.PUBLIC
                  .LANDING
              }
              className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white"
            >
              <ArrowLeft size={16} />
              Back to Sarthi
            </Link>

            <div className="mt-12 max-w-xl">

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#30D158]/30 bg-[#30D158]/10 px-4 py-2 text-sm font-semibold text-[#30D158]">
                Secure email access
              </div>

              <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
                Join the rescue
                network.
              </h1>

              <p className="mt-5 text-base leading-7 text-white/60 sm:text-lg">
                Create your Sarthi
                account and access
                emergency roadside
                services.
              </p>
            </div>
          </section>

          {/* RIGHT */}
          <Card className="p-6 sm:p-8 lg:p-10">

            <form
              onSubmit={
                handleSubmit
              }
              className="space-y-6"
            >

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FF9F0A]">
                  Register
                </p>

                <h2 className="mt-3 text-3xl font-black">
                  Create account
                </h2>
              </div>

              {/* NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/70">
                  Full name
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3">

                  <User2
                    className="text-white/40"
                    size={20}
                  />

                  <input
                    type="text"
                    placeholder="John Doe"
                    value={
                      form.name
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        "name",
                        e.target.value
                      )
                    }
                    className="w-full bg-transparent text-white outline-none"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/70">
                  Email
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3">

                  <Mail
                    className="text-white/40"
                    size={20}
                  />

                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={
                      form.email
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        "email",
                        e.target.value
                      )
                    }
                    className="w-full bg-transparent text-white outline-none"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/70">
                  Password
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3">

                  <LockKeyhole
                    className="text-white/40"
                    size={20}
                  />

                  <input
                    type="password"
                    placeholder="••••••••"
                    value={
                      form.password
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        "password",
                        e.target.value
                      )
                    }
                    className="w-full bg-transparent text-white outline-none"
                  />
                </div>
              </div>

              {/* CONFIRM */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/70">
                  Confirm password
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3">

                  <LockKeyhole
                    className="text-white/40"
                    size={20}
                  />

                  <input
                    type="password"
                    placeholder="••••••••"
                    value={
                      form.confirmPassword
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        "confirmPassword",
                        e.target.value
                      )
                    }
                    className="w-full bg-transparent text-white outline-none"
                  />
                </div>
              </div>

              {/* ROLE */}
              <div>
                <span className="mb-3 block text-sm font-semibold text-white/70">
                  Choose role
                </span>

                <div className="grid gap-3">

                  {roleOptions.map(
                    (
                      option
                    ) => (
                      <button
                        key={
                          option.value
                        }
                        type="button"
                        onClick={() =>
                          handleChange(
                            "role",
                            option.value
                          )
                        }
                        className={`rounded-2xl border px-4 py-3 text-left transition ${
                          form.role ===
                          option.value
                            ? "border-[#FF9F0A] bg-[#FF9F0A]/10"
                            : "border-white/10 bg-white/[0.03]"
                        }`}
                      >
                        <span className="block font-bold">
                          {
                            option.label
                          }
                        </span>

                        <span className="mt-1 block text-sm text-white/50">
                          {
                            option.helper
                          }
                        </span>
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              )}

              {/* BUTTON */}
              <Button
                type="submit"
                fullWidth
                disabled={
                  loading
                }
              >
                {loading
                  ? "Creating Account..."
                  : "Create Account"}
              </Button>

              <Link
                to={
                  ROUTES.PUBLIC
                    .LOGIN
                }
                className="block text-center text-sm text-white/50 hover:text-white"
              >
                Already have an
                account? Login
              </Link>
            </form>
          </Card>
        </div>
      </div>
    </main>
  );
}