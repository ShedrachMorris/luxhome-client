"use client";

import { useState, useEffect, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, Loader2 } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import api from "@/api/axios";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

export default function MyProfile() {
  const { user, setUser } = useAuthStore();

  const [formData, setFormData] = useState({
    displayName: "",
    businessName: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) {
      setFormData({
        displayName: user.displayName || "",
        businessName: user.businessName || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be less than 5MB");
      return;
    }

    setUploadingAvatar(true);

    const formDataUpload = new FormData();
    formDataUpload.append("avatar", file);

    try {
      const response = await api.patch("/users/me", formDataUpload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data.success) {
        const updatedUser = response.data.data || response.data.user;
        setUser(updatedUser);
        toast.success("Avatar updated successfully!");
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to upload avatar");
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSave = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const response = await api.patch("/users/me", formData);

      if (response.data.success) {
        const updatedUser = response.data.data || response.data.user;
        setUser(updatedUser);

        toast.success("Profile updated successfully!");
        setIsEditing(false);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    if (user) {
      setFormData({
        displayName: user.displayName || "",
        businessName: user.businessName || "",
        phone: user.phone || "",
      });
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  if (!user) {
    return (
      <div className="text-center py-10 flex justify-center items-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-8">
      <div className="flex justify-center relative group">
        <div className="relative">
          <Avatar className="w-[200px] h-[200px] ring-4 ring-primary/10">
            <AvatarImage src={user.avatar} className="object-cover" />
            <AvatarFallback className="text-4xl">
              {user.displayName?.[0] || user.username?.[0] || "U"}
            </AvatarFallback>
          </Avatar>

          <Button
            onClick={triggerFileInput}
            disabled={uploadingAvatar}
            size="icon"
            className="absolute bottom-2 right-2 rounded-full bg-black/70 hover:bg-black transition-colors"
          >
            {uploadingAvatar ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Camera className="h-5 w-5" />
            )}
          </Button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarUpload}
            className="hidden"
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Personal Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-[10px]">
              <Label>Username</Label>
              <Input value={user.username} disabled className="bg-gray-50" />
            </div>
            <div>
              <Label>Email</Label>
              <Input value={user.email} disabled className="bg-gray-50" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-[10px]">
              <Label htmlFor="displayName">Display Name</Label>
              <Input
                id="displayName"
                name="displayName"
                value={formData.displayName}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="Enter your display name"
              />
            </div>

            <div className="space-y-[10px]">
              <Label htmlFor="businessName">Business Name</Label>
              <Input
                id="businessName"
                name="businessName"
                value={formData.businessName}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="Enter business name"
              />
            </div>

            <div className="md:col-span-2 space-y-[10px]">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            {!isEditing ? (
              <Button
                variant={"listProperty"}
                size={"listProperty"}
                onClick={() => setIsEditing(true)}
                className="px-8"
              >
                Edit Profile
              </Button>
            ) : (
              <>
                <Button
                  variant={"listProperty"}
                  size={"listProperty"}
                  onClick={handleSave}
                  disabled={loading}
                  className="px-8"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </Button>
                <Button
                  variant="outline"
                  size={"listProperty"}
                  onClick={handleCancel}
                >
                  Cancel
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-gray-500">Role</p>
            <p className="font-medium capitalize">{user.role}</p>
          </div>
          <div>
            <p className="text-gray-500">Account Status</p>
            <Badge variant={user.isVerified ? "approved" : "destructive"}>
              {user.isVerified ? "Verified" : "Not Verified"}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
