import { MdBusinessCenter } from "react-icons/md";

export function CompanyCard({ user }: { user: any }) {
  return (
    <div className="bg-[#1e293b] rounded-xl shadow-sm border border-[#282e39] overflow-hidden">
      <div className="px-6 py-4 border-b border-[#282e39] flex items-center gap-3 bg-[#1e293b]">
        <MdBusinessCenter size={20} className="text-[#9da6b9]" />
        <h3 className="text-white text-lg font-bold">Company</h3>
      </div>
      <div className="p-6 relative overflow-hidden">
        <div className="relative z-10 flex flex-col gap-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9da6b9]">
              Company Name
            </span>
            <p className="text-white font-bold text-lg mt-1">
              {user.company.name}
            </p>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9da6b9]">
              Catchphrase
            </span>
            <p className="text-white font-medium italic mt-1 text-base relative pl-3 border-l-2 border-[#135bec]">
              &quot;{user.company.catchPhrase}&quot;
            </p>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9da6b9]">
              Business Strategy
            </span>
            <p className="text-white font-medium mt-1 text-base">
              {user.company.bs}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
