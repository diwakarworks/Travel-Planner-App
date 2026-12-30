"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { createTrip } from "@/lib/actions/create-trip";
import { cn } from "@/lib/utils";
import { UploadButton } from "@/lib/upload-thing";
import { useState, useTransition } from "react";
import Image from "next/image";
import { Calendar, MapPin, Plane, Sparkles } from "lucide-react";

export default function NewTrip() {
  const [isPending, startTransition] = useTransition();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  
  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-fuchsia-500/20 to-cyan-500/20"></div>
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Floating plane animation */}
      <div className="absolute top-32 right-20 animate-bounce opacity-20">
        <Plane className="w-24 h-24 text-white transform rotate-45" />
      </div>

      <div className="relative max-w-4xl mx-auto py-16 px-4">
        {/* Header with sparkle effect */}
        <div className="text-center mb-12 relative">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <Sparkles className="w-8 h-8 text-yellow-400 animate-spin" style={{ animationDuration: '3s' }} />
          </div>
          <div className="inline-block relative">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 blur-2xl opacity-50 animate-pulse"></div>
            <h1 className="relative text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 mb-4">
              Create Your Journey
            </h1>
          </div>
          <p className="text-slate-300 text-lg font-light">Where will your story take you?</p>
        </div>

        <Card className="relative backdrop-blur-xl bg-slate-900/40 border-2 border-slate-700/50 shadow-2xl overflow-hidden">
          {/* Glassmorphism overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 pointer-events-none"></div>
          
          {/* Animated border gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>

          <CardHeader className="relative pb-6 pt-10 px-10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-xl shadow-lg">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Trip Details</h2>
            </div>
          </CardHeader>

          <CardContent className="relative px-10 pb-10">
            <form
              className="space-y-8"
              action={(formData: FormData) => {
                if (imageUrl) {
                  formData.append("imageUrl", imageUrl);
                }
                startTransition(() => {
                  createTrip(formData);
                });
              }}
            >
              {/* Title Input */}
              <div className="group">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">
                  <div className="w-1 h-4 bg-gradient-to-b from-violet-500 to-fuchsia-600 rounded-full"></div>
                  Trip Title
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="title"
                    placeholder="My Epic Adventure..."
                    className={cn(
                      "w-full bg-slate-800/50 backdrop-blur-sm border-2 border-slate-700/50",
                      "px-5 py-4 text-white placeholder:text-slate-500 text-lg",
                      "rounded-2xl focus:outline-none focus:border-violet-500 focus:bg-slate-800/70",
                      "transition-all duration-300 hover:border-slate-600",
                      "group-hover:shadow-lg group-hover:shadow-violet-500/20"
                    )}
                    required
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/0 via-fuchsia-500/0 to-cyan-500/0 opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity duration-300"></div>
                </div>
              </div>

              {/* Description */}
              <div className="group">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">
                  <div className="w-1 h-4 bg-gradient-to-b from-fuchsia-500 to-cyan-600 rounded-full"></div>
                  Story
                </label>
                <textarea
                  name="description"
                  placeholder="Tell us about your adventure..."
                  rows={5}
                  className={cn(
                    "w-full bg-slate-800/50 backdrop-blur-sm border-2 border-slate-700/50",
                    "px-5 py-4 text-white placeholder:text-slate-500 text-lg",
                    "rounded-2xl focus:outline-none focus:border-fuchsia-500 focus:bg-slate-800/70",
                    "transition-all duration-300 hover:border-slate-600 resize-none",
                    "group-hover:shadow-lg group-hover:shadow-fuchsia-500/20"
                  )}
                  required
                />
              </div>

              {/* Dates Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="group">
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">
                    <Calendar className="w-4 h-4 text-violet-400" />
                    Departure
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    className={cn(
                      "w-full bg-slate-800/50 backdrop-blur-sm border-2 border-slate-700/50",
                      "px-5 py-4 text-white text-lg rounded-2xl",
                      "focus:outline-none focus:border-violet-500 focus:bg-slate-800/70",
                      "transition-all duration-300 hover:border-slate-600",
                      "group-hover:shadow-lg group-hover:shadow-violet-500/20"
                    )}
                  />
                </div>
                <div className="group">
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">
                    <Calendar className="w-4 h-4 text-cyan-400" />
                    Return
                  </label>
                  <input
                    type="date"
                    name="endDate"
                    className={cn(
                      "w-full bg-slate-800/50 backdrop-blur-sm border-2 border-slate-700/50",
                      "px-5 py-4 text-white text-lg rounded-2xl",
                      "focus:outline-none focus:border-cyan-500 focus:bg-slate-800/70",
                      "transition-all duration-300 hover:border-slate-600",
                      "group-hover:shadow-lg group-hover:shadow-cyan-500/20"
                    )}
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">
                  <div className="w-1 h-4 bg-gradient-to-b from-cyan-500 to-violet-600 rounded-full"></div>
                  Cover Image
                </label>

                {imageUrl ? (
                  <div className="relative group/image rounded-3xl overflow-hidden shadow-2xl">
                    <Image
                      src={imageUrl}
                      alt="Trip Preview"
                      className="w-full h-80 object-cover"
                      width={1200}
                      height={600}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
                    <div className="absolute inset-0 bg-violet-500/0 group-hover/image:bg-violet-500/20 transition-all duration-500"></div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="backdrop-blur-md bg-white/10 rounded-2xl p-4 border border-white/20">
                        <p className="text-white font-semibold">✨ Looking amazing!</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={cn(
                    "relative border-2 border-dashed border-slate-700/50 rounded-3xl p-12",
                    "bg-slate-800/30 backdrop-blur-sm hover:border-violet-500/50",
                    "transition-all duration-500 hover:bg-slate-800/50 group/upload"
                  )}>
                    <div className="text-center space-y-4">
                      <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-violet-500/20 to-fuchsia-600/20 rounded-full group-hover/upload:scale-110 transition-transform duration-300">
                        <MapPin className="w-10 h-10 text-violet-400" />
                      </div>
                      <div>
                        <p className="text-slate-300 font-semibold mb-2">Upload your favorite memory</p>
                        <p className="text-slate-500 text-sm">PNG, JPG up to 4MB</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-center">
                  <UploadButton
                    endpoint="imageUploader"
                    onClientUploadComplete={(res) => {
                      console.log("Files uploaded:", res);
                      if (res && res[0].ufsUrl) {
                        setImageUrl(res[0].ufsUrl);
                      }
                    }}
                    onUploadError={(error: Error) => {
                      console.error("Upload error: ", error);
                    }}
                    className="ut-button:bg-gradient-to-r ut-button:from-violet-600 ut-button:via-fuchsia-600 ut-button:to-cyan-600 ut-button:text-white ut-button:font-bold ut-button:px-8 ut-button:py-4 ut-button:rounded-2xl ut-button:shadow-xl ut-button:hover:shadow-2xl ut-button:hover:shadow-violet-500/50 ut-button:transition-all ut-button:duration-300 ut-button:hover:scale-105"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                disabled={isPending} 
                className={cn(
                  "w-full py-6 text-xl font-bold rounded-2xl shadow-2xl relative overflow-hidden group/button",
                  "bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600",
                  "hover:shadow-violet-500/50 transition-all duration-500",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  "transform hover:scale-[1.02] active:scale-[0.98]"
                )}
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isPending ? (
                    <>
                      <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Creating Magic...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-6 h-6" />
                      Launch My Adventure
                      <Plane className="w-6 h-6 transform rotate-45" />
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-violet-600 to-fuchsia-600 opacity-0 group-hover/button:opacity-100 transition-opacity duration-500"></div>
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Footer note */}
        <div className="mt-8 text-center">
          <p className="text-slate-400 text-sm backdrop-blur-sm bg-slate-900/30 inline-block px-6 py-3 rounded-full border border-slate-700/50">
            🌟 Your adventure begins here
          </p>
        </div>
      </div>
    </div>
  );
}