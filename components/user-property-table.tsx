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
import {
  MapPin,
  Bed,
  Bath,
  Users,
  Trash2,
  Edit,
  Building2,
  Calendar,
  Eye,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { usePropertyStore } from "@/store/user-property-store";
import EditPropertySheet from "./edit-property-sheet";
import { Spinner } from "./ui/spinner";
import { toast } from "sonner";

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
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredProperties = myProperties.filter((p) => p.status === status);

  useEffect(() => {
    fetchMyProperties();
  }, [fetchMyProperties]);

  useEffect(() => {
    setCurrentPage(1);
  }, [status]);

  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProperties = filteredProperties.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handleEdit = () => {
    setIsSheetOpen(false);
    setTimeout(() => setIsEditOpen(true), 300);
  };

  const router = useRouter();

  const openPropertySheet = (property: any) => {
    setSelectedProperty(property);
    setIsSheetOpen(true);
  };

  const handleDelete = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    if (
      !confirm(
        "Are you sure you want to delete this property? This action cannot be undone.",
      )
    )
      return;

    setDeletingId(id);
    try {
      await deleteProperty(id);
      toast.success("Listing Deleted", {
        description: "Your property has been successfully removed.",
      });
      setIsSheetOpen(false);
    } catch (err: any) {
      toast.error("Deletion Failed", {
        description: err.response?.data?.message || "Something went wrong.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900">{title}</h2>
            <p className="text-sm text-slate-500 font-medium">
              You have {filteredProperties.length} {status} listings
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="hover:bg-transparent border-slate-200">
                <TableHead className="py-4 font-bold text-slate-900 px-6">
                  Property
                </TableHead>
                <TableHead className="py-4 font-bold text-slate-900">
                  Location
                </TableHead>
                <TableHead className="py-4 font-bold text-slate-900">
                  Price
                </TableHead>
                <TableHead className="py-4 font-bold text-slate-900">
                  Status
                </TableHead>
                <TableHead className="py-4 font-bold text-slate-900 text-right px-6">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-20">
                    <div className="flex justify-center items-center">
                      <Spinner />
                    </div>
                  </TableCell>
                </TableRow>
              ) : filteredProperties.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-20 text-slate-400"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <Building2 className="h-10 w-10 text-slate-200" />
                      <p className="font-semibold text-sm">
                        No {status} properties found
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedProperties.map((property) => (
                  <TableRow
                    key={property._id}
                    className="group cursor-pointer hover:bg-slate-50/50 transition-colors border-slate-100"
                    onClick={() => openPropertySheet(property)}
                  >
                    <TableCell className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        {property.images?.[0] && (
                          <div className="w-16 h-16 relative rounded-2xl overflow-hidden shadow-sm ring-2 ring-slate-100">
                            <Image
                              src={property.images[0].url}
                              alt={property.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex flex-col gap-1">
                          <p className="font-bold text-slate-900 truncate">
                            {property.title}
                          </p>
                          <div className="flex items-center gap-2 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                            <span>{property.bedrooms} beds</span>
                            <span>•</span>
                            <span>{property.bathrooms} baths</span>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-slate-600">
                        <MapPin className="h-3.5 w-3.5 text-primary-color/60" />
                        <span className="text-sm font-medium truncate max-w-[150px]">
                          {property.location}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="font-bold text-primary-color">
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
                        className="capitalize font-bold px-3 py-0.5 rounded-full text-[10px]"
                      >
                        {property.status === "verified"
                          ? "Approved"
                          : property.status}
                      </Badge>
                    </TableCell>
                    <TableCell
                      className="text-right px-6"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 rounded-xl text-slate-400 hover:text-primary-color hover:bg-primary-color/5"
                          onClick={() => openPropertySheet(property)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 rounded-xl text-slate-400 hover:text-amber-600 hover:bg-amber-50"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProperty(property);
                            setIsEditOpen(true);
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50"
                          disabled={deletingId === property._id}
                          onClick={(e) => handleDelete(property._id, e)}
                        >
                          {deletingId === property._id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-2 py-4">
            <p className="text-sm text-slate-500 font-medium">
              Showing <span className="text-slate-900">{startIndex + 1}</span>{" "}
              to{" "}
              <span className="text-slate-900">
                {Math.min(startIndex + itemsPerPage, filteredProperties.length)}
              </span>{" "}
              of{" "}
              <span className="text-slate-900">
                {filteredProperties.length}
              </span>{" "}
              listings
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl h-9 px-4 border-slate-200"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={16} className="mr-1" />
                Previous
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((page) => {
                    return (
                      page === 1 ||
                      page === totalPages ||
                      Math.abs(page - currentPage) <= 1
                    );
                  })
                  .map((page, index, array) => (
                    <div key={page} className="flex items-center">
                      {index > 0 && array[index - 1] !== page - 1 && (
                        <span className="px-2 text-slate-400">...</span>
                      )}
                      <Button
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        className={`w-9 h-9 rounded-xl p-0 ${
                          currentPage === page
                            ? "bg-primary-color hover:bg-primary-color/90 text-white"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </Button>
                    </div>
                  ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl h-9 px-4 border-slate-200"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight size={16} className="ml-1" />
              </Button>
            </div>
          </div>
        )}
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
                  onClick={() => handleDelete(selectedProperty?._id)}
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
