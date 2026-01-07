import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";
import { MdEdit, MdMail } from "react-icons/md";

export function ProfileHeader({ user }: { user: any }) {
  return (
    <div className="bg-[#1e293b] rounded-xl p-6 shadow-sm border border-[#282e39]">
      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start md:justify-between">
        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
          <div className="relative group">
            <Avatar className="size-32 border-4 border-[#111318] shadow-md bg-[#1e293b]">
              <AvatarFallback className="text-4xl text-white bg-transparent">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
            <div className="absolute bottom-1 right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-[#111318]"></div>
          </div>
          <div className="flex flex-col justify-center pt-2 gap-1">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white">
              {user.name}
            </h1>
            <div className="flex items-center justify-center md:justify-start gap-2 text-[#9da6b9]">
              <span className="text-lg">@</span>
              <p className="text-base font-medium">{user.username}</p>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
              <span className="text-[#9da6b9] text-sm">ID: {user.id}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <button className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#282e39] text-white hover:bg-[#374151] border border-[#374151] text-sm font-semibold transition-all">
            <MdEdit size={20} />
            <span>Edit Profile</span>
          </button>
          <button className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#135bec] text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30 text-sm font-semibold transition-all">
            <MdMail size={20} />
            <span>Send Message</span>
          </button>
        </div>
      </div>
    </div>
  );
}
