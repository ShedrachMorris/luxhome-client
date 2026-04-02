import React from "react";
import OverviewGrid from "./overview-grid";

export default function page() {
  return (
    <div className="w-full flex flex-col gap-[20px] p-[20px]">
      <OverviewGrid />
    </div>
  );
}
