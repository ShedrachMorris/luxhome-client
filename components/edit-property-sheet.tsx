"use client";

import { useState, useEffect, useRef } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { usePropertyStore } from "@/store/user-property-store";
import { toast } from "sonner";
import Image from "next/image";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from "@/components/ui/empty";
import { Image as ImageIcon, X } from "lucide-react";

interface EditPropertySheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  property: any;
}

export default function EditPropertySheet({
  open,
  onOpenChange,
  property,
}: EditPropertySheetProps) {
  const { updateProperty } = usePropertyStore();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    maxGuests: "",
    features: "",
  });

  const [existingImages, setExistingImages] = useState<any[]>([]);
  const [imagesToDelete, setImagesToDelete] = useState<string[]>([]);
  const [newImages, setNewImages] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (property) {
      setForm({
        title: property.title || "",
        description: property.description || "",
        location: property.location || "",
        price: property.price || "",
        bedrooms: property.bedrooms || "",
        bathrooms: property.bathrooms || "",
        maxGuests: property.maxGuests || "",
        features: property.features ? property.features.join(", ") : "",
      });
      setExistingImages(property.images || []);
      setNewImages([]);
      setImagesToDelete([]);
    }
  }, [property]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("location", form.location);
    data.append("price", form.price);
    data.append("bedrooms", form.bedrooms);
    data.append("bathrooms", form.bathrooms);
    data.append("maxGuests", form.maxGuests);
    data.append("features", form.features);

    newImages.forEach((file) => data.append("images", file));

    imagesToDelete.forEach((id) => data.append("imagesToDelete", id));

    try {
      await updateProperty(property._id, data);
      toast.success("Listing Updated", {
        description: "Your property details have been successfully updated.",
      });
      onOpenChange(false);
    } catch (err: any) {
      toast.error("Update Failed", {
        description:
          err.response?.data?.message ||
          "An error occurred while updating your property listing.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNewImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setNewImages((prev) => [...prev, ...selectedFiles]);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeNewImage = (index: number) => {
    setNewImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index: number) => {
    const imageToRemove = existingImages[index];
    if (imageToRemove?._id || imageToRemove?.id) {
      const imageId = imageToRemove._id || imageToRemove.id;
      setImagesToDelete((prev) => [...prev, imageId]);
    }
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:min-w-[50%] overflow-y-auto px-[20px]">
        <SheetHeader>
          <SheetTitle>Edit Property</SheetTitle>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="space-y-[10px]">
            <Label>Current Images</Label>
            <div className="grid grid-cols-3 gap-3 mt-2">
              {existingImages.map((img: any, i: number) => (
                <div
                  key={i}
                  className="relative aspect-video rounded-lg overflow-hidden group "
                >
                  <Image src={img.url} alt="" fill className="object-cover" />
                  <button
                    type="button"
                    onClick={() => removeExistingImage(i)}
                    className="absolute top-2 right-2 bg-black/70 hover:bg-black text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
            {imagesToDelete.length > 0 && (
              <p className="text-xs text-muted-foreground mt-1"></p>
            )}
          </div>

          <div className="space-y-[10px]">
            <Label>Add New Images</Label>

            <Empty
              className="border border-dashed cursor-pointer hover:bg-muted/50 transition-colors mt-2"
              onClick={triggerFileInput}
            >
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <ImageIcon />
                </EmptyMedia>
                <EmptyDescription>
                  Upload new images to your property.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  variant="outline"
                  size="sm"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerFileInput();
                  }}
                >
                  Upload Files
                </Button>
              </EmptyContent>
            </Empty>

            <Input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleNewImageUpload}
              className="hidden"
            />

            {newImages.length > 0 && (
              <div className="mt-4">
                <p className="text-sm text-muted-foreground mb-2">
                  New Images to Upload ({newImages.length})
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {newImages.map((file, index) => (
                    <div
                      key={index}
                      className="relative group rounded-lg overflow-hidden border border-border aspect-square"
                    >
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`New preview ${index}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeNewImage(index)}
                        className="absolute top-2 right-2 bg-black/70 hover:bg-black text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={16} />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                        <p className="text-white text-xs truncate">
                          {file.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-[10px]">
            <Label>Title</Label>
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          <div className="space-y-[10px]">
            <Label>Description</Label>
            <Textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-[10px]">
              <Label>Location</Label>
              <Input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>
            <div className="space-y-[10px]">
              <Label>Price (₦)</Label>
              <Input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-[10px]">
              <Label>Bedrooms</Label>
              <Input
                type="number"
                value={form.bedrooms}
                onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
              />
            </div>
            <div className="space-y-[10px]">
              <Label>Bathrooms</Label>
              <Input
                type="number"
                value={form.bathrooms}
                onChange={(e) =>
                  setForm({ ...form, bathrooms: e.target.value })
                }
              />
            </div>
            <div className="space-y-[10px]">
              <Label>Max Guests</Label>
              <Input
                type="number"
                value={form.maxGuests}
                onChange={(e) =>
                  setForm({ ...form, maxGuests: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-[10px]">
            <Label>Features (comma separated) 1 to 5 features max.</Label>
            <Input
              value={form.features}
              onChange={(e) => setForm({ ...form, features: e.target.value })}
              placeholder="WiFi, Pool, AC..."
            />
          </div>

          <Button
            variant={"adminauthBtn"}
            size={"adminauthBtn"}
            type="submit"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Property"}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
