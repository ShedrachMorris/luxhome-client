"use client";

import dynamic from "next/dynamic";
import { Spinner } from "./ui/spinner";

const MapLeaflet = dynamic(() => import("./MapLeaflet"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] bg-slate-100 flex justify-center items-center">
      <Spinner />
    </div>
  ),
});

export default MapLeaflet;
