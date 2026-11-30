"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  LockKeyhole,
  LoaderCircle,
  PackageCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const roles = [
  { value: "customer", label: "Customer" },
  { value: "user", label: "User" },
  { value: "seller", label: "Seller" },
  { value: "admin", label: "Admin" },
]

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000"
).replace(/\/+$/, "")

function getResponseMessage(payload: unknown) {
  if (!payload || typeof payload !== "object") return undefined

  if ("message" in payload && typeof payload.message === "string") {
    return payload.message
  }
  if ("error" in payload && typeof payload.error === "string") {
    return payload.error
  }
  return undefined
}

export function SignupForm() {
  const [notice, setNotice] = useState("")
  const [noticeType, setNoticeType] = useState<"error" | "success">("error")
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    if (formData.get("password") !== formData.get("confirmPassword")) {
      setNoticeType("error")
      setNotice("Passwords do not match. Please check both password fields.")
      return
    }

    setNotice("")
    setIsSubmitting(true)

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          password: formData.get("password"),
          phone: formData.get("phone"),
          role: formData.get("role"),
        }),
      })

      let payload: unknown
      try {
        payload = await response.json()
      } catch {
        payload = undefined
      }

      if (!response.ok) {
        throw new Error(
          getResponseMessage(payload) ??
            `Registration failed (${response.status}). Please try again.`
        )
      }

      setNoticeType("success")
      setNotice(
        getResponseMessage(payload) ?? "Your account has been created."
      )
      form.reset()
    } catch (error) {
      setNoticeType("error")
      setNotice(
        error instanceof Error
          ? error.message
          : "Registration failed. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-[#f3f5fa] p-4 sm:p-8">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_100px_-40px_rgba(15,23,42,0.3)] md:min-h-[690px] md:grid-cols-[0.92fr_1.08fr]">
        <section className="relative isolate flex min-h-[280px] flex-col overflow-hidden bg-[#101c35] p-7 text-white sm:p-10 md:min-h-full md:p-12">
          <div className="pointer-events-none absolute -left-24 -top-24 -z-10 size-80 rounded-full bg-violet-500/30 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-28 -right-20 -z-10 size-80 rounded-full bg-cyan-400/20 blur-[90px]" />

          <Link href="/" className="inline-flex w-fit items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#ffd329] text-[#101c35]">
              <ShoppingBag className="size-5" strokeWidth={2.5} />
            </span>
            <span className="text-sm font-extrabold tracking-[0.16em]">
              MARKETPLACE
            </span>
          </Link>

          <div className="mt-10 max-w-md md:mt-16">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-white/80">
              <Sparkles className="size-3.5 text-[#ffd329]" />
              A better way to shop and sell
            </div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-[2.75rem]">
              Good things
              <br />
              start with
              <span className="text-[#ffd329]"> you.</span>
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300 sm:text-base">
              Create your account and discover a marketplace made for your
              next great find.
            </p>
          </div>

          <div className="mt-8 grid max-w-md grid-cols-2 gap-3 md:mt-auto md:pt-12">
            <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-sm">
              <PackageCheck className="mb-3 size-5 text-[#ffd329]" />
              <p className="text-sm font-semibold">Discover more</p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                Find products you&apos;ll love.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-sm">
              <BadgeCheck className="mb-3 size-5 text-[#ffd329]" />
              <p className="text-sm font-semibold">Make it yours</p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                Shop or grow your store.
              </p>
            </div>
          </div>

          <p className="mt-7 hidden text-xs text-slate-400 md:block">
            Your next favorite thing is just around the corner.
          </p>
        </section>

        <section className="flex items-center justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
          <div className="w-full max-w-lg">
            <div className="mb-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-600">
                Get started for free
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Create your account
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Join our community. It only takes a minute.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="full-name"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Full name
                  </label>
                  <Input
                    id="full-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Alex Morgan"
                    required
                    className="h-12 rounded-xl border-slate-200 bg-slate-50/70 px-4 text-sm focus-visible:bg-white"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Email address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    className="h-12 rounded-xl border-slate-200 bg-slate-50/70 px-4 text-sm focus-visible:bg-white"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="role"
                    className="text-sm font-semibold text-slate-700"
                  >
                    I want to join as
                  </label>
                  <select
                    id="role"
                    name="role"
                    defaultValue="customer"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                  >
                    {roles.map((role) => (
                      <option key={role.value} value={role.value}>
                        {role.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="phone"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Phone number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+1 (555) 000-0000"
                    required
                    className="h-12 rounded-xl border-slate-200 bg-slate-50/70 px-4 text-sm focus-visible:bg-white"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="password"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
                      minLength={8}
                      required
                      className="h-12 rounded-xl border-slate-200 bg-slate-50/70 px-4 pr-11 text-sm focus-visible:bg-white"
                    />
                    <LockKeyhole className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="confirm-password"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Confirm password
                  </label>
                  <Input
                    id="confirm-password"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    minLength={8}
                    required
                    className="h-12 rounded-xl border-slate-200 bg-slate-50/70 px-4 text-sm focus-visible:bg-white"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-xl bg-[#101c35] text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-violet-700"
              >
                {isSubmitting ? "Creating account..." : "Create account"}
                {isSubmitting ? (
                  <LoaderCircle className="ml-1 size-4 animate-spin" />
                ) : (
                  <ArrowRight className="ml-1 size-4" />
                )}
              </Button>

              {notice && (
                <p
                  role={noticeType === "error" ? "alert" : "status"}
                  className={`rounded-xl border px-4 py-3 text-sm leading-5 ${
                    noticeType === "error"
                      ? "border-red-200 bg-red-50 text-red-800"
                      : "border-emerald-200 bg-emerald-50 text-emerald-800"
                  }`}
                >
                  {notice}
                </p>
              )}
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-violet-700 underline-offset-4 hover:underline"
              >
                Sign in
                <ArrowUpRight className="ml-0.5 inline size-3.5" />
              </Link>
            </p>
            {/* <p className="mt-8 text-center text-xs leading-5 text-slate-400">
              By creating an account, you agree to our{" "}
              <a href="#terms" className="text-slate-600 underline">
                Terms
              </a>{" "}
              and{" "}
              <a href="#privacy" className="text-slate-600 underline">
                Privacy Policy
              </a>
              .
            </p> */}
          </div>
        </section>
      </div>
    </main>
  )
}
