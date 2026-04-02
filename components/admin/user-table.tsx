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
import { Input } from "@/components/ui/input"; // ← Added for search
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
import Image from "next/image";
import { Trash2, UserCircle, Search } from "lucide-react";
import { useAdminUserStore } from "@/store/admin-user-store";

export default function UserTable() {
  const {
    users,
    loading,
    fetchUsers,
    updateUserRole,
    toggleVerification,
    deleteUser,
  } = useAdminUserStore();

  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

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

  const openUserSheet = (user: any) => {
    setSelectedUser(user);
    setIsSheetOpen(true);
  };

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold">All Users</h2>
          <p className="text-sm text-gray-500">{filteredUsers.length} users</p>
        </div>

        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 focus-visible:border-primary-color "
            size={18}
          />
          <Input
            type="text"
            placeholder="Search by username, email, display name or business..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="rounded-md border border-gray-300">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Verified</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-10">
                    Loading users...
                  </TableCell>
                </TableRow>
              ) : filteredUsers.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-10 text-gray-500"
                  >
                    No users found matching your search
                  </TableCell>
                </TableRow>
              ) : (
                filteredUsers.map((user) => (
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
                        onClick={() => deleteUser(user._id)}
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
    </>
  );
}
