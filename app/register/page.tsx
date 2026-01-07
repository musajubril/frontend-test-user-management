import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Register for a new administrator account.",
};

import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101622] p-4 sm:p-6 lg:p-8 relative overflow-hidden font-display">
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-[#135bec]/5 blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-600/5 blur-[120px]"></div>
      </div>

      <RegisterForm />
    </div>
  );
}
