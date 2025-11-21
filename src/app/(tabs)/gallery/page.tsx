import { GalleryClient } from "@/components/gallery-client";
import { LayoutGrid } from "lucide-react";

export default function GalleryPage() {
  return (
    <div className="p-4 md:p-8">
       <div className="mb-6 flex items-center gap-4">
        <LayoutGrid className="h-8 w-8 text-accent" />
        <h1 className="text-2xl font-bold md:text-3xl">My Gallery</h1>
      </div>
      <p className="max-w-2xl text-muted-foreground mb-6">
        Here are all the media files you've saved. They are stored locally in your browser.
      </p>
      <GalleryClient />
    </div>
  );
}
