"use client";

import { useEffect } from "react";
import {
  MdCloudOff,
  MdRefresh,
  MdArrowBack,
  MdWifiOff,
  MdDns,
  MdVpnLock,
} from "react-icons/md";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] w-full text-center p-4">
      <div className="w-full max-w-lg mx-auto flex flex-col items-center justify-center">
        <div className="relative mb-8 group">
          <div className="absolute -inset-4 bg-[#135bec]/20 rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
          <div className="relative flex items-center justify-center size-24 rounded-2xl bg-[#1c212c] border border-[#282e39] shadow-xl">
            <MdCloudOff className="text-red-500 text-[48px]" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full border-2 border-[#101622] shadow-sm">
            !
          </div>
        </div>
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 mb-2">
            <span className="size-1.5 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-red-400 text-xs font-mono font-medium tracking-wide">
              ERROR 502: GATEWAY TIMEOUT
            </span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            Unable to Load Users
          </h2>
          <p className="text-gray-400 text-base leading-relaxed max-w-md mx-auto">
            We encountered an unexpected error while fetching the user data.
            This might be a temporary network issue or a server hiccup.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button
            onClick={() => reset()}
            className="flex items-center justify-center gap-2 w-full sm:w-auto min-w-[140px] h-12 px-6 rounded-lg bg-[#135bec] hover:bg-blue-600 text-white font-medium transition-colors shadow-lg shadow-[#135bec]/25"
          >
            <MdRefresh className="text-[20px] animate-spin-slow" />
            <span>Try Again</span>
          </button>
          <Link
            href="/users"
            className="flex items-center justify-center gap-2 w-full sm:w-auto min-w-[140px] h-12 px-6 rounded-lg bg-[#282e39] hover:bg-[#323945] text-gray-200 font-medium border border-[#3e4552] transition-colors"
          >
            <MdArrowBack className="text-[20px]" />
            <span>Dashboard</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-[#282e39] w-full text-center">
          <p className="text-sm text-gray-500 mb-4">
            Common reasons for this error:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c212c] text-xs font-medium text-gray-400">
              <MdWifiOff className="text-[14px]" />
              Network Issues
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c212c] text-xs font-medium text-gray-400">
              <MdDns className="text-[14px]" />
              Server Maintenance
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c212c] text-xs font-medium text-gray-400">
              <MdVpnLock className="text-[14px]" />
              Firewall Block
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
