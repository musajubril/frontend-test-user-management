"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import Image from "next/image";
import { MdLock, MdVisibility, MdOutlineVisibilityOff } from "react-icons/md";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-[#101622] p-4 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[10%] -right-[5%] w-[500px] h-[500px] rounded-full bg-[#135bec]/10 blur-[100px] opacity-50 dark:opacity-20"></div>
        <div className="absolute -bottom-[10%] -left-[5%] w-[400px] h-[400px] rounded-full bg-purple-500/10 blur-[100px] opacity-50 dark:opacity-20"></div>
      </div>

      <Card className="w-full max-w-[480px] border-gray-200 dark:border-[#282e39] shadow-sm dark:shadow-none bg-white dark:bg-[#1c1f27] z-10 relative">
        <div className="px-8 pt-10 pb-4 text-center">
          <div className="mx-auto bg-[#135bec]/10 dark:bg-[#135bec]/20 w-12 h-12 rounded-full flex items-center justify-center mb-4">
            <MdLock className="text-[#135bec]" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
            Welcome back
          </h2>
          <p className="text-slate-500 dark:text-[#9da6b9]">
            Enter your credentials to access the management dashboard.
          </p>
        </div>

        <div className="px-8 pb-10 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="text-slate-900 dark:text-white">
              Email Address
            </Label>
            <Input
              id="email"
              placeholder="name@company.com"
              type="email"
              className="h-12 bg-white dark:bg-[#111318] border-[#d1d5db] dark:border-[#3b4354] focus-visible:ring-[#135bec]/50"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Label
                htmlFor="password"
                className="text-slate-900 dark:text-white"
              >
                Password
              </Label>
              <Link
                href="#"
                className="text-sm font-medium text-[#135bec] hover:text-blue-500"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Input
                id="password"
                placeholder="Enter your password"
                type={showPassword ? "text" : "password"}
                className="h-12 bg-white dark:bg-[#111318] border-[#d1d5db] dark:border-[#3b4354] focus-visible:ring-[#135bec]/50 pr-10"
              />
              <button
                type="button"
                onClick={handleTogglePasswordVisibility}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-[#9da6b9] hover:text-slate-700 dark:hover:text-white"
              >
                {showPassword ? (
                  <MdOutlineVisibilityOff size={20} />
                ) : (
                  <MdVisibility size={20} />
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-6 mt-2">
            <div className="flex items-center space-x-3 group">
              <Checkbox
                id="remember"
                className="data-[state=checked]:bg-[#135bec] border-[#d1d5db] dark:border-[#3b4354]"
              />
              <Label
                htmlFor="remember"
                className="text-slate-600 dark:text-[#9da6b9] font-medium cursor-pointer group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
              >
                Remember for 30 days
              </Label>
            </div>
            <Button className="w-full h-12 text-base font-bold shadow-md hover:shadow-lg">
              Sign In
            </Button>
          </div>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <Separator className="bg-[#e5e7eb] dark:bg-[#282e39]" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-[#1c1f27] px-2 text-slate-500 dark:text-[#9da6b9] text-sm font-normal normal-case">
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="text-[#135bec] font-medium hover:underline"
                >
                  Sign up
                </Link>
              </span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
