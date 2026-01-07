"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MdDashboard,
  MdGroup,
  MdSettings,
  MdAnalytics,
  MdDescription,
  MdAdminPanelSettings,
} from "react-icons/md";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect, useState } from "react";

export function Sidebar() {
  const pathname = usePathname();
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

  const links = [
    { href: "/dashboard", label: "Dashboard", icon: MdDashboard },
    { href: "/users", label: "Users", icon: MdGroup },
    { href: "/settings", label: "Settings", icon: MdSettings },
  ];

  const secondaryLinks = [
    { href: "/analytics", label: "Analytics", icon: MdAnalytics },
    { href: "/reports", label: "Reports", icon: MdDescription },
  ];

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
        <div className="my-2 border-t border-[#2b3446]"></div>
        {secondaryLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors group"
          >
            <link.icon
              className="group-hover:text-white transition-colors"
              size={20}
            />
            <span className="font-medium">{link.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-[#2b3446]">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
          <Avatar className="size-10 border border-[#2b3446]">
            <AvatarImage src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGzMIa76j7Jc-fFdMY4z5pAEOLsqngU6-9wazBMSMnSqhcQW2Z6a4LzW3ra7h5xf0PA7qfnbd-15h9Q74cjlz11T3nKARNwaxEn2ks1bTiV_YBgVNR2AHUk1kMLQdf5gIHp4fMga16AiKbaotvFyeIYFDVjZMwzfmgJ_1_-QeUmrfWULBOitF_7DIugirpVMkAmygk0ntFJMi7gTztn7P5f9EMFnHrsY78qQyBGADE2PFc9D6RdVmJWL7HWcFyzn9oOLxWCDLAnJ8" />
            <AvatarFallback>AM</AvatarFallback>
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
      </div>
    </aside>
  );
}
