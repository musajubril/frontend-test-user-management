"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import {
  MdPerson,
  MdEmail,
  MdLock,
  MdVisibility,
  MdOutlineVisibilityOff,
  MdLockReset,
} from "react-icons/md";
import { useState } from "react";

export default function RegisterPage() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(user);
  };
  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const handleToggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f6f8] dark:bg-[#101622] p-4 sm:p-6 lg:p-8 relative overflow-hidden font-display">
      {/* Background Decoration */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-[#135bec]/5 blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-600/5 blur-[120px]"></div>
      </div>

      <div className="w-full max-w-[480px] flex flex-col gap-6 relative z-10">
        <div className="flex flex-col gap-2 text-center sm:text-left">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Create your account
          </h1>
          <p className="text-slate-500 dark:text-[#9da6b9] text-sm">
            Start managing your users today by creating a new administrator
            profile.
          </p>
        </div>

        <Card className="bg-white dark:bg-[#1c212b] border-slate-200 dark:border-[#2d3748] shadow-sm p-6 sm:p-8">
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name" className="text-slate-900 dark:text-white">
                Full Name
              </Label>
              <div className="relative flex items-center">
                <MdPerson
                  className="absolute left-4 text-slate-400 dark:text-[#9da6b9]"
                  size={20}
                />
                <Input
                  id="name"
                  name="name"
                  value={user.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="pl-11 h-12 bg-slate-50 dark:bg-[#111418] border-slate-200 dark:border-[#3b4354] text-slate-900 dark:text-white focus-visible:ring-[#135bec]/50"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email" className="text-slate-900 dark:text-white">
                Email Address
              </Label>
              <div className="relative flex items-center">
                <MdEmail
                  className="absolute left-4 text-slate-400 dark:text-[#9da6b9]"
                  size={20}
                />
                <Input
                  id="email"
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  type="email"
                  className="pl-11 h-12 bg-slate-50 dark:bg-[#111418] border-slate-200 dark:border-[#3b4354] text-slate-900 dark:text-white focus-visible:ring-[#135bec]/50"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="password"
                className="text-slate-900 dark:text-white"
              >
                Password
              </Label>
              <div className="relative flex items-center">
                <MdLock
                  className="absolute left-4 text-slate-400 dark:text-[#9da6b9]"
                  size={20}
                />
                <Input
                  id="password"
                  name="password"
                  value={user.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  type={showPassword ? "text" : "password"}
                  className="pl-11 pr-12 h-12 bg-slate-50 dark:bg-[#111418] border-slate-200 dark:border-[#3b4354] text-slate-900 dark:text-white focus-visible:ring-[#135bec]/50"
                />
                <button
                  type="button"
                  onClick={handleTogglePasswordVisibility}
                  className="absolute right-4 text-slate-400 dark:text-[#9da6b9] hover:text-[#135bec] transition-colors flex items-center justify-center"
                >
                  {showPassword ? (
                    <MdOutlineVisibilityOff size={20} className="cursor-pointer" />
                  ) : (
                    <MdVisibility size={20} className="cursor-pointer" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="confirm-password"
                className="text-slate-900 dark:text-white"
              >
                Confirm Password
              </Label>
              <div className="relative flex items-center">
                <MdLockReset
                  className="absolute left-4 text-slate-400 dark:text-[#9da6b9]"
                  size={20}
                />
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  value={user.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  type={showConfirmPassword ? "text" : "password"}
                  className="pl-11 pr-12 h-12 bg-slate-50 dark:bg-[#111418] border-slate-200 dark:border-[#3b4354] text-slate-900 dark:text-white focus-visible:ring-[#135bec]/50"
                />
                <button
                  type="button"
                  onClick={handleToggleConfirmPasswordVisibility}
                  className="absolute right-4 text-slate-400 dark:text-[#9da6b9] hover:text-[#135bec] transition-colors flex items-center justify-center"
                >
                  {showConfirmPassword ? (
                    <MdOutlineVisibilityOff size={20} className="cursor-pointer" />
                  ) : (
                    <MdVisibility size={20} className="cursor-pointer" />
                  )}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <Button className="w-full h-12 bg-[#135bec] hover:bg-[#135bec]/90 text-sm font-bold shadow-md shadow-[#135bec]/20">
                Register
              </Button>
            </div>
          </form>
        </Card>

        <div className="text-center">
          <p className="text-sm text-slate-600 dark:text-[#9da6b9]">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-[#135bec]">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
