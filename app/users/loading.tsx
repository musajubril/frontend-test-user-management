import { MdOutlineLightbulb, MdSync } from "react-icons/md";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101622] text-white font-sans p-4">
      <div className="flex flex-col items-center max-w-[480px] w-full">
        <div className="w-full bg-[#111318] border border-[#282e39] rounded-xl shadow-2xl overflow-hidden p-8 flex flex-col items-center">
          <div className="mb-6 relative">
            <div className="absolute inset-0 bg-[#135bec]/20 blur-xl rounded-full"></div>
            <div className="relative size-16 rounded-full border-4 border-slate-800 border-t-[#135bec] animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <MdSync className="text-[#135bec] text-2xl animate-pulse" />
            </div>
          </div>
          <div className="text-center mb-6">
            <h2 className="text-white tracking-tight text-2xl font-bold leading-tight mb-2">
              Loading...
            </h2>
            <p className="text-slate-400 text-base font-normal leading-normal">
              Please wait while we retrieve the data from the server.
            </p>
          </div>

          <div className="flex justify-center w-full">
            <button className="group flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-transparent hover:bg-[#1e232e] border border-[#3b4354] text-white text-sm font-bold leading-normal tracking-[0.015em] transition-all duration-200">
              <span className="truncate">Cancel</span>
            </button>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-2 text-slate-500 text-sm animate-pulse">
          <MdOutlineLightbulb size={18} />
          <p>Tip: You can use keyboard shortcuts to navigate quickly.</p>
        </div>
      </div>
    </div>
  );
}
