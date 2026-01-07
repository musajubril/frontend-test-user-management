"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MdDashboard, MdAdminPanelSettings, MdLogout } from "react-icons/md";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getInitials } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState({
    name: "Alex Morgan",
    email: "admin@company.com",
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.name && parsed.email) {
          setCurrentUser(parsed);
        }
      } catch (e) {
        console.error("Failed to parse user from local storage");
      }
    }
  }, []);

  const handleLogout = () => {
    Cookies.remove("auth_token");
    // User data preserved in localStorage as per request
    router.push("/login");
  };

  const links = [{ href: "/users", label: "Dashboard", icon: MdDashboard }];

  return (
    <aside className="w-64 bg-[#18202f] border-r border-[#2b3446] flex flex-col hidden lg:flex h-screen fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="size-8 rounded bg-[#135bec] flex items-center justify-center text-white">
          <MdAdminPanelSettings size={20} />
        </div>
        <span className="font-bold text-lg tracking-tight text-white">
          AdminPanel
        </span>
      </div>

      <nav className="flex-1 px-4 py-4 flex flex-col gap-2 overflow-y-auto">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
                isActive
                  ? "bg-[#135bec] text-white shadow-lg shadow-[#135bec]/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <link.icon
                className={`transition-colors ${
                  isActive ? "text-white" : "group-hover:text-white"
                }`}
                size={20}
              />
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#2b3446]">
        <div className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors group">
          <div className="flex items-center gap-3 overflow-hidden">
            <Avatar className="size-10 border border-[#2b3446] bg-[#135bec]">
              <AvatarFallback className="text-white bg-transparent">
                {getInitials(currentUser.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-medium text-white truncate">
                {currentUser.name}
              </span>
              <span className="text-xs text-slate-400 truncate">
                {currentUser.email}
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="text-slate-400 hover:text-white transition-colors p-1"
            title="Log out"
          >
            <MdLogout size={20} />
          </button>
        </div>
      </div>
    </aside>
  );
}
