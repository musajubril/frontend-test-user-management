import { MdAdminPanelSettings, MdSearch } from "react-icons/md";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";

export function TopHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-[#282e39] bg-[#111318] px-10 py-3 text-white">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4">
          <div className="size-8 flex items-center justify-center text-[#135bec]">
            <MdAdminPanelSettings size={30} />
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">
            User Management
          </h2>
        </div>
        <nav className="hidden md:flex items-center gap-9">
          <Link
            href="/users"
            className="text-[#9da6b9] hover:text-white text-sm font-medium leading-normal transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/users"
            className="text-white text-sm font-medium leading-normal"
          >
            Users
          </Link>
        </nav>
      </div>
      <div className="flex flex-1 justify-end gap-8 items-center">
        <div className="hidden md:flex flex-col min-w-40 !h-10 max-w-64 w-full">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9da6b9]">
              <MdSearch size={20} />
            </div>
            <input
              className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-[#135bec] border-none bg-[#282e39] h-full placeholder:text-[#9da6b9] px-4 pl-10 text-sm font-normal leading-normal transition-all"
              placeholder="Search users..."
            />
          </div>
        </div>
        <Avatar className="size-10 border-2 border-[#282e39] cursor-pointer bg-[#1e293b]">
          <AvatarFallback className="text-white bg-transparent">
            A
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
