"use client";

import { Spinner } from "@/components/ui/spinner";
import { useAdminPropertyStore } from "@/store/admin-property-store";
import { useAdminUserStore } from "@/store/admin-user-store";
import { useEffect } from "react";

export default function OverviewGrid() {
  const { properties, stats, loading, error, fetchProperties, fetchStats } =
    useAdminPropertyStore();

  const { users, fetchUsers } = useAdminUserStore();

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchProperties({ status: "pending" });
  }, [fetchProperties, fetchStats, fetchUsers]);

  if (loading && !stats)
    return (
      <div className="p-8 flex justify-center items-center">
        <Spinner />
      </div>
    );

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-4 gap-[20px]">
      <div className="min-h-[200px] border border-gray-200 shadow-xl hover:translate-y-[-5px] rounded-[20px] flex flex-col justify-center items-center gap-[20px]">
        <p>TOTAL USERS</p>
        <p className="font-[500] text-[20px] text-primary-color">
          {users?.length}{" "}
        </p>
      </div>
      <div className="min-h-[200px] border border-gray-200 shadow-xl hover:translate-y-[-5px] rounded-[20px] flex flex-col justify-center items-center gap-[20px]">
        <p>TOTAL PROPERTIES</p>
        <p className="font-[500] text-[20px] text-primary-color">
          {stats?.totalProperties}
        </p>
      </div>
      <div className="min-h-[200px] border border-gray-200 shadow-xl hover:translate-y-[-5px] rounded-[20px] flex flex-col justify-center items-center gap-[20px]">
        <p>VERIFIED PROPERTIES</p>
        <p className="font-[500] text-[20px] text-primary-color">
          {stats?.verified}
        </p>
      </div>
      <div className="min-h-[200px] border border-gray-200 shadow-xl hover:translate-y-[-5px] rounded-[20px] flex flex-col justify-center items-center gap-[20px]">
        <p>PENDING PROPERTIES</p>
        <p className="font-[500] text-[20px] text-primary-color">
          {stats?.pending}
        </p>
      </div>
    </div>
  );
}
