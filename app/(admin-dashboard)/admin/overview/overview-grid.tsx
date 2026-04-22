"use client";

import { Spinner } from "@/components/ui/spinner";
import { useAdminPropertyStore } from "@/store/admin-property-store";
import { useAdminUserStore } from "@/store/admin-user-store";
import { useEffect } from "react";
import { 
  Users, 
  Building2, 
  CheckCircle2, 
  Clock, 
  XCircle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
      <div className="p-12 flex justify-center items-center">
        <Spinner />
      </div>
    );

  const statCards = [
    {
      title: "Total Users",
      value: users?.length || 0,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      trend: "+12%",
      isPositive: true,
    },
    {
      title: "Total Properties",
      value: stats?.totalProperties || 0,
      icon: Building2,
      color: "text-primary-color",
      bgColor: "bg-orange-50",
      trend: "+5%",
      isPositive: true,
    },
    {
      title: "Verified Listings",
      value: stats?.verified || 0,
      icon: CheckCircle2,
      color: "text-green-600",
      bgColor: "bg-green-50",
      trend: "+8%",
      isPositive: true,
    },
    {
      title: "Pending Approval",
      value: stats?.pending || 0,
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      trend: `${stats?.pendingPercentage || 0}%`,
      isPositive: (stats?.pendingPercentage || 0) < 20,
      subtext: "of total listings"
    },
  ];

  return (
    <div className="w-full space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow duration-300 rounded-3xl overflow-hidden">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
                  stat.isPositive ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
                }`}>
                  {stat.isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {stat.trend}
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.title}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
                  {stat.subtext && <span className="text-xs text-gray-400">{stat.subtext}</span>}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Optional: Add a section for recent activity or shortcuts if needed later */}
    </div>
  );
}
