"use client";

import { useEffect } from "react";
import { useBookingStore } from "@/store/bookingStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Calendar, MapPin, CreditCard, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

export default function BookingsPage() {
  const { bookings, loading, fetchMyBookings, cancelBooking } = useBookingStore();

  useEffect(() => {
    fetchMyBookings();
  }, [fetchMyBookings]);

  const handleCancel = async (id: string) => {
    if (!confirm("Are you sure you want to cancel this booking?")) return;
    try {
      await cancelBooking(id);
      toast.success("Booking Cancelled");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to cancel booking");
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "confirmed":
        return "approved";
      case "pending":
        return "pending";
      case "cancelled":
        return "destructive";
      case "completed":
        return "secondary";
      default:
        return "default";
    }
  };

  if (loading && bookings.length === 0) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">My Bookings</h1>
        <p className="text-slate-500">Manage your property reservations and trips.</p>
      </div>

      {bookings.length === 0 ? (
        <Card className="border-dashed border-2 bg-slate-50/50">
          <CardContent className="flex flex-col items-center justify-center py-16 space-y-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
              <Calendar className="w-8 h-8 text-slate-300" />
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-slate-900">No bookings found</p>
              <p className="text-slate-500">You haven't made any reservations yet.</p>
            </div>
            <Button asChild className="rounded-2xl bg-primary-color">
              <Link href="/">Explore Properties</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {bookings.map((booking) => (
            <Card key={booking._id} className="overflow-hidden border-slate-200 hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  <div className="relative w-full md:w-64 h-48 md:h-auto">
                    <Image
                      src={booking.property.images[0] || "/placeholder-property.jpg"}
                      alt={booking.property.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <Badge variant={getStatusVariant(booking.status)} className="mb-2">
                          {booking.status.toUpperCase()}
                        </Badge>
                        <h3 className="text-xl font-bold text-slate-900">{booking.property.title}</h3>
                        <p className="flex items-center text-slate-500 text-sm">
                          <MapPin className="w-4 h-4 mr-1" />
                          {booking.property.location}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-slate-400">Total Paid</p>
                        <p className="text-xl font-bold text-primary-color">${booking.totalPrice.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-100">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-slate-400 uppercase">Check-in</p>
                        <p className="font-semibold">{new Date(booking.startDate).toLocaleDateString()}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-slate-400 uppercase">Check-out</p>
                        <p className="font-semibold">{new Date(booking.endDate).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <div className="flex gap-2">
                        {booking.status === "pending" && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-red-600 border-red-100 hover:bg-red-50 rounded-xl"
                            onClick={() => handleCancel(booking._id)}
                          >
                            Cancel Booking
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" asChild className="rounded-xl">
                          <Link href={`/properties/${booking.property._id}`}>
                            View Property <ChevronRight className="w-4 h-4 ml-1" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
