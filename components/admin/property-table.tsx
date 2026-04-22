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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { useAdminPropertyStore } from "@/store/admin-property-store";
import Image from "next/image";
import {
  Building2,
  Trash2,
  CheckCircle2,
  XCircle,
  Eye,
  MoreHorizontal,
  MapPin,
  Calendar,
  User as UserIcon,
  Briefcase,
  Phone,
  Mail,
  Info,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Label } from "../ui/label";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "../ui/textarea";

interface PropertyTableProps {
  status?: "pending" | "verified" | "rejected" | "draft";
  title?: string;
}

export default function PropertyTable({ status, title }: PropertyTableProps) {
  const { properties, loading, updatePropertyStatus, deleteProperty } =
    useAdminPropertyStore();
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [isRejectionDialogOpen, setIsRejectionDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [propertyToDelete, setPropertyToDelete] = useState<string | null>(null);
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredProperties = status
    ? properties.filter((p) => p.status === status)
    : properties;

  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProperties = filteredProperties.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handleStatusChange = async (
    id: string,
    newStatus: "verified" | "rejected",
    reason?: string,
  ) => {
    setLoadingAction(newStatus);
    try {
      await updatePropertyStatus(id, newStatus, reason);
      toast.success(
        `Listing ${newStatus === "verified" ? "Approved" : "Rejected"}`,
        {
          description: `The property "${selectedProperty?.title}" has been successfully ${newStatus}.`,
        },
      );
      if (newStatus === "rejected") {
        setIsRejectionDialogOpen(false);
        setRejectionReason("");
      }
      setIsSheetOpen(false);
    } catch (err: any) {
      toast.error("Update Failed", {
        description:
          err.response?.data?.message ||
          "Could not update the property status.",
      });
    } finally {
      setLoadingAction(null);
    }
  };

  const handleDelete = async () => {
    if (!propertyToDelete) return;
    setLoadingAction("delete");
    try {
      await deleteProperty(propertyToDelete);
      toast.success("Listing Deleted", {
        description:
          "The property has been permanently removed from the database.",
      });
      setIsDeleteDialogOpen(false);
      setPropertyToDelete(null);
      setIsSheetOpen(false);
    } catch (err: any) {
      toast.error("Deletion Failed", {
        description:
          err.response?.data?.message ||
          "An error occurred while deleting the property.",
      });
    } finally {
      setLoadingAction(null);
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

        <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow>
                <TableHead className="w-[250px]">Property</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProperties.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-12 text-gray-500"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Building2 className="h-8 w-8 text-gray-300" />
                      <p>No properties found in this category</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedProperties.map((property) => (
                  <TableRow
                    key={property._id}
                    className="group cursor-pointer hover:bg-gray-50/50 transition-colors"
                    onClick={() => {
                      setSelectedProperty(property);
                      setIsSheetOpen(true);
                    }}
                  >
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold text-gray-900 line-clamp-1">
                          {property.title}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(property.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-primary-color">
                      ₦{property.price.toLocaleString()}
                    </TableCell>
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
                        className="capitalize font-medium"
                      >
                        {property.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-[150px]">
                      <div className="flex items-center gap-1 text-gray-600">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate text-sm">
                          {property.location}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-7 w-7 border">
                          <AvatarImage src={property.owner?.avatar} />
                          <AvatarFallback className="text-[10px]">
                            {getInitials(property.owner?.username || "U")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-gray-700 truncate max-w-[100px]">
                          {property.owner?.username}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell
                      className="text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-gray-500 hover:text-primary-color"
                          onClick={() => {
                            setSelectedProperty(property);
                            setIsSheetOpen(true);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-gray-500 hover:text-gray-900"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />

                            {property.status === "pending" && (
                              <>
                                <DropdownMenuItem
                                  className="text-green-600 focus:text-green-600"
                                  disabled={!!loadingAction}
                                  onClick={() =>
                                    handleStatusChange(property._id, "verified")
                                  }
                                >
                                  {loadingAction === "verified" &&
                                  property._id === selectedProperty?._id ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                  ) : (
                                    <CheckCircle2 className="mr-2 h-4 w-4" />
                                  )}
                                  Approve Property
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="text-amber-600 focus:text-amber-600"
                                  disabled={!!loadingAction}
                                  onClick={() => {
                                    setSelectedProperty(property);
                                    setIsRejectionDialogOpen(true);
                                  }}
                                >
                                  <XCircle className="mr-2 h-4 w-4" />
                                  Reject Property
                                </DropdownMenuItem>
                              </>
                            )}

                            {property.status === "verified" && (
                              <DropdownMenuItem
                                className="text-amber-600 focus:text-amber-600"
                                disabled={!!loadingAction}
                                onClick={() => {
                                  setSelectedProperty(property);
                                  setIsRejectionDialogOpen(true);
                                }}
                              >
                                <XCircle className="mr-2 h-4 w-4" />
                                Revoke Approval
                              </DropdownMenuItem>
                            )}

                            {property.status === "rejected" && (
                              <DropdownMenuItem
                                className="text-green-600 focus:text-green-600"
                                disabled={!!loadingAction}
                                onClick={() =>
                                  handleStatusChange(property._id, "verified")
                                }
                              >
                                {loadingAction === "verified" &&
                                property._id === selectedProperty?._id ? (
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="mr-2 h-4 w-4" />
                                )}
                                Approve Now
                              </DropdownMenuItem>
                            )}

                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-red-600 focus:text-red-600"
                              disabled={!!loadingAction}
                              onClick={() => {
                                setPropertyToDelete(property._id);
                                setIsDeleteDialogOpen(true);
                              }}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete Property
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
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

      {/* Property Details Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="w-full sm:min-w-[600px] sm:max-w-[700px] overflow-y-auto p-0">
          {selectedProperty && (
            <div className="flex flex-col h-full">
              <div className="relative h-64 w-full bg-gray-100">
                {selectedProperty.images?.[0] ? (
                  <Image
                    src={selectedProperty.images[0].url}
                    alt={selectedProperty.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <Building2 className="h-12 w-12 text-gray-300" />
                  </div>
                )}
                {/* <div className="absolute top-4 left-4 mb">
                  <Badge
                    variant={
                      selectedProperty.status === "verified"
                        ? "approved"
                        : selectedProperty.status === "pending"
                          ? "pending"
                          : "destructive"
                    }
                    className="shadow-lg px-3 py-1 text-xs uppercase tracking-wider"
                  >
                    {selectedProperty.status}
                  </Badge>
                </div> */}
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute top-4 right-4 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white"
                  onClick={() => setIsSheetOpen(false)}
                >
                  <XCircle className="h-5 w-5" />
                </Button>
              </div>

              <div className="p-8 space-y-8">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold text-gray-900">
                    {selectedProperty.title}
                  </h2>
                  <div className="flex items-center gap-2 text-gray-500">
                    <MapPin className="h-4 w-4 text-primary-color" />
                    <span>{selectedProperty.location}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-gray-500 uppercase font-semibold">
                      Price
                    </span>
                    <span className="text-lg font-bold text-primary-color">
                      ₦{selectedProperty.price.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-gray-500 uppercase font-semibold">
                      Bedrooms
                    </span>
                    <span className="text-lg font-bold">
                      {selectedProperty.bedrooms}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-gray-500 uppercase font-semibold">
                      Bathrooms
                    </span>
                    <span className="text-lg font-bold">
                      {selectedProperty.bathrooms}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-gray-500 uppercase font-semibold">
                      Guests
                    </span>
                    <span className="text-lg font-bold">
                      {selectedProperty.maxGuests}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Info className="h-5 w-5 text-primary-color" />
                    <h3 className="text-xl font-bold text-gray-900">
                      Description
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {selectedProperty.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-primary-color" />
                    <h3 className="text-xl font-bold text-gray-900">
                      Features
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProperty.features.map(
                      (feature: string, i: number) => (
                        <span
                          key={i}
                          className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-medium text-gray-700 shadow-sm"
                        >
                          {feature}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <UserIcon className="h-5 w-5 text-primary-color" />
                    <h3 className="text-xl font-bold text-gray-900">
                      Owner Information
                    </h3>
                  </div>
                  <div className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm space-y-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-14 w-14 border-2 border-primary-color/10">
                        <AvatarImage src={selectedProperty.owner?.avatar} />
                        <AvatarFallback className="text-lg">
                          {getInitials(selectedProperty.owner?.username || "U")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-lg text-gray-900">
                          {selectedProperty.owner?.username}
                        </p>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {selectedProperty.owner?.email}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-50">
                      {selectedProperty.owner?.businessName && (
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            {selectedProperty.owner.businessName}
                          </span>
                        </div>
                      )}
                      {selectedProperty.owner?.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            {selectedProperty.owner.phone}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900">
                    Property Images
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedProperty.images?.map((img: any, index: number) => (
                      <Dialog key={index}>
                        <DialogTrigger asChild>
                          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-zoom-in group border-2 border-transparent hover:border-primary-color transition-all">
                            <Image
                              src={img.url}
                              alt={`Property ${index + 1}`}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
                          <div className="relative aspect-video w-full h-[80vh]">
                            <Image
                              src={img.url}
                              alt={`Property enlarged ${index + 1}`}
                              fill
                              className="object-contain"
                            />
                          </div>
                        </DialogContent>
                      </Dialog>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-100 flex gap-4">
                  {selectedProperty.status === "pending" ? (
                    <>
                      <Button
                        className="flex-1 h-12 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold"
                        onClick={() =>
                          handleStatusChange(selectedProperty._id, "verified")
                        }
                        disabled={!!loadingAction}
                      >
                        {loadingAction === "verified" ? (
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        ) : (
                          <CheckCircle2 className="mr-2 h-5 w-5" />
                        )}
                        Approve Listing
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 h-12 rounded-xl border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 font-bold"
                        onClick={() => setIsRejectionDialogOpen(true)}
                        disabled={!!loadingAction}
                      >
                        <XCircle className="mr-2 h-5 w-5" />
                        Reject Listing
                      </Button>
                    </>
                  ) : selectedProperty.status === "verified" ? (
                    <Button
                      variant="outline"
                      className="flex-1 h-12 rounded-xl border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 font-bold"
                      onClick={() => setIsRejectionDialogOpen(true)}
                      disabled={!!loadingAction}
                    >
                      <XCircle className="mr-2 h-5 w-5" />
                      Revoke Approval
                    </Button>
                  ) : (
                    <Button
                      className="flex-1 h-12 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold"
                      onClick={() =>
                        handleStatusChange(selectedProperty._id, "verified")
                      }
                      disabled={!!loadingAction}
                    >
                      {loadingAction === "verified" ? (
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      ) : (
                        <CheckCircle2 className="mr-2 h-5 w-5" />
                      )}
                      Approve Listing
                    </Button>
                  )}
                  <Button
                    variant="destructive"
                    className="h-12 w-12 rounded-xl p-0"
                    onClick={() => {
                      setPropertyToDelete(selectedProperty._id);
                      setIsDeleteDialogOpen(true);
                    }}
                    disabled={!!loadingAction}
                  >
                    {loadingAction === "delete" ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Trash2 className="h-5 w-5" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Rejection Dialog */}
      <Dialog
        open={isRejectionDialogOpen}
        onOpenChange={setIsRejectionDialogOpen}
      >
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              Reject Property
            </DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this property listing. This
              will be visible to the owner.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="reason" className="mb-2 block font-semibold">
              Rejection Reason
            </Label>
            <Textarea
              id="reason"
              placeholder="e.g., Images are not clear, description is incomplete, etc."
              className="min-h-[120px] rounded-2xl"
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
            />
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="outline"
              className="rounded-xl"
              onClick={() => setIsRejectionDialogOpen(false)}
              disabled={!!loadingAction}
            >
              Cancel
            </Button>
            <Button
              className="rounded-xl bg-red-600 hover:bg-red-700"
              disabled={!rejectionReason.trim() || !!loadingAction}
              onClick={() =>
                handleStatusChange(
                  selectedProperty._id,
                  "rejected",
                  rejectionReason,
                )
              }
            >
              {loadingAction === "rejected" && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-red-600">
              Delete Property
            </DialogTitle>
            <DialogDescription className="text-base">
              Are you absolutely sure you want to delete this property? This
              action cannot be undone and will remove all data and images.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-10 mt-4">
            <Button
              variant="outline"
              className="rounded-xl"
              onClick={() => setIsDeleteDialogOpen(false)}
              disabled={!!loadingAction}
            >
              No, keep it
            </Button>
            <Button
              variant="destructive"
              className="rounded-xl bg-red-600 hover:bg-red-700 text-white"
              onClick={handleDelete}
              disabled={!!loadingAction}
            >
              {loadingAction === "delete" && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Yes, delete permanently
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
