"use client";

import dynamic from "next/dynamic";
import React from "react";

const UserMap = dynamic(() => import("./user-map"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-[#111318] animate-pulse flex items-center justify-center text-slate-500">
      Loading Map...
    </div>
  ),
});

interface MapLoaderProps {
  lat: number;
  lng: number;
  city: string;
}

export default function MapLoader(props: MapLoaderProps) {
  return <UserMap {...props} />;
}
