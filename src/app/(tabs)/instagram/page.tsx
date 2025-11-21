import { Downloader } from "@/components/downloader";
import { Instagram } from "lucide-react";

export default function InstagramPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="mb-6 flex items-center gap-4">
        <Instagram className="h-8 w-8 text-pink-500" />
        <h1 className="text-2xl font-bold md:text-3xl">Instagram Downloader</h1>
      </div>
      <p className="max-w-2xl text-muted-foreground mb-6">
        Paste the link of an Instagram Reel, Post, or Story to download it. We'll also generate smart tags for your content.
      </p>
      <Downloader source="instagram" />
    </div>
  );
}
