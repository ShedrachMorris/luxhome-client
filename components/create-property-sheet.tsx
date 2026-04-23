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
import { Image, X, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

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

  // Feature calculation
  const featuresList = form.features
    .split(",")
    .map((f) => f.trim())
    .filter((f) => f !== "");
  const featureCount = featuresList.length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (images.length === 0) {
      toast.error("Images Required", {
        description: "Please upload at least one image of the property.",
      });
      return;
    }

    if (featureCount === 0) {
      toast.error("Features Required", {
        description: "Please provide at least one key feature.",
      });
      return;
    }

    if (featureCount > 5) {
      toast.error("Too Many Features", {
        description: `Please provide a maximum of 5 features. Current: ${featureCount}`,
      });
      return;
    }

    setLoading(true);

    const data = new FormData();
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("location", form.location);
    data.append("price", form.price);
    data.append("bedrooms", form.bedrooms);
    data.append("bathrooms", form.bathrooms);
    data.append("maxGuests", form.maxGuests);
    data.append("features", JSON.stringify(featuresList));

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
        description:
          err.response?.data?.message ||
          "An error occurred while creating your property listing.",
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

        <form onSubmit={handleSubmit} className="mt-6 space-y-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-bold text-slate-700">
                Property Title
              </Label>
              <Input
                placeholder="e.g. Modern Villa with Pool"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                className="rounded-xl border-slate-200"
              />
              <p className="text-[11px] text-slate-400">
                Provide a catchy title for your listing.
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-bold text-slate-700">
                Detailed Description
              </Label>
              <Textarea
                placeholder="Tell potential guests what makes your property special..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                required
                className="rounded-xl border-slate-200 min-h-[120px]"
              />
              <p className="text-[11px] text-slate-400">
                Min 20 characters recommended.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">
                  Exact Location
                </Label>
                <Input
                  placeholder="Street, City, State"
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  required
                  className="rounded-xl border-slate-200"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">
                  Price (₦)
                </Label>
                <Input
                  type="number"
                  placeholder="50,000"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  required
                  className="rounded-xl border-slate-200"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">
                  Bedrooms
                </Label>
                <Input
                  type="number"
                  placeholder="2"
                  value={form.bedrooms}
                  onChange={(e) =>
                    setForm({ ...form, bedrooms: e.target.value })
                  }
                  required
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">
                  Bathrooms
                </Label>
                <Input
                  type="number"
                  placeholder="2"
                  value={form.bathrooms}
                  onChange={(e) =>
                    setForm({ ...form, bathrooms: e.target.value })
                  }
                  required
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">
                  Max Guests
                </Label>
                <Input
                  type="number"
                  placeholder="4"
                  value={form.maxGuests}
                  onChange={(e) =>
                    setForm({ ...form, maxGuests: e.target.value })
                  }
                  required
                  className="rounded-xl border-slate-200"
                />
              </div>
            </div>

            <div className="space-y-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex justify-between items-center">
                <Label className="text-sm font-bold text-slate-700">
                  Key Features (5 features max.)
                </Label>
                <div className="flex items-center gap-1.5">
                  {featureCount > 0 && featureCount <= 5 ? (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      <CheckCircle2 size={12} />
                      {featureCount}/5 Added
                    </span>
                  ) : featureCount > 5 ? (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                      <AlertCircle size={12} />
                      Limit Exceeded ({featureCount}/5)
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                      <AlertCircle size={12} />
                      Add 1-5 features
                    </span>
                  )}
                </div>
              </div>
              <Input
                value={form.features}
                onChange={(e) => setForm({ ...form, features: e.target.value })}
                placeholder="WiFi, Pool, AC, Security, Parking"
                className={`rounded-xl bg-white transition-all ${
                  featureCount > 5
                    ? "border-red-300 ring-red-50"
                    : "border-slate-200"
                }`}
              />
              <div className="flex flex-wrap gap-2">
                {featuresList.map((feature, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-bold uppercase tracking-wider bg-white border border-slate-200 text-slate-500 px-2.5 py-1 rounded-lg"
                  >
                    {feature}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                Type 1 to 5 features separated by commas.
              </p>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-bold text-slate-700">
                Property Images
              </Label>
              <p className="text-[11px] text-slate-400 -mt-1">
                Upload all image formats (JPG, PNG, WEBP, etc.). Min 1 image
                required.
              </p>

              <Empty
                className="border border-dashed border-slate-300 rounded-3xl cursor-pointer hover:bg-slate-50/50 transition-colors py-10"
                onClick={triggerFileInput}
              >
                <EmptyHeader>
                  <EmptyMedia variant="icon" className="bg-primary-color/5">
                    <Image className="text-primary-color" />
                  </EmptyMedia>
                  <EmptyDescription className="font-medium text-slate-500">
                    Click to browse or drag and drop images
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button
                    variant="outline"
                    size="sm"
                    type="button"
                    className="rounded-xl border-slate-200 font-bold"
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
                <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-tight">
                      Selected Photos ({images.length})
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      type="button"
                      className="h-7 text-[10px] font-bold text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg"
                      onClick={() => setImages([])}
                    >
                      Clear All
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {images.map((file, index) => (
                      <div
                        key={index}
                        className="relative group rounded-xl overflow-hidden border border-slate-200 aspect-square bg-white shadow-sm"
                      >
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`Preview ${index}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-1.5 right-1.5 bg-white shadow-lg text-red-600 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <Button
            variant={"adminauthBtn"}
            size={"adminauthBtn"}
            type="submit"
            className="w-full h-12 text-base font-bold rounded-2xl shadow-lg shadow-primary-color/20"
            disabled={loading}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Publishing Listing...</span>
              </div>
            ) : (
              "Publish Property Listing"
            )}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
