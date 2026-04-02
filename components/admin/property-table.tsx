"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useAdminPropertyStore } from "@/store/admin-property-store";
import Image from "next/image";
import { Building2 } from "lucide-react";
import { Label } from "../ui/label";

interface PropertyTableProps {
  status?: "pending" | "verified" | "rejected" | "draft";
  title?: string;
}

export default function PropertyTable({ status, title }: PropertyTableProps) {
  const { properties, loading, updatePropertyStatus } = useAdminPropertyStore();
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [enlargedImage, setEnlargedImage] = useState<string | null>(null);

  const filteredProperties = status
    ? properties.filter((p) => p.status === status)
    : properties;

  const handleStatusChange = async (
    id: string,
    newStatus: "pending" | "verified" | "rejected",
  ) => {
    try {
      await updatePropertyStatus(id, newStatus as "verified" | "rejected");
      // await get().fetchProperties();
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  const getInitials = (name: string) => {
    if (!name) return "";

    const words = name.trim().split(" ");

    if (words.length === 1) {
      return words[0][0].toUpperCase();
    }

    return (words[0][0] + words[1][0]).toUpperCase();
  };

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <p className="text-sm text-gray-500">
            {filteredProperties.length === 1 ? (
              <>1 property</>
            ) : (
              <>{filteredProperties.length} properties</>
            )}
          </p>
        </div>

        <div className="rounded-md border border-gray-300 shadow-2xl">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Location</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProperties.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-8 text-gray-500"
                  >
                    No properties found
                  </TableCell>
                </TableRow>
              ) : (
                filteredProperties.map((property) => (
                  <TableRow
                    key={property._id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => {
                      setSelectedProperty(property);
                      setIsSheetOpen(true);
                    }}
                  >
                    <TableCell className="font-medium">
                      {property.title}
                    </TableCell>
                    <TableCell className="max-w-[300px] truncate">
                      {property.description}
                    </TableCell>
                    <TableCell>₦{property.price.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          property.status === "verified"
                            ? "approved"
                            : property.status === "pending"
                              ? "pending"
                              : property.status === "rejected"
                                ? "destructive"
                                : "outline"
                        }
                      >
                        {property.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-[100px] text-right truncate">
                      {property.location}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="w-full sm:min-w-[50%] sm:max-w-[50%] overflow-y-auto px-[10px]">
          <SheetHeader>
            <SheetTitle className="text-primary-color flex items-center gap-[5px]">
              <Building2 /> Property Details
            </SheetTitle>
          </SheetHeader>

          {selectedProperty && (
            <div className="space-y-6 mt-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-[20px] w-full">
                {selectedProperty.owner.username && (
                  <div className="space-y-[10px]">
                    <Label>Username</Label>

                    <div className="flex items-center gap-[10px]">
                      <Avatar>
                        <AvatarImage src={selectedProperty.owner.avatar} />
                        <AvatarFallback>
                          {getInitials(selectedProperty.owner.username)}
                        </AvatarFallback>
                      </Avatar>

                      <p>{selectedProperty.owner.username}</p>
                    </div>
                  </div>
                )}

                {selectedProperty.owner.email && (
                  <div className="space-y-[10px]">
                    <Label> Email</Label>

                    <p>{selectedProperty.owner.email}</p>
                  </div>
                )}

                {selectedProperty.owner.businessName && (
                  <div className="space-y-[10px]">
                    <Label> Business Name</Label>
                    <p>{selectedProperty.owner.businessName}</p>
                  </div>
                )}

                {selectedProperty.owner.phone && (
                  <div className="space-y-[10px]">
                    <Label>Phone Number</Label>
                    <p>{selectedProperty.owner.phone}</p>
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-medium mb-3">Images</h3>
                <div className="grid grid-cols-2 gap-4  w-full overflow-x-scroll">
                  {selectedProperty.images?.map((img: any, index: number) => (
                    <Dialog key={index}>
                      <DialogTrigger asChild>
                        <div
                          className="relative aspect-video rounded-lg overflow-hidden  cursor-zoom-in hover:scale-[1.02] transition-transform"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Image
                            src={img.url}
                            alt={selectedProperty.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </DialogTrigger>
                      <DialogContent className=" sm:max-w-[600px]  p-0 overflow-hidden">
                        <div className="relative  w-[600px]  h-[600px]">
                          <Image
                            src={img.url}
                            alt={selectedProperty.title}
                            fill
                            className="object-contain"
                          />
                        </div>
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Title</p>
                  <p className="font-medium">{selectedProperty.title}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Price</p>
                  <p className="font-medium">
                    ₦{selectedProperty.price.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p>{selectedProperty.location}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Current Status</p>
                  <Badge
                    variant={
                      selectedProperty.status === "verified"
                        ? "approved"
                        : selectedProperty.status === "pending"
                          ? "pending"
                          : "destructive"
                    }
                  >
                    {selectedProperty.status}
                  </Badge>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500">Description</p>
                <p className="text-gray-700 leading-relaxed">
                  {selectedProperty.description}
                </p>
              </div>

              <div className="space-y-[10px]">
                <Label>Features</Label>

                <div className="grid grid-cols-3 sm:grid-cols-3">
                  {selectedProperty.features.map((item: [], i: any) => (
                    <span
                      key={i}
                      className="w-fit border border-gray-300 p-[8px] rounded-full flex justify-center items-center"
                    >
                      {item}{" "}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Bedrooms</p>
                  <p className="font-medium">{selectedProperty.bedrooms}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Bathrooms</p>
                  <p className="font-medium">{selectedProperty.bathrooms}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Max Guests</p>
                  <p className="font-medium">{selectedProperty.maxGuests}</p>
                </div>
              </div>

              <div className="border-t border-t-gray-200 pt-6">
                <p className="font-medium mb-4">Change Property Status</p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">Pending</span>
                    </div>
                    <Switch
                      checked={selectedProperty.status === "pending"}
                      onCheckedChange={() =>
                        handleStatusChange(selectedProperty._id, "pending")
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-green-600">
                        Verify
                      </span>
                    </div>
                    <Switch
                      checked={selectedProperty.status === "verified"}
                      onCheckedChange={() =>
                        handleStatusChange(selectedProperty._id, "verified")
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-red-600">
                        Reject
                      </span>
                    </div>
                    <Switch
                      checked={selectedProperty.status === "rejected"}
                      onCheckedChange={() =>
                        handleStatusChange(selectedProperty._id, "rejected")
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
