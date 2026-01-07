import Link from "next/link";
import { MdDashboard } from "react-icons/md";

export function ProfileBreadcrumbs() {
  return (
    <div className="flex flex-wrap gap-2 px-0 py-2">
      <Link
        href="/users"
        className="text-[#9da6b9] hover:text-[#135bec] transition-colors text-sm font-medium leading-normal flex items-center gap-1"
      >
        <MdDashboard size={18} />
        Dashboard
      </Link>
      <span className="text-[#9da6b9] text-sm font-medium leading-normal">
        /
      </span>
      <Link
        href="/users"
        className="text-[#9da6b9] hover:text-[#135bec] transition-colors text-sm font-medium leading-normal"
      >
        Users
      </Link>
      <span className="text-[#9da6b9] text-sm font-medium leading-normal">
        /
      </span>
      <span className="text-white text-sm font-medium leading-normal">
        Profile
      </span>
    </div>
  );
}
