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
      toast.error("Invalid File Type", {
        description: "Please upload a valid image file (PNG, JPG, etc.)",
      });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File Too Large", {
        description: "Your image must be smaller than 5MB.",
      });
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
        toast.success("Avatar Updated", {
          description: "Your profile picture has been changed successfully.",
        });
      }
    } catch (error: any) {
      toast.error("Upload Failed", {
        description:
          error.response?.data?.message ||
          "Something went wrong while uploading your avatar.",
      });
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

        toast.success("Profile Updated", {
          description: "Your personal information has been saved.",
        });
        setIsEditing(false);
      }
    } catch (error: any) {
      toast.error("Update Failed", {
        description:
          error.response?.data?.message ||
          "Could not save your profile changes.",
      });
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
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row items-center gap-8 border-b border-slate-100 pb-10">
        <div className="relative group">
          <Avatar className="w-32 h-32 md:w-40 md:h-40 ring-4 ring-slate-50 border-4 border-white shadow-xl">
            <AvatarImage src={user.avatar} className="object-cover" />
            <AvatarFallback className="text-3xl bg-primary-color/5 text-primary-color font-bold">
              {user.displayName?.[0] || user.username?.[0] || "U"}
            </AvatarFallback>
          </Avatar>

          <Button
            onClick={triggerFileInput}
            disabled={uploadingAvatar}
            size="icon"
            className="absolute bottom-1 right-1 h-10 w-10 rounded-full bg-primary-color text-white shadow-lg hover:scale-105 transition-transform"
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

        <div className="flex-1 text-center md:text-left space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">
            {user.displayName || user.username}
          </h1>
          <p className="text-slate-500 font-medium">{user.email}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
            <Badge
              variant="secondary"
              className="bg-slate-100 text-slate-600 border-none px-3 py-1"
            >
              {user.role}
            </Badge>
            {user.isVerified && (
              <Badge className="bg-green-50 text-green-600 border-none px-3 py-1">
                Verified Account
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {!isEditing ? (
            <Button
              onClick={() => setIsEditing(true)}
              className="h-12 px-6 rounded-2xl bg-white border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
            >
              Edit Profile
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleCancel}
                className="h-12 px-6 rounded-2xl font-bold"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={loading}
                className="h-12 px-6 rounded-2xl bg-primary-color text-white font-bold shadow-lg shadow-primary-color/20"
              >
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              Account Details
            </h3>
            <div className="grid gap-6 p-6 rounded-3xl bg-slate-50/50 border border-slate-100">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Username
                </Label>
                <p className="font-semibold text-slate-700">{user.username}</p>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Email Address
                </Label>
                <p className="font-semibold text-slate-700">{user.email}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900">Personal Info</h3>
            <div className="grid gap-6 p-6 rounded-3xl bg-white border border-slate-200 shadow-sm">
              <div className="space-y-2">
                <Label
                  htmlFor="displayName"
                  className="text-slate-500 font-semibold"
                >
                  Display Name
                </Label>
                <Input
                  id="displayName"
                  name="displayName"
                  value={formData.displayName}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className={`h-12 rounded-xl border-slate-200 focus:ring-primary-color ${!isEditing ? "bg-slate-50/50" : "bg-white"}`}
                  placeholder="How should we call you?"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="businessName"
                  className="text-slate-500 font-semibold"
                >
                  Business Name
                </Label>
                <Input
                  id="businessName"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className={`h-12 rounded-xl border-slate-200 focus:ring-primary-color ${!isEditing ? "bg-slate-50/50" : "bg-white"}`}
                  placeholder="Your agency or company name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-slate-500 font-semibold">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className={`h-12 rounded-xl border-slate-200 focus:ring-primary-color ${!isEditing ? "bg-slate-50/50" : "bg-white"}`}
                  placeholder="+234 000 000 0000"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
