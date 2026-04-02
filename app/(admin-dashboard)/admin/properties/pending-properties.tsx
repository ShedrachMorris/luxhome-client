"use client";

import PropertyTable from "@/components/admin/property-table";
import { useAdminPropertyStore } from "@/store/admin-property-store";
import { useEffect } from "react";

export default function PendingProperties() {
  const { fetchProperties, fetchStats } = useAdminPropertyStore();

  useEffect(() => {
    fetchProperties({ status: "pending" });
    fetchStats();
  }, [fetchProperties, fetchStats]);

  return (
    <div className="p-6">
      <PropertyTable status="pending" />
    </div>
  );
}
