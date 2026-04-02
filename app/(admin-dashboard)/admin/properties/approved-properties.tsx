"use client";

import { useEffect } from "react";
import PropertyTable from "@/components/admin/property-table";
import { useAdminPropertyStore } from "@/store/admin-property-store";

export default function ApprovedProperties() {
  const { fetchProperties, fetchStats } = useAdminPropertyStore();

  useEffect(() => {
    fetchProperties({ status: "verified" });
    fetchStats();
  }, [fetchProperties, fetchStats]);

  return (
    <div className="p-6">
      <PropertyTable status="verified" />
    </div>
  );
}
