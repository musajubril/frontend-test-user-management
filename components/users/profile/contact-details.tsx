import {
  MdCall,
  MdContactPage,
  MdEmail,
  MdLanguage,
  MdOpenInNew,
} from "react-icons/md";

export function ContactDetails({ user }: { user: any }) {
  return (
    <div className="bg-[#1e293b] rounded-xl shadow-sm border border-[#282e39] overflow-hidden flex-1">
      <div className="px-6 py-4 border-b border-[#282e39] flex items-center gap-3 bg-[#1e293b]">
        <MdContactPage size={20} className="text-[#9da6b9]" />
        <h3 className="text-white text-lg font-bold">Contact Details</h3>
      </div>
      <div className="p-6 flex flex-col gap-6">
        <div className="flex gap-4 items-start group">
          <div className="w-10 h-10 rounded-lg bg-blue-900/20 flex items-center justify-center text-[#135bec] flex-shrink-0">
            <MdEmail size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9da6b9]">
              Email Address
            </span>
            <a
              href={`mailto:${user.email}`}
              className="text-white font-medium hover:text-[#135bec] transition-colors text-base break-all"
            >
              {user.email}
            </a>
          </div>
        </div>
        <div className="flex gap-4 items-start group">
          <div className="w-10 h-10 rounded-lg bg-purple-900/20 flex items-center justify-center text-purple-400 flex-shrink-0">
            <MdCall size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9da6b9]">
              Phone Number
            </span>
            <a
              href={`tel:${user.phone}`}
              className="text-white font-medium hover:text-[#135bec] transition-colors text-base"
            >
              {user.phone}
            </a>
          </div>
        </div>
        <div className="flex gap-4 items-start group">
          <div className="w-10 h-10 rounded-lg bg-teal-900/20 flex items-center justify-center text-teal-400 flex-shrink-0">
            <MdLanguage size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9da6b9]">
              Website
            </span>
            <a
              href={`http://${user.website}`}
              target="_blank"
              className="text-[#135bec] font-medium hover:underline text-base flex items-center gap-1"
            >
              {user.website}
              <MdOpenInNew size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
