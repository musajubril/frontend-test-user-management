import { getUser } from "@/services/apiUrl.service";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  MdDashboard,
  MdMail,
  MdEdit,
  MdContactPage,
  MdEmail,
  MdCall,
  MdLanguage,
  MdOpenInNew,
  MdBusinessCenter,
  MdLocationOn,
  MdArrowForward,
  MdMyLocation,
  MdPushPin,
} from "react-icons/md";
import Link from "next/link";
import { MdAdminPanelSettings, MdSearch } from "react-icons/md";
import MapLoader from "@/components/ui/map-loader";

// ... rest of imports

// Mock Top Header since it's unique to this page design
function TopHeader() {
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
          <a
            href="#"
            className="text-[#9da6b9] hover:text-white text-sm font-medium leading-normal transition-colors"
          >
            Settings
          </a>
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
        <Avatar className="size-10 border-2 border-[#282e39] cursor-pointer">
          <AvatarImage src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4_ePJJvgEH5wMPHw56J2qKCBrxL9mDtDNg2Zx2tCgeLpc2WKAPeVM1PRZEjB7vs0fM51_NxhhGh0SPy305jppL8dBKSDhF9z6U2734BejpJlTjCK9J8RInIo3K1LhnMhFHwZvwVTc6OKFzKvEG_7iHBk37j4yj8NSbPlSwr2lYsvvl3iU5Ph0ZlWFUjFaNMaVD1p3SkHH-MT5DOT7NQ5DWeTqVjB21SRkP2WyqusaiZYf7FvC3OlOg_dJbvIOuKYDpW6ckMKRYHE" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

export default async function UserProfilePage({
  params,
}: {
  params: { id: string };
}) {
  // Await params first (Next.js 15 requirement, good practice generally now)
  const { id } = await params;
  const user = await getUser(id);

  return (
    <div className="min-h-screen bg-[#101622] text-white font-sans flex flex-col">
      <TopHeader />

      <main className="flex-1 flex flex-col items-center py-8 px-4 md:px-10 lg:px-40 w-full">
        <div className="flex flex-col max-w-[1200px] w-full gap-6">
          {/* Breadcrumbs */}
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

          {/* Profile Header Card */}
          <div className="bg-[#1e293b] rounded-xl p-6 shadow-sm border border-[#282e39]">
            <div className="flex flex-col md:flex-row gap-6 items-center md:items-start md:justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
                <div className="relative group">
                  <Avatar className="size-32 border-4 border-[#111318] shadow-md">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="text-4xl">
                      {user.name.charAt(0)}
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
                    <Badge className="bg-[#135bec]/10 text-[#135bec] border-[#135bec]/20 rounded-full px-2.5 py-0.5 text-xs font-medium hover:bg-[#135bec]/20">
                      {user.status || "Active User"}
                    </Badge>
                    <span className="text-[#9da6b9] text-sm">
                      ID: {user.id}
                    </span>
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

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Column 1: Contact Info */}
            <div className="flex flex-col gap-6">
              {/* Contact Details */}
              <div className="bg-[#1e293b] rounded-xl shadow-sm border border-[#282e39] overflow-hidden flex-1">
                <div className="px-6 py-4 border-b border-[#282e39] flex items-center gap-3 bg-[#1e293b]">
                  <MdContactPage size={20} className="text-[#9da6b9]" />
                  <h3 className="text-white text-lg font-bold">
                    Contact Details
                  </h3>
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

              {/* Company Card */}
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
                        "{user.company.catchPhrase}"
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
            </div>

            {/* Column 2 & 3: Address & Map */}
            <div className="lg:col-span-2 flex flex-col h-full">
              <div className="bg-[#1e293b] rounded-xl shadow-sm border border-[#282e39] overflow-hidden flex flex-col h-full">
                <div className="px-6 py-4 border-b border-[#282e39] flex items-center justify-between bg-[#1e293b]">
                  <div className="flex items-center gap-3">
                    <MdLocationOn size={20} className="text-[#9da6b9]" />
                    <h3 className="text-white text-lg font-bold">Address</h3>
                  </div>
                  <button className="text-[#135bec] hover:text-blue-400 text-sm font-medium flex items-center gap-1">
                    View on Maps
                    <MdArrowForward size={16} />
                  </button>
                </div>
                <div className="flex flex-col md:flex-row h-full">
                  {/* Address Details */}
                  <div className="p-6 md:w-1/2 flex flex-col gap-6 border-b md:border-b-0 md:border-r border-[#282e39]">
                    <div className="grid grid-cols-1 gap-6">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#9da6b9]">
                          Street
                        </span>
                        <p className="text-white font-medium text-lg mt-1">
                          {user.address.street}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#9da6b9]">
                          Suite
                        </span>
                        <p className="text-white font-medium text-lg mt-1">
                          {user.address.suite}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#9da6b9]">
                          City
                        </span>
                        <p className="text-white font-medium text-lg mt-1">
                          {user.address.city}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#9da6b9]">
                          Zipcode
                        </span>
                        <p className="text-white font-medium text-lg mt-1">
                          {user.address.zipcode}
                        </p>
                      </div>
                    </div>
                    <div className="mt-auto pt-6 border-t border-[#282e39]">
                      <div className="flex items-center gap-2 text-sm text-[#9da6b9]">
                        <MdMyLocation size={18} />
                        <span>Geo-coordinates:</span>
                        <span className="font-mono text-white">
                          {user.address.geo.lat}, {user.address.geo.lng}
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* Map Visual */}
                  <div className="md:w-1/2 relative min-h-[300px] md:min-h-auto bg-[#111318]">
                    <MapLoader
                      lat={parseFloat(user.address.geo.lat)}
                      lng={parseFloat(user.address.geo.lng)}
                      city={user.address.city}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
