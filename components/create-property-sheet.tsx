"use client";

import { useState, useRef } from "react";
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
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Image, X } from "lucide-react";

interface CreatePropertySheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreatePropertySheet({
  open,
  onOpenChange,
}: CreatePropertySheetProps) {
  const { createProperty } = usePropertyStore();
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
  const [images, setImages] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

    images.forEach((file) => data.append("images", file));

    try {
      await createProperty(data);
      toast.success("Listing Created", {
        description: "Your property has been submitted and is pending review.",
      });
      onOpenChange(false);
      setForm({
        title: "",
        description: "",
        location: "",
        price: "",
        bedrooms: "",
        bathrooms: "",
        maxGuests: "",
        features: "",
      });
      setImages([]);
    } catch (err: any) {
      toast.error("Creation Failed", {
        description: err.response?.data?.message || "An error occurred while creating your property listing.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setImages((prev) => [...prev, ...newFiles]);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full min-w-[50%] overflow-y-auto px-[20px] pb-[10px]">
        <SheetHeader>
          <SheetTitle>Create New Property</SheetTitle>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="space-y-[10px]">
            <Label>Title</Label>
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div className="space-y-[10px]">
            <Label>Description</Label>
            <Textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-[10px]">
              <Label>Location</Label>
              <Input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
              />
            </div>

            <div className="space-y-[10px]">
              <Label>Price (₦)</Label>
              <Input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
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
                required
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
                required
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
                required
              />
            </div>
          </div>

          <div className="space-y-[10px]">
            <Label>Features (comma separated)</Label>
            <Input
              value={form.features}
              onChange={(e) => setForm({ ...form, features: e.target.value })}
              placeholder="WiFi, Pool, AC..."
            />
          </div>

          <div className="space-y-[10px]">
            <Label>Images</Label>

            <Empty
              className="border border-dashed cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={triggerFileInput}
            >
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Image />
                </EmptyMedia>
                <EmptyDescription>
                  Upload Clear Property Images.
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
                  Upload Images
                </Button>
              </EmptyContent>
            </Empty>

            <Input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            {images.length > 0 && (
              <div className="mt-4">
                <p className="text-sm text-muted-foreground mb-2">
                  Selected Images ({images.length})
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {images.map((file, index) => (
                    <div
                      key={index}
                      className="relative group rounded-lg overflow-hidden border border-border aspect-square"
                    >
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Preview ${index}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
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

          <Button
            variant={"adminauthBtn"}
            size={"adminauthBtn"}
            type="submit"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Property"}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
