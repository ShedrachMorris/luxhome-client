"use client";

import PropertyTable from "@/components/admin/property-table";
import { useAdminPropertyStore } from "@/store/admin-property-store";
import { useEffect } from "react";

export default function Draft() {
  const { fetchProperties, fetchStats } = useAdminPropertyStore();

  useEffect(() => {
    fetchProperties({ status: "draft" });
    fetchStats();
  }, [fetchProperties, fetchStats]);

  return (
    <div>
      <PropertyTable status="draft" />
    </div>
  );
}
