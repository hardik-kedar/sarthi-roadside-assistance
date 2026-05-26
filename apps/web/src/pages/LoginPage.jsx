import { ArrowLeft, Mail, Lock } from "lucide-react";

import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

import {
  ROUTES,
  ROLES,
} from "../constants/routes";

import { useAuthStore } from "../store/auth-store";

export default function LoginPage() {
  const navigate =
    useNavigate();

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
      email: "",
      password: "",
      role: ROLES.USER,
    });

  const [error, setError] =
    useState("");

  const handleChange = (
    event
  ) => {
    setForm({
      ...form,

      [event.target.name]:
        event.target.value,
    });
  };

  const handleSubmit =
    async (event) => {
      event.preventDefault();

      setError("");

      try {
        await login({
          email:
            form.email,

          password:
            form.password,

          role:
            form.role,
        });

        navigate(
          getDashboardRoute()
        );
      } catch (error) {
        setError(
          error?.message ||
            error?.error ||
            "Login failed"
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
                Rescue Platform Access
              </div>

              <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
                Login to Sarthi
              </h1>

              <p className="mt-5 text-base leading-7 text-white/60 sm:text-lg">
                Secure email login for users,
                mechanics, and admins.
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
                  Login
                </p>

                <h2 className="mt-3 text-3xl font-black">
                  Continue with Email
                </h2>

                <p className="mt-2 text-white/55">
                  Enter your credentials
                  to continue.
                </p>
              </div>

              {/* EMAIL */}
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-white/70">
                  Email
                </span>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 focus-within:border-[#FF9F0A]">

                  <Mail
                    className="text-white/40"
                    size={20}
                  />

                  <input
                    type="email"
                    name="email"
                    value={
                      form.email
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="you@example.com"
                    className="w-full bg-transparent text-base text-white outline-none placeholder:text-white/25"
                  />
                </div>
              </label>

              {/* PASSWORD */}
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-white/70">
                  Password
                </span>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 focus-within:border-[#FF9F0A]">

                  <Lock
                    className="text-white/40"
                    size={20}
                  />

                  <input
                    type="password"
                    name="password"
                    value={
                      form.password
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Enter password"
                    className="w-full bg-transparent text-base text-white outline-none placeholder:text-white/25"
                  />
                </div>
              </label>

              {/* ROLE */}
              <div>
                <span className="mb-3 block text-sm font-semibold text-white/70">
                  Choose role
                </span>

                <div className="grid gap-3">

                  {[
                    ROLES.USER,
                    ROLES.MECHANIC,
                    ROLES.ADMIN,
                  ].map(
                    (role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            role,
                          })
                        }
                        className={`rounded-2xl border px-4 py-3 text-left transition ${
                          form.role ===
                          role
                            ? "border-[#FF9F0A] bg-[#FF9F0A]/10"
                            : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                        }`}
                      >
                        <span className="block font-bold capitalize">
                          {role}
                        </span>
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* ERROR */}
              {error ? (
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              ) : null}

              {/* BUTTON */}
              <Button
                type="submit"
                fullWidth
                disabled={
                  loading
                }
              >
                {loading
                  ? "Logging in..."
                  : "Login"}
              </Button>

              {/* REGISTER */}
              <button
                type="button"
                onClick={() =>
                  navigate(
                    ROUTES.PUBLIC
                      .REGISTER
                  )
                }
                className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 font-bold text-white/70 transition hover:bg-white/[0.06]"
              >
                Create Account
              </button>
            </form>
          </Card>
        </div>
      </div>
    </main>
  );
}