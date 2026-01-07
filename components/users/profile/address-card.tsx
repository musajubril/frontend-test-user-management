import MapLoader from "@/components/ui/map-loader";
import { MdArrowForward, MdLocationOn, MdMyLocation } from "react-icons/md";

export function AddressCard({ user }: { user: any }) {
  return (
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
        <div className="md:w-1/2 relative min-h-[300px] md:min-h-auto bg-[#111318]">
          <MapLoader
            lat={parseFloat(user.address.geo.lat)}
            lng={parseFloat(user.address.geo.lng)}
            city={user.address.city}
          />
        </div>
      </div>
    </div>
  );
}
