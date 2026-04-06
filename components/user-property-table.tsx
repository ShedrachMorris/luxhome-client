"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import Image from "next/image";
import { MapPin, Bed, Bath, Users, Trash2, Edit } from "lucide-react";
import { useRouter } from "next/navigation";
import { usePropertyStore } from "@/store/user-property-store";
import EditPropertySheet from "./edit-property-sheet";
import { Spinner } from "./ui/spinner";

interface MyPropertyTableProps {
  status: "pending" | "verified" | "rejected";
  title: string;
}

export default function MyPropertyTable({
  status,
  title,
}: MyPropertyTableProps) {
  const { myProperties, loading, fetchMyProperties, deleteProperty } =
    usePropertyStore();
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleEdit = () => {
    setIsSheetOpen(false);
    setTimeout(() => setIsEditOpen(true), 300);
  };

  const router = useRouter();

  const filteredProperties = myProperties.filter((p) => p.status === status);

  useEffect(() => {
    fetchMyProperties();
  }, [fetchMyProperties]);

  const openPropertySheet = (property: any) => {
    setSelectedProperty(property);
    setIsSheetOpen(true);
  };

  const handleDeleteFromSheet = async () => {
    if (!selectedProperty) return;
    if (
      !confirm(
        "Are you sure you want to delete this property? This action cannot be undone.",
      )
    )
      return;

    await deleteProperty(selectedProperty._id);
    setIsSheetOpen(false);
  };

  const handleDeleteFromRow = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this property?")) return;
    await deleteProperty(id);
  };

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <p className="text-sm text-gray-500">
            {filteredProperties.length} {status} properties
          </p>
        </div>

        <div className="rounded-md border border-gray-300 max-h-[50vh]  overflow-y-scroll scrollbar-hide">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Property</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 ">
                    <div className="flex justify-center items-center">
                      <Spinner />
                    </div>
                  </TableCell>
                </TableRow>
              ) : filteredProperties.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-12 text-gray-500"
                  >
                    No {status} properties found
                  </TableCell>
                </TableRow>
              ) : (
                filteredProperties.map((property) => (
                  <TableRow
                    key={property._id}
                    className="cursor-pointer hover:bg-muted/50 "
                    onClick={() => openPropertySheet(property)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3 py-[15px]">
                        {property.images?.[0] && (
                          <div className="w-14 h-14 relative rounded-md overflow-hidden ">
                            <Image
                              src={property.images[0].url}
                              alt={property.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-medium truncate">
                            {property.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            {property.bedrooms} beds • {property.bathrooms}{" "}
                            baths
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">
                      {property.location}
                    </TableCell>
                    <TableCell className="font-semibold">
                      ₦{property.price.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          property.status === "verified"
                            ? "approved"
                            : property.status === "pending"
                              ? "pending"
                              : "destructive"
                        }
                      >
                        {property.status}
                      </Badge>
                    </TableCell>
                    <TableCell
                      className="text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => handleDeleteFromRow(property._id, e)}
                      >
                        <Trash2 size={16} className="text-red-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="w-full sm:min-w-[50%] px-[20px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="text-xl">Property Details</SheetTitle>
          </SheetHeader>

          {selectedProperty && (
            <div className="mt-6 space-y-8">
              <div>
                <h3 className="font-medium mb-4">Images</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {selectedProperty.images?.map((img: any, index: number) => (
                    <div
                      key={index}
                      className="relative aspect-video rounded-xl overflow-hidden  shadow-sm"
                    >
                      <Image
                        src={img.url}
                        alt={selectedProperty.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold">{selectedProperty.title}</h2>
                <div className="flex items-center gap-2 text-gray-600 mt-1">
                  <MapPin size={18} />
                  <span>{selectedProperty.location}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-primary">
                    ₦{selectedProperty.price.toLocaleString()}
                  </p>
                </div>
                <Badge
                  variant={
                    selectedProperty.status === "verified"
                      ? "approved"
                      : selectedProperty.status === "pending"
                        ? "pending"
                        : "destructive"
                  }
                >
                  {selectedProperty.status.toUpperCase()}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <Bed className="text-primary" />
                  <div>
                    <p className="text-sm text-gray-500">Bedrooms</p>
                    <p className="font-semibold">{selectedProperty.bedrooms}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Bath className="text-primary" />
                  <div>
                    <p className="text-sm text-gray-500">Bathrooms</p>
                    <p className="font-semibold">
                      {selectedProperty.bathrooms}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="text-primary" />
                  <div>
                    <p className="text-sm text-gray-500">Max Guests</p>
                    <p className="font-semibold">
                      {selectedProperty.maxGuests}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <p className="text-gray-700 leading-relaxed">
                  {selectedProperty.description}
                </p>
              </div>

              {selectedProperty.features?.length > 0 && (
                <div>
                  <h4 className="font-medium mb-3">Features</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProperty.features.map(
                      (feature: string, i: number) => (
                        <Badge
                          key={i}
                          variant="outline"
                          className="p-[15px] w-fit border-gray-300"
                        >
                          {feature}
                        </Badge>
                      ),
                    )}
                  </div>
                </div>
              )}

              <SheetFooter className="flex flex-col sm:flex-row gap-3 pt-8 border-t border-t-gray-400">
                <Button
                  onClick={handleEdit}
                  className="flex-1"
                  variant="adminauthBtn"
                  size={"adminauthBtn"}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Property
                </Button>

                <Button
                  onClick={handleDeleteFromSheet}
                  variant="destructive"
                  className="flex-1 rounded-full"
                  size={"adminauthBtn"}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Property
                </Button>
              </SheetFooter>
            </div>
          )}
        </SheetContent>
      </Sheet>
      <EditPropertySheet
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        property={selectedProperty}
      />
    </>
  );
}
