import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Access your admin account.",
};

import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101622] p-4 relative overflow-hidden">
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[10%] -right-[5%] w-[500px] h-[500px] rounded-full bg-[#135bec]/10 blur-[100px] opacity-20"></div>
        <div className="absolute -bottom-[10%] -left-[5%] w-[400px] h-[400px] rounded-full bg-purple-500/10 blur-[100px] opacity-20"></div>
      </div>

      <LoginForm />
    </div>
  );
}
