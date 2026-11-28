"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  LockKeyhole,
  PackageCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function LoginForm() {
  const [notice, setNotice] = useState("")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice("Sign-in is not connected to an authentication service yet.")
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
              Sign in to pick up where you left off and discover your next
              favorite find.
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
                Welcome back
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Sign in
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Enter your email and password to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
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
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    className="h-12 rounded-xl border-slate-200 bg-slate-50/70 px-4 pr-11 text-sm focus-visible:bg-white"
                  />
                  <LockKeyhole className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

              <Button
                type="submit"
                className="h-12 w-full rounded-xl bg-[#101c35] text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-violet-700"
              >
                Sign in
                <ArrowRight className="ml-1 size-4" />
              </Button>

              {notice && (
                <p
                  role="status"
                  className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-5 text-amber-900"
                >
                  {notice}
                </p>
              )}
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-violet-700 underline-offset-4 hover:underline"
              >
                Create an account
                <ArrowUpRight className="ml-0.5 inline size-3.5" />
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
