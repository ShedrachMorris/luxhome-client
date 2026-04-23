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
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import Image from "next/image";
import {
  Trash2,
  UserCircle,
  Search,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAdminUserStore } from "@/store/admin-user-store";
import { toast } from "sonner";

export default function UserTable() {
  const {
    users,
    loading,
    fetchUsers,
    updateUserRole,
    rejectHostApplication,
    toggleVerification,
    deleteUser,
  } = useAdminUserStore();

  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const [loadingAction, setLoadingAction] = useState<boolean>(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchUsers({
      hostApplicationStatus: statusFilter === "pending" ? "pending" : undefined,
    });
  }, [fetchUsers, statusFilter]);

  const filteredUsers = users.filter((user) => {
    if (!searchTerm.trim()) return true;

    const term = searchTerm.toLowerCase().trim();
    return (
      user.username?.toLowerCase().includes(term) ||
      user.email?.toLowerCase().includes(term) ||
      user.displayName?.toLowerCase().includes(term) ||
      user.businessName?.toLowerCase().includes(term)
    );
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const openUserSheet = (user: any) => {
    setSelectedUser(user);
    setIsSheetOpen(true);
  };

  const handleApproveHost = async (userId: string) => {
    try {
      await updateUserRole(userId, "host");
      toast.success("Host Approved", {
        description: "User role updated to Host.",
      });
    } catch (err: any) {
      toast.error("Approval Failed");
    }
  };

  const handleRejectHost = async (userId: string) => {
    try {
      await rejectHostApplication(userId);
      toast.success("Host Rejected", {
        description: "Host application has been rejected.",
      });
    } catch (err: any) {
      toast.error("Rejection Failed");
    }
  };

  const handleDelete = async () => {
    if (!userToDelete) return;
    setLoadingAction(true);
    try {
      await deleteUser(userToDelete);
      toast.success("User Deleted", {
        description: "The user account has been permanently removed.",
      });
      setIsDeleteDialogOpen(false);
      setUserToDelete(null);
      setIsSheetOpen(false);
    } catch (err: any) {
      toast.error("Deletion Failed", {
        description:
          err.response?.data?.message ||
          "An error occurred while deleting the user.",
      });
    } finally {
      setLoadingAction(false);
    }
  };

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold">All Users</h2>
          <p className="text-sm text-gray-500">{filteredUsers.length} users</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={18}
            />
            <Input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="All Users" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Users</SelectItem>
              <SelectItem value="pending">Pending Applications</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="rounded-md border border-gray-300">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Application</TableHead>
                <TableHead>Verified</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10">
                    Loading users...
                  </TableCell>
                </TableRow>
              ) : filteredUsers.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-10 text-gray-500"
                  >
                    No users found matching your search
                  </TableCell>
                </TableRow>
              ) : (
                paginatedUsers.map((user) => (
                  <TableRow
                    key={user._id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => openUserSheet(user)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {user.avatar ? (
                          <Image
                            src={user.avatar}
                            alt={user.username}
                            width={40}
                            height={40}
                            className="rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                            <UserCircle size={22} />
                          </div>
                        )}
                        <div>
                          <p className="font-medium">
                            {user.displayName || user.username}
                          </p>
                          <p className="text-sm text-gray-500">
                            @{user.username}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="text-sm">{user.email}</TableCell>

                    <TableCell>
                      <div onClick={(e) => e.stopPropagation()}>
                        <Select
                          value={user.role || ""}
                          onValueChange={(value) =>
                            updateUserRole(user._id, value as any)
                          }
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Select role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="renter">Renter</SelectItem>
                            <SelectItem value="host">Host</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div onClick={(e) => e.stopPropagation()}>
                        {user.hostApplicationStatus === "pending" ? (
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700 text-white h-8 px-3"
                              onClick={() => handleApproveHost(user._id)}
                            >
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-red-200 text-red-600 hover:bg-red-50 h-8 px-3"
                              onClick={() => handleRejectHost(user._id)}
                            >
                              Reject
                            </Button>
                          </div>
                        ) : user.hostApplicationStatus === "approved" ? (
                          <Badge variant="approved">Approved</Badge>
                        ) : user.hostApplicationStatus === "rejected" ? (
                          <Badge variant="destructive">Rejected</Badge>
                        ) : (
                          <span className="text-xs text-gray-400">None</span>
                        )}
                      </div>
                    </TableCell>

                    <TableCell>
                      <div
                        className="flex items-center gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Switch
                          checked={user.isVerified}
                          onCheckedChange={() => toggleVerification(user._id)}
                        />
                        <span className="text-sm">
                          {user.isVerified ? "Yes" : "No"}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell
                      className="text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          setUserToDelete(user._id);
                          setIsDeleteDialogOpen(true);
                        }}
                      >
                        <Trash2 size={16} />
                      </Button>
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
            <p className="text-sm text-gray-500 font-medium">
              Showing <span className="text-gray-900">{startIndex + 1}</span> to{" "}
              <span className="text-gray-900">
                {Math.min(startIndex + itemsPerPage, filteredUsers.length)}
              </span>{" "}
              of <span className="text-gray-900">{filteredUsers.length}</span>{" "}
              users
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl h-9 px-4 border-gray-200"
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
                        <span className="px-2 text-gray-400">...</span>
                      )}
                      <Button
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        className={`w-9 h-9 rounded-xl p-0 ${
                          currentPage === page
                            ? "bg-primary-color hover:bg-primary-color/90"
                            : "border-gray-200 text-gray-600 hover:bg-gray-50"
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
                className="rounded-xl h-9 px-4 border-gray-200"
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
        <SheetContent className="w-full sm:min-w-[480px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>User Profile</SheetTitle>
          </SheetHeader>

          {selectedUser && (
            <div className="mt-6 space-y-6 p-[20px]">
              <div className="flex flex-col items-center text-center">
                {selectedUser.avatar ? (
                  <Image
                    src={selectedUser.avatar}
                    alt={selectedUser.username}
                    width={100}
                    height={100}
                    className="rounded-full object-cover border-4 border-white shadow"
                  />
                ) : (
                  <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                    <UserCircle size={50} />
                  </div>
                )}
                <h3 className="mt-4 text-xl font-semibold">
                  {selectedUser.displayName || selectedUser.username}
                </h3>
                <p className="text-gray-500">@{selectedUser.username}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Email</p>
                  <p className="font-medium">{selectedUser.email}</p>
                </div>
                <div>
                  <p className="text-gray-500">Phone</p>
                  <p>{selectedUser.phone || "Not provided"}</p>
                </div>
                <div>
                  <p className="text-gray-500">Role</p>
                  <Badge variant="role">{selectedUser.role || "None"}</Badge>
                </div>
                <div>
                  <p className="text-gray-500">Verified</p>
                  <Badge
                    variant={selectedUser.isVerified ? "approved" : "secondary"}
                  >
                    {selectedUser.isVerified ? "Verified" : "Not Verified"}
                  </Badge>
                </div>
                <div>
                  <p className="text-gray-500">Joined</p>
                  <p>{new Date(selectedUser.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              {selectedUser.businessName && (
                <div>
                  <p className="text-gray-500">Business Name</p>
                  <p className="font-medium">{selectedUser.businessName}</p>
                </div>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-red-600">
              Delete User
            </DialogTitle>
            <DialogDescription className="text-base">
              Are you absolutely sure you want to delete this user? This action
              cannot be undone and will permanently remove their account and
              data.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-10 mt-4">
            <Button
              variant="outline"
              className="rounded-xl"
              onClick={() => setIsDeleteDialogOpen(false)}
              disabled={loadingAction}
            >
              No, keep user
            </Button>
            <Button
              variant="destructive"
              className="rounded-xl bg-red-600 hover:bg-red-700 text-white"
              onClick={handleDelete}
              disabled={loadingAction}
            >
              {loadingAction && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Yes, delete user
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
